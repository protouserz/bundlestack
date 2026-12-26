import { describe, expect, it } from "vitest";
import {
  parseCouponInput,
  parseMixMatchInput,
  parseQuantityOfferInput,
  requireConfirm,
} from "./input.server";

describe("MCP tool input", () => {
  it("requires confirm before writes", () => {
    expect(requireConfirm({})?.needsConfirm).toBe(true);
    expect(requireConfirm({ confirm: true })).toBeNull();
  });

  it("normalizes numeric product IDs on quantity offers", () => {
    const input = parseQuantityOfferInput({
      title: "Buy more",
      productIds: ["123"],
      tiers: [{ minQty: 2, discountType: "percentage", discountValue: 10 }],
    });
    expect(input.productIds).toEqual(["gid://shopify/Product/123"]);
    expect(input.status).toBe("draft");
  });

  it("parses collection mix and match", () => {
    const input = parseMixMatchInput({
      title: "Mix tees",
      targeting: "collections",
      collectionIds: ["gid://shopify/Collection/9"],
      minItems: 2,
      discountValue: 15,
    });
    expect(input.collectionIds).toEqual(["gid://shopify/Collection/9"]);
    expect(input.productIds).toEqual([]);
  });

  it("rejects a coupon without a code", () => {
    expect(() =>
      parseCouponInput({ title: "Welcome", discountValue: 10 }),
    ).toThrow(/code/i);
  });
});
