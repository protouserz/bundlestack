import { beforeEach, describe, expect, it } from "vitest";
import {
  allowMcpRequest,
  allowRateLimit,
  claimUnique,
  mutableStateSizeForTests,
  resetMcpRateLimit,
} from "./rate-limit.server";

beforeEach(() => {
  resetMcpRateLimit();
});

describe("MCP rate limit", () => {
  it("allows a burst under the cap and then blocks", async () => {
    const now = 1_000_000;
    for (let i = 0; i < 60; i += 1) {
      expect(await allowMcpRequest("shop:token", now + i)).toBe(true);
    }
    expect(await allowMcpRequest("shop:token", now + 60)).toBe(false);
    expect(await allowMcpRequest("shop:token", now + 60_001)).toBe(true);
  });
});

describe("generic rate limit", () => {
  it("keeps buckets independent per key", async () => {
    const now = 2_000_000;
    expect(await allowRateLimit("key-a", 1, 60_000, now)).toBe(true);
    expect(await allowRateLimit("key-a", 1, 60_000, now + 1)).toBe(false);
    expect(await allowRateLimit("key-b", 1, 60_000, now + 1)).toBe(true);
  });

  it("bounds the in-memory key map by sweeping expired buckets", async () => {
    const base = 3_000_000_000;
    for (let i = 0; i < 5_050; i += 1) {
      await allowRateLimit(`burst:${i}`, 5, 60_000, base + i * 60_001);
    }
    expect(mutableStateSizeForTests().counters).toBeLessThanOrEqual(5_001);
  });
});

describe("claimUnique", () => {
  it("accepts the first claim and rejects duplicates until expiry", async () => {
    expect(await claimUnique("promo:1:visitor", 60_000, 10_000)).toBe(true);
    expect(await claimUnique("promo:1:visitor", 60_000, 10_500)).toBe(false);
    expect(await claimUnique("promo:1:visitor", 60_000, 70_001)).toBe(true);
  });
});
