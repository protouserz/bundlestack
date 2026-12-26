import { describe, expect, it } from "vitest";
import { MCP_TOOLS } from "./tools.server";
import { planIncludesPromotionType } from "../models/promotion-access.server";

describe("MCP tools", () => {
  it("exposes the sketched read and write tools", () => {
    const names = MCP_TOOLS.map((tool) => tool.name);
    expect(names).toEqual(
      expect.arrayContaining([
        "list_offers",
        "get_offer",
        "create_quantity_offer",
        "create_mix_match",
        "create_coupon",
        "store_health",
        "sync_status",
        "create_promotion",
      ]),
    );
  });

  it("keeps bundle builders on Pro and mix and match on Free", () => {
    expect(planIncludesPromotionType("free", "mix_match")).toBe(true);
    expect(planIncludesPromotionType("free", "bundle_builder")).toBe(false);
    expect(planIncludesPromotionType("starter", "bundle_builder")).toBe(true);
  });
});
