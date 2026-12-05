import type { ImageListItem } from './types';

export const INTERNAL_PREFIX = '.image-worker/';
// 从保留目录内部跳过生成的配置和缩略图，保留紧随目录排序的用户对象。
const INTERNAL_JUMP_AFTER = INTERNAL_PREFIX + '\u{10ffff}';
export const AUTH_CONFIG_KEY = '.image-worker/auth.json';
export const THUMB_PREFIX = '.image-worker/thumbs/';

const MIME_BY_EXT: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  jfif: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  webp: 'image/webp',
  avif: 'image/avif',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
  bmp: 'image/bmp',
  tif: 'image/tiff',
  tiff: 'image/tiff',
  heic: 'image/heic',
  heif: 'image/heif',
  apng: 'image/apng',
  mp4: 'video/mp4',
  webm: 'video/webm',
  pdf: 'application/pdf',
};

export function isInternalKey(key: string): boolean {
  return key === '.image-host/admin-v1.json' || key === '.image-worker' || key.startsWith(INTERNAL_PREFIX);
}

export function guessContentType(key: string, existing?: string | null): string {
  if (existing && existing.trim() && existing !== 'application/octet-stream') {
    return existing;
  }
  const lastDot = key.lastIndexOf('.');
  if (lastDot !== -1 && lastDot < key.length - 1) {
    const ext = key.slice(lastDot + 1).toLowerCase();
    if (MIME_BY_EXT[ext]) {
      return MIME_BY_EXT[ext];
    }
  }
  return existing || 'application/octet-stream';
}

export function encodeKeyToUrlPath(key: string): string {
  return (
    '/' +
    key
      .split('/')
      .map((segment) => encodeURIComponent(segment))
      .join('/')
  );
}

export function decodePathnameToKey(pathname: string): {
  decodedKey: string | null;
  rawKey: string | null;
} {
  const raw = pathname.replace(/^\/+/, '');
  if (!raw) {
    return { decodedKey: null, rawKey: null };
  }

  const rawSegments = raw.split('/');
  const decodedSegments: string[] = [];

  for (const seg of rawSegments) {
    let decoded: string;
    try {
      decoded = decodeURIComponent(seg);
    } catch {
      return { decodedKey: null, rawKey: null };
    }
    if (
      !decoded ||
      decoded === '.' ||
      decoded === '..' ||
      decoded.includes('\0') ||
      decoded.includes('/') ||
      decoded.includes('\\')
    ) {
      return { decodedKey: null, rawKey: null };
    }
    decodedSegments.push(decoded);
  }

  const decodedKey = decodedSegments.join('/');
  if (isInternalKey(decodedKey) || isInternalKey(raw)) {
    return { decodedKey: null, rawKey: null };
  }

  return { decodedKey, rawKey: raw };
}

export function normalizeUploadKey(rawPath: string): string | null {
  const cleaned = rawPath.replace(/\\/g, '/').trim().replace(/^\/+|\/+$/g, '');
  if (!cleaned || cleaned.length > 512) {
    return null;
  }

  const segments = cleaned.split('/').filter((s) => s.length > 0);
  if (segments.length === 0) {
    return null;
  }

  for (const seg of segments) {
    if (
      seg === '.' ||
      seg === '..' ||
      seg.includes('\0') ||
      /[\x00-\x1f\x7f]/.test(seg)
    ) {
      return null;
    }
  }

  const normalized = segments.join('/');
  if (isInternalKey(normalized)) {
    return null;
  }
  return normalized;
}

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function sanitizeEtag(etag?: string | null): string {
  const raw = (etag || 'v0').replace(/[^a-zA-Z0-9_-]/g, '');
  return raw.slice(0, 32) || 'v0';
}

export async function buildThumbKey(
  key: string,
  etag: string | null | undefined,
  ext: 'webp' | 'jpg'
): Promise<string> {
  const hash = await sha256Hex(key);
  const safeEtag = sanitizeEtag(etag);
  return `${THUMB_PREFIX}${hash}__${safeEtag}.${ext}`;
}

