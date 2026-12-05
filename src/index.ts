import { handleAdminApi } from './api';
import { PRIVATE_NO_STORE_HEADERS } from './auth';
import { decodePathnameToKey, guessContentType } from './r2';
import type { Env } from './types';
import { renderAdminHtml } from './ui/admin';
import { renderHomeHtml } from './ui/home';

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#1f2937"/><path d="M7 22l5.5-7 4.2 5.2 3.1-3.8L25 22H7z" fill="#f9fafb"/><circle cx="11.5" cy="11" r="2.2" fill="#f59e0b"/></svg>`;

async function servePublicObject(
  request: Request,
  env: Env,
  url: URL
): Promise<Response> {
  const { decodedKey, rawKey } = decodePathnameToKey(url.pathname);
  if (!decodedKey) {
    return new Response('Not Found', { status: 404 });
  }

  const isHead = request.method === 'HEAD';
  const rangeHeader = request.headers.get('Range');
  const ifNoneMatch = request.headers.get('If-None-Match');

  const getOpts: R2GetOptions = {};
  if (rangeHeader && !isHead) {
    getOpts.range = request.headers;
  }

  let object: R2Object | R2ObjectBody | null = isHead
    ? await env.IMAGE.head(decodedKey)
    : await env.IMAGE.get(decodedKey, getOpts);

  let matchedKey = decodedKey;
  if (!object && rawKey && rawKey !== decodedKey) {
    object = isHead
      ? await env.IMAGE.head(rawKey)
      : await env.IMAGE.get(rawKey, getOpts);
    matchedKey = rawKey;
  }

  if (!object) {
    if (url.pathname === '/favicon.ico') {
      return new Response(FAVICON_SVG, {
        status: 200,
        headers: {
          'Content-Type': 'image/svg+xml',
          'Cache-Control': 'public, max-age=86400',
        },
      });
    }
    return new Response('Not Found', { status: 404 });
  }

  const headers = new Headers();
  const contentType = guessContentType(matchedKey, object.httpMetadata?.contentType);
  headers.set('Content-Type', contentType);
  headers.set('ETag', object.httpEtag);
  headers.set('Accept-Ranges', 'bytes');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Cache-Control', 'public, max-age=86400, s-maxage=2592000');

  if (contentType === 'image/svg+xml') {
    headers.set(
      'Content-Security-Policy',
      "default-src 'none'; style-src 'unsafe-inline'; sandbox"
    );
  }

  if (ifNoneMatch && (ifNoneMatch === object.httpEtag || ifNoneMatch === `W/${object.httpEtag}`)) {
    return new Response(null, { status: 304, headers });
  }

  if (isHead) {
    headers.set('Content-Length', String(object.size));
    return new Response(null, { status: 200, headers });
  }

  const bodyObj = object as R2ObjectBody;
  if (rangeHeader && bodyObj.range && 'offset' in bodyObj.range && typeof bodyObj.range.offset === 'number') {
    const start = bodyObj.range.offset;
    const length = bodyObj.range.length ?? object.size - start;
    const end = start + length - 1;
    headers.set('Content-Range', `bytes ${start}-${end}/${object.size}`);
    headers.set('Content-Length', String(length));
    return new Response(bodyObj.body, { status: 206, headers });
  }

  headers.set('Content-Length', String(object.size));
  return new Response(bodyObj.body, { status: 200, headers });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    // 1. Admin API
    if (path.startsWith('/api/admin/')) {
      return handleAdminApi(request, env, url);
    }

    // 2. Admin UI (never publicly cached)
    if (path === '/admin' || path === '/admin/') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response('Method Not Allowed', { status: 405 });
      }
      return new Response(request.method === 'HEAD' ? null : renderAdminHtml(), {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
          'X-Content-Type-Options': 'nosniff',
          ...PRIVATE_NO_STORE_HEADERS,
        },
      });
    }

    // 3. Minimal public homepage (does NOT list gallery)
    if (path === '/' || path === '') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response('Method Not Allowed', { status: 405 });
      }
      return new Response(request.method === 'HEAD' ? null : renderHomeHtml(), {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Content-Type-Options': 'nosniff',
          'Cache-Control': 'public, max-age=300',
        },
      });
    }

    // 4. Direct public image delivery from R2
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', { status: 405 });
    }
    return servePublicObject(request, env, url);
  },
} satisfies ExportedHandler<Env>;
