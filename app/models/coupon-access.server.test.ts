import { describe, expect, it, vi } from "vitest";

vi.mock("./plan-access.server", () => ({
  resolveShopAccessPlan: vi.fn(async () => "free"),
}));

import { assertCouponsPlanAccess } from "./coupon-access.server";

describe("assertCouponsPlanAccess", () => {
  it("allows coupons on Free", async () => {
    await expect(
      assertCouponsPlanAccess("free-shop.myshopify.com"),
    ).resolves.toEqual({
      allowed: true,
      plan: "free",
    });
  });
});
