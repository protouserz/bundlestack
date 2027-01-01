import Redis from "ioredis";

type RedisGlobal = typeof globalThis & {
  __bundlestackRedis?: Redis | null;
  __bundlestackRedisUrl?: string;
};

const globalStore = globalThis as RedisGlobal;

function buildClient(url: string): Redis | null {
  try {
    const client = new Redis(url, {
      lazyConnect: true,
      enableOfflineQueue: false,
      maxRetriesPerRequest: 1,
      connectTimeout: 1_500,
      retryStrategy(times) {
        return Math.min(times * 500, 10_000);
      },
    });
    // Keep connection errors from crashing the process; every caller falls
    // back to process-local memory when Redis is unavailable.
    client.on("error", () => {});
    return client;
  } catch {
    return null;
  }
}

function getRedisClient(): Redis | null {
  const url = process.env.REDIS_URL?.trim() ?? "";
  if (!url) return null;
  if (
    globalStore.__bundlestackRedis &&
    globalStore.__bundlestackRedisUrl === url
  ) {
    return globalStore.__bundlestackRedis;
  }
  if (globalStore.__bundlestackRedis) {
    try {
      globalStore.__bundlestackRedis.disconnect();
    } catch {
      // ignore stale client teardown
    }
  }
  globalStore.__bundlestackRedisUrl = url;
  globalStore.__bundlestackRedis = buildClient(url);
  return globalStore.__bundlestackRedis;
}

/**
 * Run a command against Redis when REDIS_URL is configured and reachable.
 * Returns null when Redis is absent/unavailable so callers can fall back to
 * bounded in-memory state instead of failing the request.
 */
export async function withRedis<T>(
  run: (client: Redis) => Promise<T>,
): Promise<T | null> {
  const client = getRedisClient();
  if (!client) return null;
  try {
    if (client.status === "wait") {
      await client.connect();
    }
    if (client.status !== "ready") return null;
    return await run(client);
  } catch {
    return null;
  }
}

export function isRedisConfigured(): boolean {
  return Boolean(process.env.REDIS_URL?.trim());
}

export function resetRedisClientForTests(): void {
  if (globalStore.__bundlestackRedis) {
    try {
      globalStore.__bundlestackRedis.disconnect();
    } catch {
      // ignore test teardown
    }
  }
  globalStore.__bundlestackRedis = undefined;
  globalStore.__bundlestackRedisUrl = undefined;
}
