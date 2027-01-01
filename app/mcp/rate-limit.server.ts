import { withRedis } from "../models/redis.server";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 60;
const MAX_MEMORY_KEYS = 5_000;
const MAX_DEDUPE_KEYS = 20_000;
const REDIS_RATE_LIMIT_PREFIX = "bs:rl:";
const REDIS_DEDUPE_PREFIX = "bs:dedupe:";

const INCREMENT_SCRIPT = `
local current = redis.call("INCR", KEYS[1])
if current == 1 then
  redis.call("PEXPIRE", KEYS[1], ARGV[1])
end
return current
`;

type Counter = {
  count: number;
  resetAt: number;
};

const counters = new Map<string, Counter>();
const dedupe = new Map<string, number>();
let opsSinceSweep = 0;

function sweepCounters(now: number): void {
  for (const [key, entry] of counters) {
    if (entry.resetAt <= now) counters.delete(key);
  }
}

function memoryAllow(
  key: string,
  limit: number,
  windowMs: number,
  now: number,
): boolean {
  opsSinceSweep += 1;
  if (opsSinceSweep >= 1_000) {
    opsSinceSweep = 0;
    sweepCounters(now);
  }
  const bucket = Math.floor(now / windowMs);
  const bucketKey = `${key}:${bucket}`;
  let entry = counters.get(bucketKey);
  if (!entry || entry.resetAt <= now) {
    entry = { count: 0, resetAt: (bucket + 1) * windowMs };
    counters.delete(bucketKey);
    counters.set(bucketKey, entry);
  }
  if (counters.size > MAX_MEMORY_KEYS) {
    sweepCounters(now);
    while (counters.size > MAX_MEMORY_KEYS) {
      const oldest = counters.keys().next().value;
      if (oldest === undefined) break;
      counters.delete(oldest);
    }
  }
  entry.count += 1;
  return entry.count <= limit;
}

/**
 * Fixed-window limiter backed by Redis when available, with a bounded
 * process-local fallback so memory cannot grow without limit.
 */
export async function allowRateLimit(
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
): Promise<boolean> {
  if (limit <= 0) return false;
  const bucket = Math.floor(now / windowMs);
  const bucketKey = `${key}:${bucket}`;
  const redisCount = await withRedis(async (client) => {
    const result = await client.eval(
      INCREMENT_SCRIPT,
      1,
      `${REDIS_RATE_LIMIT_PREFIX}${bucketKey}`,
      String(Math.max(1_000, windowMs + 1_000)),
    );
    return Number(result);
  });
  if (redisCount !== null && Number.isFinite(redisCount)) {
    return redisCount <= limit;
  }
  return memoryAllow(key, limit, windowMs, now);
}

export async function allowMcpRequest(
  key: string,
  now = Date.now(),
): Promise<boolean> {
  return allowRateLimit(`mcp:${key}`, MAX_REQUESTS, WINDOW_MS, now);
}

/**
 * Claim a one-time token (used to deduplicate impression beacons by visitor
 * per promotion per UTC day). Returns true on the first claim.
 */
export async function claimUnique(
  key: string,
  ttlMs: number,
  now = Date.now(),
): Promise<boolean> {
  if (ttlMs <= 0) return false;
  const redisClaim = await withRedis(async (client) => {
    const result = await client.set(
      `${REDIS_DEDUPE_PREFIX}${key}`,
      "1",
      "PX",
      ttlMs,
      "NX",
    );
    return result === "OK";
  });
  if (redisClaim !== null) return redisClaim;

  const existing = dedupe.get(key);
  if (existing !== undefined && existing > now) return false;
  if (dedupe.size >= MAX_DEDUPE_KEYS) {
    for (const [entryKey, expiresAt] of dedupe) {
      if (expiresAt <= now) dedupe.delete(entryKey);
    }
    while (dedupe.size >= MAX_DEDUPE_KEYS) {
      const oldest = dedupe.keys().next().value;
      if (oldest === undefined) break;
      dedupe.delete(oldest);
    }
  }
  dedupe.set(key, now + ttlMs);
  return true;
}

export function resetMcpRateLimit(): void {
  counters.clear();
  dedupe.clear();
  opsSinceSweep = 0;
}

export function mutableStateSizeForTests(): {
  counters: number;
  dedupe: number;
} {
  return { counters: counters.size, dedupe: dedupe.size };
}
