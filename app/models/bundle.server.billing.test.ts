import { describe, expect, it } from "vitest";
import { SHOPIFY_BILLING_PLANS } from "../billing.shopify";
import {
  resolveBillingPlan,
  resolveCurrentBillingPlan,
  resolvePendingBillingPlan,
  resolvePendingBillingPeriod,
} from "./bundle.server";

describe("resolveBillingPlan", () => {
  it("returns free when there is no active subscription", () => {
    expect(resolveBillingPlan([])).toBe("free");
    expect(resolveBillingPlan(["Some other app plan"])).toBe("free");
  });

  it("maps active Shopify subscription names to tiers", () => {
    expect(resolveBillingPlan([SHOPIFY_BILLING_PLANS.SUPPORT])).toBe("pro");
    expect(resolveBillingPlan([SHOPIFY_BILLING_PLANS.STARTER])).toBe("pro");
    expect(resolveBillingPlan([SHOPIFY_BILLING_PLANS.PRO])).toBe("pro");
    expect(resolveBillingPlan([SHOPIFY_BILLING_PLANS.PRO_ANNUAL])).toBe("pro");
    expect(resolveBillingPlan([SHOPIFY_BILLING_PLANS.SCALE])).toBe("scale");
    expect(resolveBillingPlan([SHOPIFY_BILLING_PLANS.SCALE_ANNUAL])).toBe(
      "scale",
    );
  });

  it("picks the highest active tier when multiple subscriptions exist", () => {
    expect(
      resolveBillingPlan([
        SHOPIFY_BILLING_PLANS.PRO,
        SHOPIFY_BILLING_PLANS.SCALE,
      ]),
    ).toBe("scale");
    expect(resolveBillingPlan(["Starter", "Growth"])).toBe("scale");
  });
});

describe("resolveCurrentBillingPlan", () => {
  it("uses verified active subscriptions over query params", () => {
    expect(
      resolveCurrentBillingPlan({
        activeSubscriptionNames: [SHOPIFY_BILLING_PLANS.STARTER],
        planHandle: "pro",
        chargeId: "123",
        storedPlan: "free",
      }),
    ).toBe("pro");
  });

  it("does not upgrade from plan_handle or charge_id alone", () => {
    expect(
      resolveCurrentBillingPlan({
        activeSubscriptionNames: [],
        planHandle: "pro",
        chargeId: "attacker-charge",
        storedPlan: "free",
      }),
    ).toBe("free");

    expect(
      resolveCurrentBillingPlan({
        activeSubscriptionNames: [],
        planHandle: "growth",
        chargeId: null,
        storedPlan: "free",
      }),
    ).toBe("free");
  });

  it("keeps the stored plan when Shopify reports no paid subscription", () => {
    expect(
      resolveCurrentBillingPlan({
        activeSubscriptionNames: [],
        planHandle: "pro",
        chargeId: "123",
        storedPlan: "scale",
      }),
    ).toBe("scale");
  });
});

describe("resolvePendingBillingPlan", () => {
  it("returns null for empty or free pending values", () => {
    expect(resolvePendingBillingPlan("")).toBeNull();
    expect(resolvePendingBillingPlan("free")).toBeNull();
    expect(resolvePendingBillingPlan("invalid")).toBeNull();
  });

  it("returns paid tiers when pending and normalizes legacy starter", () => {
    expect(resolvePendingBillingPlan("starter")).toBe("pro");
    expect(resolvePendingBillingPlan("pro")).toBe("pro");
    expect(resolvePendingBillingPlan("scale")).toBe("scale");
    expect(resolvePendingBillingPlan("pro:annual")).toBe("pro");
    expect(resolvePendingBillingPlan("scale:annual")).toBe("scale");
  });
});

describe("resolvePendingBillingPeriod", () => {
  it("reads the period suffix from pending billing values", () => {
    expect(resolvePendingBillingPeriod("pro:annual")).toBe("annual");
    expect(resolvePendingBillingPeriod("scale:annual")).toBe("annual");
    expect(resolvePendingBillingPeriod("pro")).toBe("monthly");
    expect(resolvePendingBillingPeriod("scale")).toBe("monthly");
    expect(resolvePendingBillingPeriod("")).toBe("monthly");
  });
});
