import { describe, expect, it } from "vitest";
import { planAllowsAovFeatures } from "./plan-access.server";
import { planIncludesPromotionType } from "./promotion-access.server";

describe("planAllowsAovFeatures", () => {
  it("keeps paid AOV features off Free", () => {
    expect(planAllowsAovFeatures("free")).toBe(false);
  });

  it("unlocks AOV features on every paid tier, including Pro and Scale", () => {
    expect(planAllowsAovFeatures("starter" as never)).toBe(true);
    expect(planAllowsAovFeatures("scale")).toBe(true);
    expect(planAllowsAovFeatures("pro")).toBe(true);
  });
});

describe("planIncludesPromotionType", () => {
  it("keeps BOGO, free gifts, upsells, and mix & match on Free", () => {
    expect(planIncludesPromotionType("free", "bogo")).toBe(true);
    expect(planIncludesPromotionType("free", "free_gift")).toBe(true);
    expect(planIncludesPromotionType("free", "fbt")).toBe(true);
    expect(planIncludesPromotionType("free", "mix_match")).toBe(true);
  });

  it("keeps bundle builders on Free", () => {
    expect(planIncludesPromotionType("free", "bundle_builder")).toBe(true);
    expect(planIncludesPromotionType("pro", "bogo")).toBe(true);
    expect(planIncludesPromotionType("starter" as never, "bundle_builder")).toBe(true);
  });
});

describe("Pro-only promotion and storefront features", () => {
  it("gates AI recommendations, add-ons, and free shipping to paid plans", () => {
    expect(planIncludesPromotionType("free", "ai_recommendation")).toBe(false);
    expect(planIncludesPromotionType("free", "add_on")).toBe(false);
    expect(planIncludesPromotionType("free", "free_shipping")).toBe(false);
    expect(planIncludesPromotionType("starter" as never, "ai_recommendation")).toBe(true);
    expect(planIncludesPromotionType("pro", "add_on")).toBe(true);
    expect(planIncludesPromotionType("pro", "free_shipping")).toBe(true);
  });
});
