import {
  clearSessionCookie,
  createSessionCookie,
  isAdminSecretConfigured,
  PRIVATE_NO_STORE_HEADERS,
  rotateAdminKey,
  verifyAdminKey,
  verifySessionRequest,
} from './auth';
import {
  buildThumbApiUrl,
  buildThumbKey,
  encodeKeyToUrlPath,
  guessContentType,
  isInternalKey,
  listUserImages,
  normalizeUploadKey,
  toImageListItem,
} from './r2';
import type { Env } from './types';

const MAX_THUMB_BYTES = 512 * 1024; // 512 KB cap for thumbnail uploads
const SMALL_DIRECT_IMAGE_BYTES = 48 * 1024; // <= 48 KB images can be served directly as thumbnails

function jsonResponse(
  body: unknown,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...PRIVATE_NO_STORE_HEADERS,
      ...extraHeaders,
    },
  });
}

async function requireAuth(request: Request, env: Env): Promise<Response | null> {
  if (!isAdminSecretConfigured(env)) {
    return jsonResponse(
      { error: '尚未配置 ADMIN Secret，请先在 Cloudflare 后台添加环境变量后再访问。' },
      503
    );
  }
  const session = await verifySessionRequest(request, env);
  if (!session.authenticated) {
    return jsonResponse({ error: '登录状态已失效或未登录，请重新输入管理密钥。' }, 401);
  }
  return null;
}

