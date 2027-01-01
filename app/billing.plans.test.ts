import { describe, expect, it } from "vitest";
import {
  PLAN_ANNUAL_PRICES,
  PLAN_FEATURES,
  PLAN_LABELS,
  PLAN_LIMITS,
  PLAN_ORDER,
  PLAN_PRICES,
  PLAN_TRIAL_DAYS,
  SUPPORT_PLAN,
  formatPlanPrice,
  isPaidPlan,
  normalizeBillingPlan,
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

  it("offers Free, Pro at $4.99/mo ($49/yr), and Scale at $14.99/mo ($149/yr)", () => {
    const tiers: BillingPlan[] = ["free", "pro", "scale"];
    expect(PLAN_ORDER).toEqual(tiers);
    expect(SUPPORT_PLAN).toBe("pro");
    expect(PLAN_PRICES.pro).toBe(4.99);
    expect(PLAN_PRICES.scale).toBe(14.99);
    expect(PLAN_ANNUAL_PRICES.pro).toBe(49);
    expect(PLAN_ANNUAL_PRICES.scale).toBe(149);
    expect(PLAN_LABELS[SUPPORT_PLAN]).toBe("Pro");
    expect(formatPlanPrice("pro", "monthly")).toBe("$4.99");
    expect(formatPlanPrice("pro", "annual")).toBe("$49");
    expect(formatPlanPrice("scale", "monthly")).toBe("$14.99");
    expect(formatPlanPrice("scale", "annual")).toBe("$149");
    expect(PLAN_TRIAL_DAYS).toBe(14);
    expect(isPaidPlan("starter")).toBe(true);
    expect(isPaidPlan("pro")).toBe(true);
    expect(isPaidPlan("scale")).toBe(true);
    expect(isPaidPlan("free")).toBe(false);
    expect(normalizeBillingPlan("starter")).toBe("pro");
    expect(PLAN_LIMITS.pro.storefrontViewsPerMonth).toBe(100_000);
    expect(PLAN_LIMITS.scale.storefrontViewsPerMonth).toBe(500_000);
    expect(PLAN_LIMITS.scale.analyticsDays).toBe(365);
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
    expect(PLAN_FEATURES.pro.some((feature) => /coupon/i.test(feature))).toBe(
      false,
    );
    expect(PLAN_FEATURES.free.some((feature) => /MCP/i.test(feature))).toBe(false);
    expect(PLAN_FEATURES.pro).toContain("Connect AI assistants (MCP)");
    expect(PLAN_FEATURES.pro.some((feature) => /MCP/i.test(feature))).toBe(true);
    expect(PLAN_FEATURES.pro).not.toContain("Bundle builders");
    expect(PLAN_FEATURES.pro).toContain("Email customer support");
    expect(
      PLAN_FEATURES.pro.some((feature) => /free gift/i.test(feature)),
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

  it("lists higher limits and priority support on Scale", () => {
    const scale = PLAN_FEATURES.scale.join(" | ");
    expect(scale).toMatch(/Everything in Pro/i);
    expect(scale).toMatch(/500k/i);
    expect(scale).toMatch(/365-day/i);
    expect(scale).toMatch(/Priority/i);
  });
});
