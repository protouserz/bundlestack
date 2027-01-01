import { describe, expect, it } from "vitest";
import {
  getTierForPlanHandle,
  getTierForShopifyPlan,
  SHOPIFY_BILLING_PLANS,
  shopifyBillingConfig,
} from "./billing.shopify";

describe("getTierForPlanHandle", () => {
  it("maps Shopify App Pricing handles to the matching tier", () => {
    expect(getTierForPlanHandle("growth")).toBe("scale");
    expect(getTierForPlanHandle("starter")).toBe("pro");
    expect(getTierForPlanHandle("support")).toBe("pro");
    expect(getTierForPlanHandle("pro")).toBe("pro");
    expect(getTierForPlanHandle("scale")).toBe("scale");
    expect(getTierForPlanHandle("free")).toBe("free");
  });
});

describe("getTierForShopifyPlan", () => {
  it("maps current and legacy Shopify billing plan names to tiers", () => {
    expect(getTierForShopifyPlan(SHOPIFY_BILLING_PLANS.SUPPORT)).toBe("pro");
    expect(getTierForShopifyPlan(SHOPIFY_BILLING_PLANS.STARTER)).toBe("pro");
    expect(getTierForShopifyPlan(SHOPIFY_BILLING_PLANS.SCALE)).toBe("scale");
    expect(getTierForShopifyPlan(SHOPIFY_BILLING_PLANS.SCALE_ANNUAL)).toBe(
      "scale",
    );
    expect(getTierForShopifyPlan(SHOPIFY_BILLING_PLANS.PRO)).toBe("pro");
    expect(getTierForShopifyPlan(SHOPIFY_BILLING_PLANS.PRO_ANNUAL)).toBe("pro");
  });

  it("maps managed pricing style short names exactly", () => {
    expect(getTierForShopifyPlan("Support")).toBe("pro");
    expect(getTierForShopifyPlan("Starter")).toBe("pro");
    expect(getTierForShopifyPlan("Growth")).toBe("scale");
    expect(getTierForShopifyPlan("Pro")).toBe("pro");
    expect(getTierForShopifyPlan("Scale")).toBe("scale");
  });

  it("does not substring-match unrelated plan names", () => {
    expect(getTierForShopifyPlan("Summer Promo")).toBeNull();
    expect(getTierForShopifyPlan("Professional Services")).toBeNull();
    expect(getTierForShopifyPlan("Growth Spurt Add-on")).toBeNull();
  });
});

describe("shopifyBillingConfig", () => {
  it("prices Pro, Scale, annual plans, and the grandfathered support plan", () => {
    const config = shopifyBillingConfig();
    const amounts = Object.fromEntries(
      Object.entries(config).map(([name, plan]) => [
        name,
        plan.lineItems[0]?.amount,
      ]),
    );
    expect(amounts[SHOPIFY_BILLING_PLANS.PRO]).toBe(4.99);
    expect(amounts[SHOPIFY_BILLING_PLANS.PRO_ANNUAL]).toBe(49);
    expect(amounts[SHOPIFY_BILLING_PLANS.SCALE]).toBe(14.99);
    expect(amounts[SHOPIFY_BILLING_PLANS.SCALE_ANNUAL]).toBe(149);
    expect(amounts[SHOPIFY_BILLING_PLANS.SUPPORT]).toBe(2);
  });
});