export async function handleAdminApi(
  request: Request,
  env: Env,
  url: URL
): Promise<Response> {
  const path = url.pathname;
  const method = request.method.toUpperCase();

  // 1. Session check
  if (path === '/api/admin/session' && method === 'GET') {
    if (!isAdminSecretConfigured(env)) {
      return jsonResponse({
        authenticated: false,
        configured: false,
        error: '尚未配置 ADMIN Secret',
      });
    }
    const session = await verifySessionRequest(request, env);
    return jsonResponse({
      authenticated: session.authenticated,
      configured: true,
      keySource: session.authenticated ? session.state?.mode : undefined,
    });
  }

  // 2. Login
  if (path === '/api/admin/login' && method === 'POST') {
    if (!isAdminSecretConfigured(env)) {
      return jsonResponse(
        { error: '尚未配置 ADMIN Secret，请先在 Cloudflare 后台设置。' },
        503
      );
    }

    let body: { key?: unknown };
    try {
      body = (await request.json()) as { key?: unknown };
    } catch {
      return jsonResponse({ error: '请求格式不正确' }, 400);
    }

    const key = typeof body.key === 'string' ? body.key.trim() : '';
    if (!key) {
      return jsonResponse({ error: '请输入管理密钥' }, 400);
    }

    const { valid, state } = await verifyAdminKey(env, key);
    if (!valid) {
      return jsonResponse({ error: '管理密钥不正确，请重试' }, 401);
    }

    const cookie = await createSessionCookie(request, env, state.sessionEpoch);
    return jsonResponse(
      { ok: true, keySource: state.mode },
      200,
      { 'Set-Cookie': cookie }
    );
  }

  // 3. Logout
  if (path === '/api/admin/logout' && method === 'POST') {
    return jsonResponse({ ok: true }, 200, {
      'Set-Cookie': clearSessionCookie(request),
    });
  }

  // All remaining endpoints require valid server-side session
  const authError = await requireAuth(request, env);
  if (authError) {
    return authError;
  }

  // 4. List images (R2 cursor pagination)
  if (path === '/api/admin/images' && method === 'GET') {
    const limitParam = parseInt(url.searchParams.get('limit') || '24', 10);
    const limit = Number.isFinite(limitParam) ? Math.min(Math.max(limitParam, 1), 60) : 24;
    const cursor = url.searchParams.get('cursor') || undefined;
    const prefix = url.searchParams.get('prefix') || undefined;

    const result = await listUserImages(env.IMAGE, { limit, cursor, prefix });
    return jsonResponse({
      items: result.items,
      cursor: result.cursor,
      hasMore: result.hasMore,
      prefix: prefix || '',
    });
  }

  // 5. Upload image (+ optional browser-generated thumbnail)
  if (path === '/api/admin/upload' && method === 'POST') {
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return jsonResponse({ error: '上传请求格式错误，请使用表单上传' }, 400);
    }

    const fileEntry = formData.get('file');
    if (!(fileEntry instanceof File)) {
      return jsonResponse({ error: '请选择要上传的图片文件' }, 400);
    }

    const customPath = formData.get('path');
    const rawTarget =
      typeof customPath === 'string' && customPath.trim() ? customPath : fileEntry.name;
    const key = normalizeUploadKey(rawTarget);
    if (!key) {
      return jsonResponse(
        { error: '文件路径不合法（不能包含 ..、空路径或保留前缀 .image-worker/）' },
        400
      );
    }

    const overwrite = formData.get('overwrite') === 'true';
    const existing = await env.IMAGE.head(key);
    if (existing && !overwrite) {
      return jsonResponse(
        {
          error: `已存在同名文件「${key}」，为避免覆盖已停止上传。`,
          code: 'FILE_EXISTS',
          key,
          existingSize: existing.size,
          existingUploaded: existing.uploaded.toISOString(),
        },
        409
      );
    }

    const contentType = guessContentType(key, fileEntry.type);
    const putResult = await env.IMAGE.put(key, fileEntry.stream(), {
      httpMetadata: { contentType },
    });

    if (!putResult) {
      return jsonResponse({ error: '写入 R2 失败，请稍后重试' }, 500);
    }

    // Store thumbnail if provided by the browser
    let thumbReady = false;
    const thumbEntry = formData.get('thumb');
    if (thumbEntry instanceof File && thumbEntry.size > 0 && thumbEntry.size <= MAX_THUMB_BYTES) {
      const thumbExt: 'webp' | 'jpg' =
        thumbEntry.type === 'image/jpeg' ? 'jpg' : 'webp';
      const thumbContentType = thumbExt === 'jpg' ? 'image/jpeg' : 'image/webp';
      const thumbKey = await buildThumbKey(key, putResult.etag, thumbExt);
      await env.IMAGE.put(thumbKey, thumbEntry.stream(), {
        httpMetadata: { contentType: thumbContentType },
      });
      thumbReady = true;
    }

    const item = toImageListItem(putResult);
    return jsonResponse(
      {
        ok: true,
        item,
        thumbReady,
      },
      201
    );
  }

  // 6. Delete image (+ clean up cached thumbnails)
  if (path === '/api/admin/images' && method === 'DELETE') {
    const key = url.searchParams.get('key') || '';
    if (!key || isInternalKey(key)) {
      return jsonResponse({ error: '无效的文件路径' }, 400);
    }

    const existing = await env.IMAGE.head(key);
    if (!existing) {
      return jsonResponse({ error: '文件不存在或已被删除' }, 404);
    }

    const keysToDelete = [
      key,
      await buildThumbKey(key, existing.etag, 'webp'),
      await buildThumbKey(key, existing.etag, 'jpg'),
    ];
    await env.IMAGE.delete(keysToDelete);

    return jsonResponse({ ok: true, deletedKey: key });
  }

  // 7. Get cached thumbnail
  if (path === '/api/admin/thumb' && method === 'GET') {
    const key = url.searchParams.get('key') || '';
    if (!key || isInternalKey(key)) {
      return jsonResponse({ error: '无效的文件路径' }, 400);
    }

    let etag = url.searchParams.get('v') || '';
    let headObj: R2Object | null = null;
    if (!etag) {
      headObj = await env.IMAGE.head(key);
      if (!headObj) {
        return jsonResponse({ error: '原图不存在' }, 404);
      }
      etag = headObj.etag;
    }

    const webpKey = await buildThumbKey(key, etag, 'webp');
    let thumbObj = await env.IMAGE.get(webpKey);
    if (!thumbObj) {
      const jpgKey = await buildThumbKey(key, etag, 'jpg');
      thumbObj = await env.IMAGE.get(jpgKey);
    }

    if (thumbObj) {
      const headers = new Headers();
      headers.set('Content-Type', thumbObj.httpMetadata?.contentType || 'image/webp');
      headers.set('Content-Length', String(thumbObj.size));
      headers.set('ETag', thumbObj.httpEtag);
      // Browser private cache only — never enter public CDN cache!
      headers.set('Cache-Control', 'private, max-age=31536000, immutable');
      headers.set('CDN-Cache-Control', 'no-store');
      headers.set('Cloudflare-CDN-Cache-Control', 'no-store');
      headers.set('Vary', 'Cookie');
      headers.set('X-Thumb-Cache', 'hit');
      return new Response(thumbObj.body, { status: 200, headers });
    }

    // No cached thumbnail yet: if original is SVG or already tiny (<= 48 KB), serve directly
    if (!headObj) {
      headObj = await env.IMAGE.head(key);
      if (!headObj) {
        return jsonResponse({ error: '原图不存在' }, 404);
      }
    }
    const origContentType = guessContentType(key, headObj.httpMetadata?.contentType);
    if (origContentType === 'image/svg+xml' || headObj.size <= SMALL_DIRECT_IMAGE_BYTES) {
      const origObj = await env.IMAGE.get(key);
      if (origObj) {
        const headers = new Headers();
        headers.set('Content-Type', origContentType);
        headers.set('Content-Length', String(origObj.size));
        headers.set('Cache-Control', 'private, max-age=86400');
        headers.set('CDN-Cache-Control', 'no-store');
        headers.set('Cloudflare-CDN-Cache-Control', 'no-store');
        headers.set('Vary', 'Cookie');
        headers.set('X-Thumb-Cache', 'direct-small');
        if (origContentType === 'image/svg+xml') {
          headers.set('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; sandbox");
        }
        return new Response(origObj.body, { status: 200, headers });
      }
    }

    return new Response(null, {
      status: 404,
      headers: {
        ...PRIVATE_NO_STORE_HEADERS,
        'X-Thumb-Cache': 'miss',
      },
    });
  }

  // 8. Save browser-generated thumbnail for existing R2 image
  if (path === '/api/admin/thumb' && method === 'PUT') {
    const key = url.searchParams.get('key') || '';
    if (!key || isInternalKey(key)) {
      return jsonResponse({ error: '无效的文件路径' }, 400);
    }

    const origHead = await env.IMAGE.head(key);
    if (!origHead) {
      return jsonResponse({ error: '原图不存在' }, 404);
    }

    const contentType = (request.headers.get('Content-Type') || '').split(';')[0].trim().toLowerCase();
    if (contentType !== 'image/webp' && contentType !== 'image/jpeg') {
      return jsonResponse({ error: '缩略图仅支持 image/webp 或 image/jpeg 格式' }, 400);
    }

    const buf = await request.arrayBuffer();
    if (buf.byteLength === 0 || buf.byteLength > MAX_THUMB_BYTES) {
      return jsonResponse({ error: '缩略图体积不合法（需小于 512 KB）' }, 400);
    }

    const ext: 'webp' | 'jpg' = contentType === 'image/jpeg' ? 'jpg' : 'webp';
    const thumbKey = await buildThumbKey(key, origHead.etag, ext);
    await env.IMAGE.put(thumbKey, buf, {
      httpMetadata: { contentType },
    });

    return jsonResponse({
      ok: true,
      size: buf.byteLength,
      thumbUrl: buildThumbApiUrl(key, origHead.etag),
      url: encodeKeyToUrlPath(key),
    });
  }

  // 9. Change admin key (invalidates all old sessions immediately)
  if (path === '/api/admin/change-key' && method === 'POST') {
    let body: { currentKey?: unknown; newKey?: unknown };
    try {
      body = (await request.json()) as { currentKey?: unknown; newKey?: unknown };
    } catch {
      return jsonResponse({ error: '请求格式不正确' }, 400);
    }

    const currentKey = typeof body.currentKey === 'string' ? body.currentKey.trim() : '';
    const newKey = typeof body.newKey === 'string' ? body.newKey.trim() : '';

    const result = await rotateAdminKey(env, currentKey, newKey);
    if (!result.ok) {
      return jsonResponse({ error: result.error }, result.status);
    }

    // Clear current session cookie too; all existing sessions are now invalid
    return jsonResponse(
      { ok: true, message: '管理密钥已更新，旧会话已全部失效，请使用新密钥重新登录。' },
      200,
      { 'Set-Cookie': clearSessionCookie(request) }
    );
  }

  return jsonResponse({ error: '接口不存在' }, 404);
}