export function buildThumbApiUrl(key: string, etag?: string | null): string {
  const params = new URLSearchParams({
    key,
    v: sanitizeEtag(etag),
  });
  return `/api/admin/thumb?${params.toString()}`;
}

export function toImageListItem(obj: R2Object): ImageListItem {
  const parts = obj.key.split('/');
  const name = parts[parts.length - 1] || obj.key;
  const contentType = guessContentType(obj.key, obj.httpMetadata?.contentType);
  return {
    key: obj.key,
    name,
    size: obj.size,
    uploaded: originalUploaded(obj),
    etag: obj.etag,
    contentType,
    url: encodeKeyToUrlPath(obj.key),
    thumbUrl: buildThumbApiUrl(obj.key, obj.etag),
  };
}

// 移动/重命名会生成新对象, 首次上传时间记在 customMetadata.uploaded 里, 按时间分组才不会乱。
export function originalUploaded(obj: R2Object): string {
  const saved = obj.customMetadata?.uploaded;
  return saved && !Number.isNaN(Date.parse(saved)) ? saved : obj.uploaded.toISOString();
}

// 在文件名 (扩展名前) 追加后缀, 用于同名上传时自动改名: a/b.png -> a/b-x1y2.png
export function appendKeySuffix(key: string, suffix: string): string {
  const slash = key.lastIndexOf('/');
  const dot = key.lastIndexOf('.');
  if (dot > slash + 1) {
    return `${key.slice(0, dot)}-${suffix}${key.slice(dot)}`;
  }
  return `${key}-${suffix}`;
}

// 目录视图里不该出现的内部目录 (缩略图缓存, 旧版配置)。
function isHiddenFolder(prefix: string): boolean {
  return isInternalKey(prefix) || prefix === '.image-host/';
}

// 单次列表上限: 按时间浏览要一次拉全部图片, 开大一些减少请求数。
export const MAX_LIST_LIMIT = 500;

export async function listUserImages(
  bucket: R2Bucket,
  options: { limit: number; cursor?: string; prefix?: string; delimiter?: boolean }
): Promise<{
  items: ImageListItem[];
  folders: string[];
  cursor: string | null;
  hasMore: boolean;
}> {
  const limit = Math.min(Math.max(1, options.limit), MAX_LIST_LIMIT);
  const prefix = (options.prefix || '').replace(/^\/+/, '');

  if (prefix && isInternalKey(prefix)) {
    return { items: [], folders: [], cursor: null, hasMore: false };
  }

  const items: ImageListItem[] = [];
  const folders: string[] = [];
  let cursor = options.cursor || undefined;
  let startAfter: string | undefined = undefined;
  let hasMore = false;
  let nextCursor: string | null = null;

  // At most 3 iterations: before internal prefix -> jump over internal prefix -> done.
  for (let round = 0; round < 3 && items.length < limit; round++) {
    const remaining = limit - items.length;
    const listOpts: R2ListOptions = {
      limit: remaining,
      include: ['httpMetadata', 'customMetadata'],
    };
    if (prefix) {
      listOpts.prefix = prefix;
    }
    if (options.delimiter) {
      listOpts.delimiter = '/';
    }
    if (cursor) {
      listOpts.cursor = cursor;
    } else if (startAfter) {
      listOpts.startAfter = startAfter;
    }

    const res = await bucket.list(listOpts);
    for (const folder of res.delimitedPrefixes ?? []) {
      if (!isHiddenFolder(folder)) folders.push(folder);
    }

    for (const obj of res.objects) {
      if (isInternalKey(obj.key)) {
        continue;
      }
      items.push(toImageListItem(obj));
    }

    if (res.truncated && !prefix && res.objects.at(-1)?.key.startsWith(INTERNAL_PREFIX)) {
      // Jump directly past all `.image-worker/*` keys in a single R2 list call.
      cursor = undefined;
      startAfter = INTERNAL_JUMP_AFTER;
      hasMore = false;
      nextCursor = null;
      continue;
    }

    hasMore = res.truncated;
    nextCursor = res.truncated ? res.cursor : null;
    break;
  }

  return {
    items,
    folders,
    cursor: nextCursor,
    hasMore,
  };
}
