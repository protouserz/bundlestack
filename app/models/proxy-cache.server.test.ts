import { afterEach, describe, expect, it } from "vitest";
import {
  clearProxyCache,
  computeProxyEtag,
  etagMatches,
  invalidateShopProxyCache,
  readProxyCache,
  writeProxyCache,
} from "./proxy-cache.server";

describe("proxy cache", () => {
  afterEach(async () => {
    await clearProxyCache();
  });

  it("returns a stored body before it expires", async () => {
    await writeProxyCache("shop:badges", '{"badges":[]}', { now: 1_000 });
    expect(await readProxyCache("shop:badges", 1_500)).toBe('{"badges":[]}');
  });

  it("drops a body after the TTL", async () => {
    await writeProxyCache("shop:product:1", '{"offers":[]}', { now: 1_000 });
    expect(await readProxyCache("shop:product:1", 61_001)).toBeNull();
  });

  it("supports shorter storefront TTLs", async () => {
    await writeProxyCache("shop:storefront", '{"plan":"pro"}', {
      now: 1_000,
      ttlMs: 45_000,
    });
    expect(await readProxyCache("shop:storefront", 45_999)).toBe(
      '{"plan":"pro"}',
    );
    expect(await readProxyCache("shop:storefront", 46_001)).toBeNull();
  });

  it("invalidates every cached entry for one shop only", async () => {
    await writeProxyCache("shop-a:storefront", "a");
    await writeProxyCache("shop-a:product:1", "b");
    await writeProxyCache("shop-b:product:1", "c");

    await invalidateShopProxyCache("shop-a");

    expect(await readProxyCache("shop-a:storefront")).toBeNull();
    expect(await readProxyCache("shop-a:product:1")).toBeNull();
    expect(await readProxyCache("shop-b:product:1")).toBe("c");
  });

  it("computes and matches weak or strong ETags", () => {
    const etag = computeProxyEtag('{"plan":"pro"}');
    expect(etag).toMatch(/^"[0-9a-f]{20}"$/);
    expect(etagMatches(etag, etag)).toBe(true);
    expect(etagMatches(`W/${etag}`, etag)).toBe(true);
    expect(etagMatches(`"other", ${etag}`, etag)).toBe(true);
    expect(etagMatches('"other"', etag)).toBe(false);
    expect(etagMatches(null, etag)).toBe(false);
  });
});
