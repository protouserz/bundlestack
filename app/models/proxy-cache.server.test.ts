import { afterEach, describe, expect, it } from "vitest";
import {
  clearProxyCache,
  readProxyCache,
  writeProxyCache,
} from "./proxy-cache.server";

describe("proxy cache", () => {
  afterEach(() => {
    clearProxyCache();
  });

  it("returns a stored body before it expires", () => {
    writeProxyCache("shop:badges", '{"badges":[]}', 1_000);
    expect(readProxyCache("shop:badges", 1_500)).toBe('{"badges":[]}');
  });

  it("drops a body after the TTL", () => {
    writeProxyCache("shop:product:1", '{"offers":[]}', 1_000);
    expect(readProxyCache("shop:product:1", 61_001)).toBeNull();
  });
});
