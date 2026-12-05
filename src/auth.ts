import { AUTH_CONFIG_KEY, sha256Hex } from './r2';
import type { AuthConfig, Env } from './types';

export const SESSION_COOKIE_NAME = 'iw_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const PBKDF2_ITERATIONS = 60000;

export const PRIVATE_NO_STORE_HEADERS: Record<string, string> = {
  'Cache-Control': 'private, no-store, no-cache, must-revalidate',
  Pragma: 'no-cache',
  'CDN-Cache-Control': 'no-store',
  'Cloudflare-CDN-Cache-Control': 'no-store',
  Vary: 'Cookie',
};

function bytesToHex(bytes: Uint8Array): string {
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.length % 2 === 0 ? hex : '0' + hex;
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlDecode(str: string): Uint8Array | null {
  try {
    const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      out[i] = binary.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

function randomHex(byteLength: number): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

async function derivePbkdf2Hex(
  secret: string,
  saltHex: string,
  iterations: number
): Promise<string> {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const derived = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: hexToBytes(saltHex),
      iterations,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );
  return bytesToHex(new Uint8Array(derived));
}

async function hmacSha256(keyMaterial: string, message: string): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(keyMaterial),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
  return new Uint8Array(sig);
}

export interface ActiveAuthState {
  mode: 'env' | 'custom';
  envAdminHash: string;
  sessionEpoch: string;
  config?: AuthConfig;
}

export function isAdminSecretConfigured(env: Env): boolean {
  return typeof env.ADMIN === 'string' && env.ADMIN.trim().length > 0;
}

export async function getActiveAuthState(env: Env): Promise<ActiveAuthState> {
  if (!isAdminSecretConfigured(env)) {
    throw new Error('ADMIN_NOT_CONFIGURED');
  }

  const envAdmin = env.ADMIN as string;
  const envAdminHash = await sha256Hex(envAdmin);

  const obj = await env.IMAGE.get(AUTH_CONFIG_KEY);
  if (obj) {
    try {
      const config = (await obj.json()) as Partial<AuthConfig>;
      // Only honor the custom key if Cloudflare's ADMIN secret has NOT been rotated for recovery.
      if (
        config &&
        config.version === 1 &&
        config.envAdminHash === envAdminHash &&
        typeof config.keySalt === 'string' &&
        typeof config.keyHash === 'string' &&
        typeof config.sessionEpoch === 'string' &&
        typeof config.iterations === 'number'
      ) {
        return {
          mode: 'custom',
          envAdminHash,
          sessionEpoch: config.sessionEpoch,
          config: config as AuthConfig,
        };
      }
    } catch {
      // Malformed config falls back safely to env.ADMIN
    }
  }

  return {
    mode: 'env',
    envAdminHash,
    sessionEpoch: `env:${envAdminHash.slice(0, 24)}`,
  };
}

export async function verifyAdminKey(
  env: Env,
  candidateKey: string
): Promise<{ valid: boolean; state: ActiveAuthState }> {
  const state = await getActiveAuthState(env);
  if (!candidateKey) {
    return { valid: false, state };
  }

  if (state.mode === 'custom' && state.config) {
    const candidateHash = await derivePbkdf2Hex(
      candidateKey,
      state.config.keySalt,
      state.config.iterations
    );
    const valid = timingSafeEqual(
      hexToBytes(candidateHash),
      hexToBytes(state.config.keyHash)
    );
    return { valid, state };
  }

  const expectedHash = hexToBytes(state.envAdminHash);
  const candidateHash = hexToBytes(await sha256Hex(candidateKey));
  return { valid: timingSafeEqual(expectedHash, candidateHash), state };
}

function getCookieValue(request: Request, name: string): string | null {
  const cookieHeader = request.headers.get('Cookie');
  if (!cookieHeader) {
    return null;
  }
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    if (k === name) {
      return part.slice(idx + 1).trim();
    }
  }
  return null;
}

