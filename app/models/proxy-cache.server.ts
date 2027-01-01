type CacheEntry = {
  expiresAt: number;
  body: string;
};

const TTL_MS = 60_000;
const MAX_ENTRIES = 500;
const cache = new Map<string, CacheEntry>();

export function readProxyCache(key: string, now = Date.now()): string | null {
  const hit = cache.get(key);
  if (!hit) return null;
  if (hit.expiresAt <= now) {
    cache.delete(key);
    return null;
  }
  return hit.body;
}

export function writeProxyCache(
  key: string,
  body: string,
  now = Date.now(),
): void {
  if (cache.size >= MAX_ENTRIES) {
    const oldest = cache.keys().next().value;
    if (oldest) cache.delete(oldest);
  }
  cache.set(key, { body, expiresAt: now + TTL_MS });
}

export function clearProxyCache(): void {
  cache.clear();
}

export const PROXY_CACHE_CONTROL = "private, max-age=30, stale-while-revalidate=60";
