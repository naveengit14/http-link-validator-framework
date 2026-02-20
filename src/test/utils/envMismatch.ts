import { env } from './env';

export type EnvMismatch = { href: string; reason: string };

function host(urlStr: string): string | null {
  try { return new URL(urlStr).host; } catch { return null; }
}

export function detectEnvMismatch(absoluteUrl: string): EnvMismatch | null {
  const h = host(absoluteUrl);
  if (!h) return null;

  if (env.MISMATCH_ALLOWLIST_HOSTS.includes(h)) return null;

  const baseHost = host(env.BASE_URL) ?? '';
  if (baseHost && baseHost != h) {
    return { href: absoluteUrl, reason: `host mismatch: expected ${baseHost}, got ${h}` };
  }
  return null;
}
