import { describe, expect, it } from "vitest";
import { allowMcpRequest, resetMcpRateLimit } from "./rate-limit.server";

describe("MCP rate limit", () => {
  it("allows a burst under the cap and then blocks", () => {
    resetMcpRateLimit();
    const now = 1_000_000;

    for (let i = 0; i < 60; i += 1) {
      expect(allowMcpRequest("shop:token", now + i)).toBe(true);
    }

    expect(allowMcpRequest("shop:token", now + 60)).toBe(false);
    expect(allowMcpRequest("shop:token", now + 60_001)).toBe(true);
  });
});
