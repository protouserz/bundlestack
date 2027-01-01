import { describe, expect, it } from "vitest";
import {
  PLAN_FEATURES,
  PLAN_LABELS,
  PLAN_ORDER,
  PLAN_PRICES,
  SUPPORT_PLAN,
  isPaidPlan,
  type BillingPlan,
} from "./billing.plans";

describe("billing plans", () => {
  it("defines a price and label for every plan tier", () => {
    for (const plan of PLAN_ORDER) {
      expect(PLAN_LABELS[plan]).toBeTruthy();
      expect(PLAN_PRICES[plan]).toBeGreaterThanOrEqual(0);
    }
  });

  it("keeps free tier at zero cost", () => {
    expect(PLAN_PRICES.free).toBe(0);
  });

  it("offers free and a $2 Pro plan", () => {
    const tiers: BillingPlan[] = ["free", "starter"];
    expect(PLAN_ORDER).toEqual(tiers);
    expect(PLAN_PRICES[SUPPORT_PLAN]).toBe(2);
    expect(PLAN_LABELS[SUPPORT_PLAN]).toBe("Pro");
    expect(isPaidPlan("starter")).toBe(true);
    expect(isPaidPlan("free")).toBe(false);
  });

  it("includes BOGO, free gifts, bundle builders, and coupons on Free and keeps Pro for support", () => {
    expect(PLAN_FEATURES.free.some((feature) => /BOGO/i.test(feature))).toBe(
      true,
    );
    expect(PLAN_FEATURES.free.some((feature) => /free gift/i.test(feature))).toBe(
      true,
    );
    expect(PLAN_FEATURES.free.some((feature) => /coupon/i.test(feature))).toBe(
      true,
    );
    expect(PLAN_FEATURES.free).toContain("Bundle builders");
    expect(
      PLAN_FEATURES.free.some((feature) => /cart/i.test(feature)),
    ).toBe(true);
    expect(PLAN_FEATURES.starter.some((feature) => /coupon/i.test(feature))).toBe(
      false,
    );
    expect(PLAN_FEATURES.free.some((feature) => /MCP/i.test(feature))).toBe(false);
    expect(PLAN_FEATURES.starter).toContain("Connect AI assistants (MCP)");
    expect(PLAN_FEATURES.starter.some((feature) => /MCP/i.test(feature))).toBe(true);
    expect(PLAN_FEATURES.starter).not.toContain("Bundle builders");
    expect(PLAN_FEATURES.starter).toContain("Email customer support");
    expect(
      PLAN_FEATURES.starter.some((feature) => /free gift/i.test(feature)),
    ).toBe(false);
  });

  it("lists the newer storefront, reporting, and A/B features on Free", () => {
    const free = PLAN_FEATURES.free.join(" | ");
    expect(free).toMatch(/ribbon badges/i);
    expect(free).toMatch(/Subscribe & Save/i);
    expect(free).toMatch(/progressive free gifts/i);
    expect(free).toMatch(/custom brand colors/i);
    expect(free).toMatch(/performance reports/i);
    expect(free).toMatch(/A\/B testing/i);
    expect(free).toMatch(/scheduling/i);
  });
});
