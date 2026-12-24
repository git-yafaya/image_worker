import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import zlib from 'node:zlib';

const PORT = 18787;
const BASE_URL = `http://localhost:${PORT}`;
const KEY_INIT = 'test-admin-alpha-2026';
const KEY_NEXT = 'test-admin-beta-2026';
const KEY_RECOVER = 'test-admin-gamma-2026';
const WRANGLER_BIN = path.resolve(process.cwd(), 'node_modules/.bin/wrangler');

const PERSIST_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'image-worker-test-'));

function generateLargePng(width = 720, height = 540) {
  function crc32(buf) {
    let c = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
      c ^= buf[i];
      for (let k = 0; k < 8; k++) {
        c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
      }
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function chunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, 'ascii');
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;

  const stride = 1 + width * 3;
  const raw = Buffer.alloc(stride * height);
  let seed = 0x12345678;
  for (let y = 0; y < height; y++) {
    const rowStart = y * stride;
    raw[rowStart] = 0;
    for (let x = 0; x < width * 3; x++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      raw[rowStart + 1 + x] = (seed >>> 24) & 0xff;
    }
  }

  const compressed = zlib.deflateSync(raw, { level: 1 });
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', compressed),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const TINY_WEBP = Buffer.from(
  'UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAwA0JaQAA3AA/vuUAAA=',
  'base64'
);

function runCommand(cmd, args, env = process.env) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { env, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    let err = '';
    child.stdout.on('data', (d) => (out += d.toString()));
    child.stderr.on('data', (d) => (err += d.toString()));
    child.on('exit', (code) => {
      if (code === 0) resolve({ out, err });
      else reject(new Error(`${cmd} ${args.join(' ')} exited ${code}\n${out}\n${err}`));
    });
  });
}

async function waitForServer(url, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

function startWrangler(adminSecret) {
  return spawn(
    WRANGLER_BIN,
    [
      'dev',
      '--port',
      String(PORT),
      '--ip',
      'localhost',
      '--persist-to',
      PERSIST_DIR,
      '--var',
      `ADMIN:${adminSecret}`,
      '--show-interactive-dev-session=false',
    ],
    {
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env, CI: '1' },
    }
  );
}

async function stopWrangler(child) {
  if (!child || child.killed) return;
  child.kill('SIGTERM');
  await new Promise((resolve) => {
    const timer = setTimeout(() => {
      try {
        child.kill('SIGKILL');
      } catch {}
      resolve();
    }, 5000);
    child.once('exit', () => {
      clearTimeout(timer);
      resolve();
    });
  });
}

function extractCookie(res) {
  const setCookie = res.headers.get('set-cookie');
  assert.ok(setCookie, 'Expected Set-Cookie header');
  return setCookie.split(';')[0];
}

// 后台脚本是内联的, 从页面里取出路由函数, 检查文件夹地址能原样还原
function checkRoutes(adminHtml) {
  const source = ['normFolder', 'parseRoute', 'routeHash'].map((name) => {
    const match = adminHtml.match(new RegExp(`\\n  function ${name}\\([\\s\\S]*?\\n  }\\n`));
    assert.ok(match, `Admin page should define ${name}`);
    return match[0];
  });
  const { parseRoute, routeHash } = new Function('prefs', `${source.join('')}return { parseRoute, routeHash };`)({ view: 'flat' });
  for (const prefix of ['', '旅行/2026 春季/', 'a?time/b#c/100%/']) {
    for (const view of ['flat', 'folders']) {
      assert.deepEqual(parseRoute(routeHash(prefix, view)), { prefix, view });
    }
  }
  assert.deepEqual(parseRoute(''), { prefix: '', view: 'flat' });
  assert.deepEqual(parseRoute('#/%E6%97'), { prefix: '', view: 'folders' });
}