export async function createSessionCookie(
  request: Request,
  env: Env,
  sessionEpoch: string
): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payloadStr = base64UrlEncode(
    new TextEncoder().encode(JSON.stringify({ exp, epoch: sessionEpoch }))
  );
  const signingKey = `${env.ADMIN}:${sessionEpoch}`;
  const sig = await hmacSha256(signingKey, payloadStr);
  const token = `${payloadStr}.${base64UrlEncode(sig)}`;

  const isHttps = new URL(request.url).protocol === 'https:';
  const attrs = [
    `${SESSION_COOKIE_NAME}=${token}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (isHttps) {
    attrs.push('Secure');
  }
  return attrs.join('; ');
}

export function clearSessionCookie(request: Request): string {
  const isHttps = new URL(request.url).protocol === 'https:';
  const attrs = [
    `${SESSION_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ];
  if (isHttps) {
    attrs.push('Secure');
  }
  return attrs.join('; ');
}

export async function verifySessionRequest(
  request: Request,
  env: Env
): Promise<{ authenticated: boolean; state?: ActiveAuthState }> {
  if (!isAdminSecretConfigured(env)) {
    return { authenticated: false };
  }

  const token = getCookieValue(request, SESSION_COOKIE_NAME);
  if (!token) {
    return { authenticated: false };
  }

  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0 || dotIdx === token.length - 1) {
    return { authenticated: false };
  }

  const payloadStr = token.slice(0, dotIdx);
  const sigStr = token.slice(dotIdx + 1);
  const sigBytes = base64UrlDecode(sigStr);
  const payloadBytes = base64UrlDecode(payloadStr);
  if (!sigBytes || !payloadBytes) {
    return { authenticated: false };
  }

  let payload: { exp?: number; epoch?: string };
  try {
    payload = JSON.parse(new TextDecoder().decode(payloadBytes));
  } catch {
    return { authenticated: false };
  }

  if (
    typeof payload.exp !== 'number' ||
    typeof payload.epoch !== 'string' ||
    payload.exp <= Math.floor(Date.now() / 1000)
  ) {
    return { authenticated: false };
  }

  const state = await getActiveAuthState(env);
  if (payload.epoch !== state.sessionEpoch) {
    return { authenticated: false, state };
  }

  const signingKey = `${env.ADMIN}:${state.sessionEpoch}`;
  const expectedSig = await hmacSha256(signingKey, payloadStr);
  if (!timingSafeEqual(sigBytes, expectedSig)) {
    return { authenticated: false, state };
  }

  return { authenticated: true, state };
}

export async function rotateAdminKey(
  env: Env,
  currentKey: string,
  newKey: string
): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  const trimmedNew = newKey.trim();
  if (trimmedNew.length < 8) {
    return { ok: false, status: 400, error: '新密钥长度至少为 8 个字符' };
  }
  if (trimmedNew.length > 256) {
    return { ok: false, status: 400, error: '新密钥长度不能超过 256 个字符' };
  }

  const { valid, state } = await verifyAdminKey(env, currentKey);
  if (!valid) {
    return { ok: false, status: 403, error: '当前管理密钥不正确' };
  }

  const keySalt = randomHex(16);
  const keyHash = await derivePbkdf2Hex(trimmedNew, keySalt, PBKDF2_ITERATIONS);
  const sessionEpoch = randomHex(16);

  const nextConfig: AuthConfig = {
    version: 1,
    envAdminHash: state.envAdminHash,
    keySalt,
    keyHash,
    iterations: PBKDF2_ITERATIONS,
    sessionEpoch,
    updatedAt: new Date().toISOString(),
  };

  await env.IMAGE.put(AUTH_CONFIG_KEY, JSON.stringify(nextConfig), {
    httpMetadata: { contentType: 'application/json; charset=utf-8' },
  });

  return { ok: true };
}
