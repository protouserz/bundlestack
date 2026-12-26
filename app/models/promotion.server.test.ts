import { describe, expect, it } from "vitest";
import {
  defaultConfigForType,
  summarizePromotionConfig,
} from "./promotion.types";
import {
  mixPiecesFromNodes,
  parseCartProductIds,
  parsePromotionForm,
} from "./promotion.server";

describe("defaultConfigForType", () => {
  it("returns sensible BOGO defaults", () => {
    expect(defaultConfigForType("bogo")).toMatchObject({
      buyQuantity: 1,
      getQuantity: 1,
      getDiscountType: "free",
    });
  });
});

describe("summarizePromotionConfig", () => {
  it("summarizes BOGO and mix & match", () => {
    expect(
      summarizePromotionConfig("bogo", defaultConfigForType("bogo")),
    ).toBe("Buy 1, get 1 free");
    expect(
      summarizePromotionConfig("mix_match", defaultConfigForType("mix_match")),
    ).toBe("Any 3+ · 15% off");
  });
});

describe("mixPiecesFromNodes", () => {
  it("keeps numeric variant ids and drops products without variants", () => {
    expect(
      mixPiecesFromNodes([
        {
          id: "gid://shopify/Product/1",
          title: "Brush",
          featuredMedia: { image: { url: "https://cdn.example/brush.jpg" } },
          variants: {
            nodes: [
              {
                id: "gid://shopify/ProductVariant/11",
                title: "Pink",
                price: "22.99",
                availableForSale: true,
              },
            ],
          },
        },
        { id: "gid://shopify/Product/2", title: "Empty", variants: { nodes: [] } },
      ]),
    ).toEqual([
      {
        id: "gid://shopify/Product/1",
        title: "Brush",
        imageUrl: "https://cdn.example/brush.jpg",
        variants: [
          { id: "11", title: "Pink", price: "22.99", available: true },
        ],
      },
    ]);
  });
});

describe("parsePromotionForm", () => {
  it("parses a free gift form", () => {
    const formData = new FormData();
    formData.set("title", "Gift over 50");
    formData.set("status", "draft");
    formData.set(
      "config",
      JSON.stringify({
        minSubtotal: 50,
        minQuantity: null,
        giftProductIds: [],
        giftQuantity: 1,
        autoAdd: false,
      }),
    );

    expect(parsePromotionForm(formData, "free_gift")).toMatchObject({
      title: "Gift over 50",
      promotionType: "free_gift",
      status: "draft",
    });
  });

  it("parses newline-separated product IDs for BOGO", () => {
    const formData = new FormData();
    formData.set("title", "BOGO tees");
    formData.set("status", "active");
    formData.set(
      "config",
      JSON.stringify(defaultConfigForType("bogo")),
    );
    formData.set(
      "productIds",
      "gid://shopify/Product/1\ngid://shopify/Product/2",
    );

    expect(parsePromotionForm(formData, "bogo")).toMatchObject({
      title: "BOGO tees",
      productIds: [
        "gid://shopify/Product/1",
        "gid://shopify/Product/2",
      ],
    });
  });

  it("parses collection-scoped mix and match targeting", () => {
    const formData = new FormData();
    formData.set("title", "Collection mix");
    formData.set("status", "active");
    formData.set("config", JSON.stringify(defaultConfigForType("mix_match")));
    formData.set("mixTargeting", "collections");
    formData.set(
      "collectionIds",
      JSON.stringify(["gid://shopify/Collection/55"]),
    );
    formData.set("productIds", "gid://shopify/Product/1");

    expect(parsePromotionForm(formData, "mix_match")).toMatchObject({
      title: "Collection mix",
      productIds: [],
      collectionIds: ["gid://shopify/Collection/55"],
      config: { allowCollections: true },
    });
  });

  it("parses any-collection mix and match targeting", () => {
    const formData = new FormData();
    formData.set("title", "Any collection mix");
    formData.set("status", "draft");
    formData.set("config", JSON.stringify(defaultConfigForType("mix_match")));
    formData.set("mixTargeting", "any");
    formData.set("productIds", "gid://shopify/Product/1");
    formData.set("collectionIds", "[]");

    expect(parsePromotionForm(formData, "mix_match")).toMatchObject({
      productIds: [],
      collectionIds: [],
      config: { allowCollections: true },
    });
  });
});

describe("parseCartProductIds", () => {
  it("normalizes numeric ids, drops junk, and caps the list", () => {
    expect(parseCartProductIds("11, gid://shopify/Product/22, nope, 11")).toEqual([
      "gid://shopify/Product/11",
      "gid://shopify/Product/22",
    ]);
    expect(parseCartProductIds("1,2,3", 2)).toEqual([
      "gid://shopify/Product/1",
      "gid://shopify/Product/2",
    ]);
  });
});