test('End-to-end Cloudflare Workers + R2 image host verification', async () => {
  const existingKey = '旅行/2026 春季/旧图 大尺寸.png';
  const largePng = generateLargePng(720, 540);
  assert.ok(largePng.byteLength > 1024 * 1024, `Expected >1MB PNG, got ${largePng.byteLength}`);

  const tmpLargePngPath = path.join(PERSIST_DIR, 'seed-large.png');
  fs.writeFileSync(tmpLargePngPath, largePng);

  await runCommand(WRANGLER_BIN, [
    'r2',
    'object',
    'put',
    `image/${existingKey}`,
    '--file',
    tmpLargePngPath,
    '--content-type',
    'image/png',
    '--local',
    '--persist-to',
    PERSIST_DIR,
  ]);

  let server = startWrangler(KEY_INIT);
  try {
    await waitForServer(`${BASE_URL}/`);

    const homeRes = await fetch(`${BASE_URL}/`);
    assert.equal(homeRes.status, 200);
    const homeHtml = await homeRes.text();
    assert.ok(!homeHtml.includes('旧图 大尺寸.png'), 'Homepage must not leak image keys');

    const encodedExistingUrl =
      `${BASE_URL}/` + existingKey.split('/').map(encodeURIComponent).join('/');
    const anonImgRes = await fetch(encodedExistingUrl);
    assert.equal(anonImgRes.status, 200);
    assert.equal(anonImgRes.headers.get('content-type'), 'image/png');
    const anonBytes = (await anonImgRes.arrayBuffer()).byteLength;
    assert.equal(anonBytes, largePng.byteLength);

    const rangeRes = await fetch(encodedExistingUrl, { headers: { Range: 'bytes=0-7' } });
    assert.equal(rangeRes.status, 206);
    assert.deepEqual(Buffer.from(await rangeRes.arrayBuffer()), largePng.subarray(0, 8));
    const revalidated = await fetch(encodedExistingUrl, { headers: { 'If-None-Match': anonImgRes.headers.get('etag') } });
    assert.equal(revalidated.status, 304);

    const internalRes = await fetch(`${BASE_URL}/.image-worker/auth.json`);
    assert.equal(internalRes.status, 404);

    const adminPageRes = await fetch(`${BASE_URL}/admin`);
    assert.equal(adminPageRes.status, 200);
    assert.match(adminPageRes.headers.get('cache-control') || '', /no-store/);
    assert.equal(adminPageRes.headers.get('cdn-cache-control'), 'no-store');
    checkRoutes(await adminPageRes.text());

    const unauthListRes = await fetch(`${BASE_URL}/api/admin/images`);
    assert.equal(unauthListRes.status, 401);

    const badLoginRes = await fetch(`${BASE_URL}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: 'wrong-key' }),
    });
    assert.equal(badLoginRes.status, 401);

    const loginRes = await fetch(`${BASE_URL}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: KEY_INIT }),
    });
    assert.equal(loginRes.status, 200);
    const sessionCookieA = extractCookie(loginRes);

    const listRes = await fetch(`${BASE_URL}/api/admin/images?limit=24`, {
      headers: { Cookie: sessionCookieA },
    });
    assert.equal(listRes.status, 200);
    const listData = await listRes.json();
    const seededItem = listData.items.find((x) => x.key === existingKey);
    assert.ok(seededItem, 'Pre-existing R2 image should appear in admin gallery');
    assert.equal(seededItem.size, largePng.byteLength);

    const firstThumbRes = await fetch(`${BASE_URL}${seededItem.thumbUrl}`, {
      headers: { Cookie: sessionCookieA },
    });
    assert.equal(firstThumbRes.status, 404);
    assert.equal(firstThumbRes.headers.get('x-thumb-cache'), 'miss');

    const putThumbRes = await fetch(
      `${BASE_URL}/api/admin/thumb?key=${encodeURIComponent(existingKey)}`,
      {
        method: 'PUT',
        headers: {
          Cookie: sessionCookieA,
          'Content-Type': 'image/webp',
        },
        body: TINY_WEBP,
      }
    );
    assert.equal(putThumbRes.status, 200);

    const hitThumbRes = await fetch(`${BASE_URL}${seededItem.thumbUrl}`, {
      headers: { Cookie: sessionCookieA },
    });
    assert.equal(hitThumbRes.status, 200);
    assert.equal(hitThumbRes.headers.get('x-thumb-cache'), 'hit');
    const hitThumbBytes = (await hitThumbRes.arrayBuffer()).byteLength;
    assert.equal(hitThumbBytes, TINY_WEBP.byteLength);
    assert.ok(hitThumbBytes < largePng.byteLength / 100);

    const newKey = '测试相册/新上传 图片.png';
    const form1 = new FormData();
    form1.append('file', new Blob([largePng], { type: 'image/png' }), '新上传 图片.png');
    form1.append('path', newKey);
    form1.append('thumb', new Blob([TINY_WEBP], { type: 'image/webp' }), 'thumb.webp');

    const uploadRes = await fetch(`${BASE_URL}/api/admin/upload`, {
      method: 'POST',
      headers: { Cookie: sessionCookieA },
      body: form1,
    });
    assert.equal(uploadRes.status, 201);
    const uploadData = await uploadRes.json();
    assert.equal(uploadData.item.key, newKey);
    assert.equal(uploadData.thumbReady, true);

    const uploadedDirectRes = await fetch(`${BASE_URL}${uploadData.item.url}`);
    assert.equal(uploadedDirectRes.status, 200);
    assert.equal((await uploadedDirectRes.arrayBuffer()).byteLength, largePng.byteLength);

    const formDup = new FormData();
    formDup.append('file', new Blob([Buffer.from('overwrite-attempt')], { type: 'image/png' }), '新上传 图片.png');
    formDup.append('path', newKey);

    const dupRes = await fetch(`${BASE_URL}/api/admin/upload`, {
      method: 'POST',
      headers: { Cookie: sessionCookieA },
      body: formDup,
    });
    assert.equal(dupRes.status, 409);
    const dupData = await dupRes.json();
    assert.equal(dupData.code, 'FILE_EXISTS');

    const verifyIntactRes = await fetch(`${BASE_URL}${uploadData.item.url}`, { method: 'HEAD' });
    assert.equal(Number(verifyIntactRes.headers.get('content-length')), largePng.byteLength);

    const prefixRes = await fetch(
      `${BASE_URL}/api/admin/images?prefix=${encodeURIComponent('测试相册/')}`,
      { headers: { Cookie: sessionCookieA } }
    );
    const prefixData = await prefixRes.json();
    assert.equal(prefixData.items.length, 1);
    assert.equal(prefixData.items[0].key, newKey);

    // 同名上传 conflict=rename: 自动改名, 原文件不动
    const formRename = new FormData();
    formRename.append('file', new Blob([Buffer.from('rename-me')], { type: 'image/png' }), 'x.png');
    formRename.append('path', newKey);
    formRename.append('conflict', 'rename');
    const renameRes = await fetch(`${BASE_URL}/api/admin/upload`, {
      method: 'POST', headers: { Cookie: sessionCookieA }, body: formRename,
    });
    assert.equal(renameRes.status, 201);
    const renameData = await renameRes.json();
    assert.equal(renameData.renamed, true);
    assert.notEqual(renameData.item.key, newKey);
    assert.match(renameData.item.key, /^测试相册\/新上传 图片-[0-9a-f]{4}\.png$/);

    // 目录视图: 根目录只列文件夹和根下文件, 隐藏内部目录
    const rootDirRes = await fetch(`${BASE_URL}/api/admin/images?delimiter=/`, {
      headers: { Cookie: sessionCookieA },
    });
    const rootDir = await rootDirRes.json();
    assert.ok(rootDir.folders.includes('测试相册/'));
    assert.ok(!rootDir.folders.some((f) => f.startsWith('.image-worker')));
    assert.ok(!rootDir.items.some((i) => i.key.includes('/')));

    // 移动: 目标已存在时拒绝, 否则搬到新路径并删除原文件
    const moveRes = await fetch(`${BASE_URL}/api/admin/move`, {
      method: 'POST',
      headers: { Cookie: sessionCookieA, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        moves: [
          { from: renameData.item.key, to: '归档/改名后.png' },
          { from: newKey, to: existingKey },
          { from: newKey, to: '../逃逸.png' },
        ],
      }),
    });
    assert.equal(moveRes.status, 200);
    const moveData = await moveRes.json();
    assert.deepEqual(moveData.moved.map((m) => m.item.key), ['归档/改名后.png']);
    assert.equal(moveData.failed.length, 2);
    // 移动后保留首次上传时间, 按时间分组不会把旧图挪到本月
    assert.equal(moveData.moved[0].item.uploaded, renameData.item.uploaded);
    const archivedRes = await fetch(`${BASE_URL}/api/admin/images?prefix=${encodeURIComponent('归档/')}&limit=500`, {
      headers: { Cookie: sessionCookieA },
    });
    const archived = await archivedRes.json();
    assert.equal(archived.items[0].uploaded, renameData.item.uploaded);
    assert.equal((await fetch(`${BASE_URL}/${encodeURIComponent('归档')}/${encodeURIComponent('改名后.png')}`)).status, 200);
    assert.equal((await fetch(`${BASE_URL}${renameData.item.url}`, { method: 'HEAD' })).status, 404);

    // 批量删除: 存在的删掉, 不存在的列入 missing, 内部路径和超量直接拒绝
    const batchDelRes = await fetch(`${BASE_URL}/api/admin/images`, {
      method: 'DELETE',
      headers: { Cookie: sessionCookieA, 'Content-Type': 'application/json' },
      body: JSON.stringify({ keys: ['归档/改名后.png', '不存在.png'] }),
    });
    const batchDel = await batchDelRes.json();
    assert.deepEqual(batchDel.deleted, ['归档/改名后.png']);
    assert.deepEqual(batchDel.missing, ['不存在.png']);
    const badDelRes = await fetch(`${BASE_URL}/api/admin/images`, {
      method: 'DELETE',
      headers: { Cookie: sessionCookieA, 'Content-Type': 'application/json' },
      body: JSON.stringify({ keys: ['.image-worker/auth.json'] }),
    });
    assert.equal(badDelRes.status, 400);
    const tooManyRes = await fetch(`${BASE_URL}/api/admin/images`, {
      method: 'DELETE',
      headers: { Cookie: sessionCookieA, 'Content-Type': 'application/json' },
      body: JSON.stringify({ keys: Array.from({ length: 21 }, (_, i) => `k${i}.png`) }),
    });
    assert.equal(tooManyRes.status, 400);

    const delRes = await fetch(
      `${BASE_URL}/api/admin/images?key=${encodeURIComponent(newKey)}`,
      { method: 'DELETE', headers: { Cookie: sessionCookieA } }
    );
    assert.equal(delRes.status, 200);
    const afterDelOrig = await fetch(`${BASE_URL}${uploadData.item.url}`);
    assert.equal(afterDelOrig.status, 404);

    const rotateRes = await fetch(`${BASE_URL}/api/admin/change-key`, {
      method: 'POST',
      headers: {
        Cookie: sessionCookieA,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        currentKey: KEY_INIT,
        newKey: KEY_NEXT,
      }),
    });
    assert.equal(rotateRes.status, 200);

    const staleSessionRes = await fetch(`${BASE_URL}/api/admin/images`, {
      headers: { Cookie: sessionCookieA },
    });
    assert.equal(staleSessionRes.status, 401);

    const oldKeyLogin = await fetch(`${BASE_URL}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: KEY_INIT }),
    });
    assert.equal(oldKeyLogin.status, 401);

    const newKeyLogin = await fetch(`${BASE_URL}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: KEY_NEXT }),
    });
    assert.equal(newKeyLogin.status, 200);
    const sessionCookieB = extractCookie(newKeyLogin);

    const validNewSession = await fetch(`${BASE_URL}/api/admin/images`, {
      headers: { Cookie: sessionCookieB },
    });
    assert.equal(validNewSession.status, 200);
    const afterRotation = await validNewSession.json();
    assert.deepEqual(afterRotation.items.map(item => item.key), [existingKey]);

    const concurrentKey = '并发测试.png';
    const sendUpload = () => {
      const form = new FormData();
      form.append('file', new Blob([largePng], { type: 'image/png' }), concurrentKey);
      return fetch(BASE_URL + '/api/admin/upload', {
        method: 'POST', headers: { Cookie: sessionCookieB }, body: form,
      });
    };
    const writes = await Promise.all([sendUpload(), sendUpload()]);
    assert.deepEqual(writes.map(res => res.status).sort(), [201, 409]);


    await stopWrangler(server);
    server = startWrangler(KEY_RECOVER);
    await waitForServer(`${BASE_URL}/`);

    const staleAfterRecovery = await fetch(`${BASE_URL}/api/admin/images`, {
      headers: { Cookie: sessionCookieB },
    });
    assert.equal(staleAfterRecovery.status, 401);

    const recoveredLogin = await fetch(`${BASE_URL}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: KEY_RECOVER }),
    });
    assert.equal(recoveredLogin.status, 200);
  } finally {
    await stopWrangler(server);
    fs.rmSync(PERSIST_DIR, { recursive: true, force: true });
  }
});
