import { describe, expect, it } from "vitest";
import {
  getBillingSummary,
  getNextPlan,
  getSuggestedPlanForRedemptions,
} from "./billing.server";

describe("getSuggestedPlanForRedemptions", () => {
  it("does not upsell the product based on redemption volume", () => {
    expect(getSuggestedPlanForRedemptions(0)).toBe("free");
    expect(getSuggestedPlanForRedemptions(5000)).toBe("free");
  });
});

describe("getNextPlan", () => {
  it("offers Pro from Free, Scale from Pro, and nothing after Scale", () => {
    expect(getNextPlan("free")).toBe("pro");
    expect(getNextPlan("pro")).toBe("scale");
    expect(getNextPlan("scale")).toBeNull();
  });

  it("treats legacy starter as Pro", () => {
    expect(getNextPlan("starter" as never)).toBe("scale");
  });
});

describe("getBillingSummary", () => {
  it("normalizes legacy paid tiers to Pro and reports monthly + annual prices", () => {
    const summary = getBillingSummary("starter" as never, 1200);

    expect(summary.discountRedemptions).toBe(1200);
    expect(summary.plan).toBe("pro");
    expect(summary.planLabel).toBe("Pro");
    expect(summary.monthlyPrice).toBe(4.99);
    expect(summary.annualPrice).toBe(49);
    expect(summary.nextPlan).toBe("scale");
    expect(summary.nextPlanPrice).toBe(14.99);
    expect(summary.suggestedPlan).toBe("free");
  });

  it("reports Scale pricing", () => {
    const summary = getBillingSummary("scale", 42);
    expect(summary.plan).toBe("scale");
    expect(summary.planLabel).toBe("Scale");
    expect(summary.monthlyPrice).toBe(14.99);
    expect(summary.annualPrice).toBe(149);
    expect(summary.nextPlan).toBeNull();
  });
});
