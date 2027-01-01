import { createHash } from "node:crypto";
import { withRedis } from "./redis.server";

type CacheEntry = {
  expiresAt: number;
  body: string;
};

type WriteOptions = {
  now?: number;
  ttlMs?: number;
};

export const PROXY_CACHE_TTL_MS = 60_000;
export const STOREFRONT_CACHE_TTL_MS = 45_000;
const MAX_ENTRIES = 500;
const REDIS_PREFIX = "bs:proxy:";
const cache = new Map<string, CacheEntry>();

function redisKey(key: string): string {
  return `${REDIS_PREFIX}${key}`;
}

function escapeGlob(value: string): string {
  return value.replace(/[*?[\]\\]/g, "\\$&");
}

function touch(key: string, entry: CacheEntry): void {
  cache.delete(key);
  cache.set(key, entry);
  while (cache.size > MAX_ENTRIES) {
    const oldest = cache.keys().next().value;
    if (oldest === undefined) break;
    cache.delete(oldest);
  }
}

export async function readProxyCache(
  key: string,
  now = Date.now(),
): Promise<string | null> {
  const local = cache.get(key);
  if (local) {
    if (local.expiresAt <= now) {
      cache.delete(key);
    } else {
      touch(key, local);
      return local.body;
    }
  }

  const remote = await withRedis((client) => client.get(redisKey(key)));
  if (!remote) return null;
  try {
    const parsed = JSON.parse(remote) as CacheEntry;
    if (
      typeof parsed.body !== "string" ||
      typeof parsed.expiresAt !== "number" ||
      parsed.expiresAt <= now
    ) {
      return null;
    }
    touch(key, parsed);
    return parsed.body;
  } catch {
    return null;
  }
}

export async function writeProxyCache(
  key: string,
  body: string,
  options: WriteOptions = {},
): Promise<void> {
  const now = options.now ?? Date.now();
  const ttlMs = Math.max(1, options.ttlMs ?? PROXY_CACHE_TTL_MS);
  const entry: CacheEntry = { body, expiresAt: now + ttlMs };
  touch(key, entry);
  await withRedis((client) =>
    client.set(redisKey(key), JSON.stringify(entry), "PX", ttlMs),
  );
}

async function deleteRedisByPattern(pattern: string): Promise<void> {
  await withRedis(async (client) => {
    let cursor = "0";
    let iterations = 0;
    do {
      const [nextCursor, keys] = await client.scan(
        cursor,
        "MATCH",
        pattern,
        "COUNT",
        200,
      );
      cursor = nextCursor;
      if (keys.length > 0) {
        await client.unlink(...keys);
      }
      iterations += 1;
    } while (cursor !== "0" && iterations < 100);
    return true;
  });
}

/** Drop every cached proxy response for one shop (after offer/config edits). */
export async function invalidateShopProxyCache(shop: string): Promise<void> {
  const localPrefix = `${shop}:`;
  for (const key of [...cache.keys()]) {
    if (key.startsWith(localPrefix)) cache.delete(key);
  }
  await deleteRedisByPattern(`${REDIS_PREFIX}${escapeGlob(shop)}:*`);
}

export async function clearProxyCache(): Promise<void> {
  cache.clear();
  await deleteRedisByPattern(`${REDIS_PREFIX}*`);
}

export function computeProxyEtag(body: string): string {
  const hash = createHash("sha1").update(body).digest("hex").slice(0, 20);
  return `"${hash}"`;
}

export function etagMatches(
  ifNoneMatch: string | null,
  etag: string,
): boolean {
  if (!ifNoneMatch) return false;
  return ifNoneMatch
    .split(",")
    .map((part) => part.trim())
    .some((part) => part === "*" || part === etag || part === `W/${etag}`);
}

export const PROXY_CACHE_CONTROL =
  "private, max-age=30, stale-while-revalidate=60";
