import { describe, expect, it } from "vitest";
import {
  parseOfferForm,
  isCatalogOffer,
  offerDiscountSummary,
  orderCollectionPieces,
  previewProductFromNode,
  selectStorefrontBadges,
} from "./bundle.server";
import {
  isOfferLive,
  offerAppliesToProduct,
  offerScheduleState,
  storefrontBadgeText,
  storefrontPreviewModel,
} from "./offer";

function form(entries) {
  const data = new FormData();

  for (const [key, value] of Object.entries(entries)) {
    data.set(key, value);
  }

  return data;
}

const validProductId = "gid://shopify/Product/123456789";
const validTiers = JSON.stringify([
  { minQty: 2, discountType: "percentage", discountValue: 10 },
]);

describe("parseOfferForm", () => {
  it("parses a valid offer form", () => {
    const result = parseOfferForm(
      form({
        title: "Buy more save more",
        status: "active",
        productIds: validProductId,
        tiers: validTiers,
      }),
    );

    expect(result.title).toBe("Buy more save more");
    expect(result.status).toBe("active");
    expect(result.productIds).toEqual([validProductId]);
    expect(result.tiers).toHaveLength(1);
  });
  it("rejects missing title", () => {
    expect(() =>
      parseOfferForm(
        form({
          title: "",
          productIds: validProductId,
          tiers: validTiers,
        }),
      ),
    ).toThrow(Response);
  });
  it("rejects invalid product IDs", () => {
    expect(() =>
      parseOfferForm(
        form({
          title: "Test",
          productIds: "not-a-gid",
          tiers: validTiers,
        }),
      ),
    ).toThrow(Response);
  });
  it("rejects invalid tier JSON", () => {
    expect(() =>
      parseOfferForm(
        form({
          title: "Test",
          productIds: validProductId,
          tiers: "{bad",
        }),
      ),
    ).toThrow(Response);
  });
  it("rejects percentage discounts over 50%", () => {
    expect(() =>
      parseOfferForm(
        form({
          title: "Test",
          status: "active",
          productIds: validProductId,
          tiers: JSON.stringify([
            { minQty: 2, discountType: "percentage", discountValue: 100 },
          ]),
        }),
      ),
    ).toThrow(Response);
  });
  it("rejects invalid status values", () => {
    expect(() =>
      parseOfferForm(
        form({
          title: "Test",
          status: "live",
          productIds: validProductId,
          tiers: validTiers,
        }),
      ),
    ).toThrow(Response);
  });
  it("accepts a catalog-wide offer with allProducts", () => {
    const result = parseOfferForm(
      form({
        title: "Storewide",
        status: "active",
        allProducts: "true",
        tiers: validTiers,
      }),
    );

    expect(result.productIds).toEqual([]);
    expect(result.collectionIds).toEqual([]);
    expect(isCatalogOffer(result.productIds, result.collectionIds)).toBe(true);
  });
  it("accepts a collection-targeted offer", () => {
    const result = parseOfferForm(
      form({
        title: "Laptop batteries",
        status: "active",
        targeting: "collections",
        collectionIds: "gid://shopify/Collection/55",
        tiers: validTiers,
      }),
    );

    expect(result.productIds).toEqual([]);
    expect(result.collectionIds).toEqual(["gid://shopify/Collection/55"]);
    expect(isCatalogOffer(result.productIds, result.collectionIds)).toBe(false);
  });
  it("rejects a collection offer with no collections selected", () => {
    expect(() =>
      parseOfferForm(
        form({
          title: "Laptop batteries",
          status: "active",
          targeting: "collections",
          tiers: validTiers,
        }),
      ),
    ).toThrow(Response);
  });
  it("rejects an offer with no products and no allProducts flag", () => {
    expect(() =>
      parseOfferForm(
        form({
          title: "Test",
          status: "active",
          tiers: validTiers,
        }),
      ),
    ).toThrow(Response);
  });
  it("accepts a buy-one-get-one-free offer", () => {
    const result = parseOfferForm(
      form({
        title: "BOGO",
        status: "active",
        offerType: "bogo",
        allProducts: "true",
        tiers: JSON.stringify([
          {
            minQty: 1,
            getQty: 1,
            discountType: "percentage",
            discountValue: 100,
          },
        ]),
      }),
    );

    expect(result.offerType).toBe("bogo");
    expect(result.widgetLook).toMatchObject({
      matchTheme: true,
      accent: "#121212",
    });
    expect(result.tiers).toEqual([
      {
        minQty: 1,
        getQty: 1,
        discountType: "percentage",
        discountValue: 100,
        label: "Buy 1 get 1 free",
      },
    ]);
  });
  it("rejects BOGO buy quantity of 0", () => {
    expect(() =>
      parseOfferForm(
        form({
          title: "BOGO",
          status: "active",
          offerType: "bogo",
          allProducts: "true",
          tiers: JSON.stringify([{ minQty: 0, getQty: 1 }]),
        }),
      ),
    ).toThrow(Response);
  });
  it("parses widget look colors from the edit form", () => {
    const result = parseOfferForm(
      form({
        title: "Styled",
        status: "active",
        allProducts: "true",
        tiers: validTiers,
        widgetMatchTheme: "false",
        widgetHeading: "Volume deals",
        widgetAccent: "#c9a227",
        widgetBackground: "#f8fafc",
        widgetTextColor: "#0b1b3a",
        widgetSelectedBackground: "#fff7d6",
      }),
    );

    expect(result.widgetLook).toEqual({
      heading: "Volume deals",
      matchTheme: false,
      accent: "#c9a227",
      background: "#f8fafc",
      textColor: "#0b1b3a",
      selectedBackground: "#fff7d6",
      layout: "stack",
      placement: "theme",
      mixStyle: "classic",
      subscription: {
        enabled: false,
        discountValue: 10,
        intervals: ["Every week", "Every 2 weeks", "Every month"],
        badge: "",
      },
    });
  });
  it("keeps the current mix picker unless detailed is selected", () => {
    const classic = parseOfferForm(
      form({
        title: "Styled",
        status: "active",
        allProducts: "true",
        tiers: validTiers,
      }),
    );

    expect(classic.widgetLook?.mixStyle).toBe("classic");
    const detailed = parseOfferForm(
      form({
        title: "Styled",
        status: "active",
        allProducts: "true",
        tiers: validTiers,
        widgetMixStyle: "detailed",
      }),
    );

    expect(detailed.widgetLook).toMatchObject({
      matchTheme: true,
      mixStyle: "detailed",
    });
  });
  it("parses horizontal layout and below-price placement", () => {
    const result = parseOfferForm(
      form({
        title: "Styled",
        status: "active",
        allProducts: "true",
        tiers: validTiers,
        widgetLayout: "row",
        widgetPlacement: "after_price",
      }),
    );

    expect(result.widgetLook).toMatchObject({
      layout: "row",
      placement: "after_price",
    });
  });
  it("parses wrapping horizontal layout", () => {
    const result = parseOfferForm(
      form({
        title: "Styled",
        status: "active",
        allProducts: "true",
        tiers: validTiers,
        widgetLayout: "wrap",
        widgetPlacement: "before_atc",
      }),
    );

    expect(result.widgetLook).toMatchObject({
      layout: "wrap",
      placement: "before_atc",
    });
  });
  it("defaults widget look to match the live theme", () => {
    const result = parseOfferForm(
      form({
        title: "Styled",
        status: "active",
        allProducts: "true",
        tiers: validTiers,
      }),
    );

    expect(result.widgetLook).toMatchObject({
      matchTheme: true,
      accent: "#121212",
      background: "#ffffff",
      textColor: "#121212",
    });
  });
  it("treats older saved palettes without matchTheme as match theme", () => {
    const result = parseOfferForm(
      form({
        title: "Styled",
        status: "active",
        allProducts: "true",
        tiers: validTiers,
        widgetAccent: "#c9a227",
        widgetBackground: "#f8fafc",
        widgetTextColor: "#0b1b3a",
        widgetSelectedBackground: "#fff7d6",
      }),
    );

    expect(result.widgetLook).toMatchObject({
      matchTheme: true,
      accent: "#121212",
    });
  });
  it("falls back to emerald when custom colors are invalid", () => {
    const result = parseOfferForm(
      form({
        title: "Styled",
        status: "active",
        allProducts: "true",
        tiers: validTiers,
        widgetMatchTheme: "false",
        widgetAccent: "red",
      }),
    );

    expect(result.widgetLook?.matchTheme).toBe(false);
    expect(result.widgetLook?.accent).toBe("#059669");
  });
  it("parses optional offer schedule dates", () => {
    const result = parseOfferForm(
      form({
        title: "Weekend sale",
        status: "active",
        allProducts: "true",
        tiers: validTiers,
        startsAt: "2026-12-27T09:00",
        endsAt: "2026-12-28T09:00",
      }),
    );

    expect(result.startsAt).toBeInstanceOf(Date);
    expect(result.endsAt).toBeInstanceOf(Date);
    expect(new Date(result.endsAt).getTime()).toBeGreaterThan(
      new Date(result.startsAt).getTime(),
    );
  });
  it("rejects an end date that is not after the start date", () => {
    expect(() =>
      parseOfferForm(
        form({
          title: "Weekend sale",
          status: "active",
          allProducts: "true",
          tiers: validTiers,
          startsAt: "2026-12-28T09:00",
          endsAt: "2026-12-27T09:00",
        }),
      ),
    ).toThrow(Response);
  });
  it("still rejects unknown offer types", () => {
    expect(() =>
      parseOfferForm(
        form({
          title: "Test",
          status: "active",
          offerType: "free_gift",
          allProducts: "true",
          tiers: validTiers,
        }),
      ),
    ).toThrow(Response);
  });
});
describe("offerDiscountSummary", () => {
  it("summarizes BOGO deals", () => {
    expect(
      offerDiscountSummary({
        offerType: "bogo",
        tiers: [
          {
            minQty: 1,
            getQty: 1,
            discountType: "percentage",
            discountValue: 100,
          },
        ],
      }),
    ).toBe("Buy 1 get 1 free");
  });
});
describe("selectStorefrontBadges", () => {
  const qb = {
    offerType: "quantity_break",
    productIds: [],
    tiers: [
      { minQty: 2, discountType: "percentage", discountValue: 10 },
      { minQty: 3, discountType: "percentage", discountValue: 15 },
    ],
  };
  const bogo = {
    offerType: "bogo",
    productIds: [],
    tiers: [
      {
        minQty: 1,
        getQty: 1,
        discountType: "percentage",
        discountValue: 100,
      },
    ],
  };

  it("emits a catalog badge for all-products BOGO", () => {
    const { catalog, byProductId } = selectStorefrontBadges([bogo]);

    expect(byProductId.size).toBe(0);
    expect(catalog).toMatchObject({
      offerType: "bogo",
      minQty: 1,
      getQty: 1,
    });
  });
  it("prefers BOGO copy over a catalog quantity-break", () => {
    const { catalog } = selectStorefrontBadges([qb, bogo]);

    expect(catalog?.offerType).toBe("bogo");
    expect(catalog?.getQty).toBe(1);
  });
  it("lets a product-specific BOGO override a catalog quantity-break", () => {
    const { catalog, byProductId } = selectStorefrontBadges([
      qb,
      { ...bogo, productIds: ["gid://shopify/Product/1"] },
    ]);

    expect(catalog?.offerType).toBe("quantity_break");
    expect(byProductId.get("gid://shopify/Product/1")?.offerType).toBe("bogo");
  });
  it("does not treat a collection offer as catalog-wide", () => {
    const { catalog, byProductId, byCollectionId } = selectStorefrontBadges([
      {
        ...qb,
        productIds: [],
        collectionIds: ["gid://shopify/Collection/55"],
      },
    ]);

    expect(catalog).toBeNull();
    expect(byProductId.size).toBe(0);
    expect(byCollectionId.get("gid://shopify/Collection/55")?.offerType).toBe(
      "quantity_break",
    );
  });
  it("carries widgetLook onto overlay badge copy", () => {
    const widgetLook = {
      heading: "Buy more, save more",
      matchTheme: false,
      accent: "#be123c",
      background: "#fff7f4",
      textColor: "#4a1025",
      selectedBackground: "#ffe4e6",
      layout: "stack",
      placement: "theme",
      mixStyle: "classic",
    };
    const { catalog } = selectStorefrontBadges([{ ...bogo, widgetLook }]);

    expect(catalog?.widgetLook).toEqual(widgetLook);
  });
});
describe("offerAppliesToProduct", () => {
  it("matches products in a targeted collection", () => {
    expect(
      offerAppliesToProduct(
        {
          productIds: [],
          collectionIds: ["gid://shopify/Collection/55"],
        },
        "gid://shopify/Product/1",
        ["gid://shopify/Collection/55"],
      ),
    ).toBe(true);
  });
  it("does not match products outside the targeted collection", () => {
    expect(
      offerAppliesToProduct(
        {
          productIds: [],
          collectionIds: ["gid://shopify/Collection/55"],
        },
        "gid://shopify/Product/1",
        ["gid://shopify/Collection/99"],
      ),
    ).toBe(false);
  });
});
describe("storefront preview", () => {
  it("builds quantity-break overlay copy and sample prices", () => {
    const model = storefrontPreviewModel({
      offerType: "quantity_break",
      title: "Buy more, save more",
      tiers: [
        {
          minQty: 2,
          discountType: "percentage",
          discountValue: 10,
          label: "Save 10%",
        },
        {
          minQty: 3,
          discountType: "percentage",
          discountValue: 15,
          label: "Save 15%",
        },
      ],
    });

    expect(
      storefrontBadgeText({
        offerType: "quantity_break",
        tiers: model.rows.length
          ? [
              { minQty: 2, discountType: "percentage", discountValue: 10 },
              { minQty: 3, discountType: "percentage", discountValue: 15 },
            ]
          : [],
      }),
    ).toBe("Buy 2, save 10%");
    expect(model.overlay).toBe("Buy 2, save 10%");
    expect(model.rows[0]).toMatchObject({
      label: "Buy 2",
      badge: "Save 10%",
      unitPriceLabel: "$36.00 each",
      defaultSelected: false,
    });
  });
  it("preselects a BOGO row and uses Free as the badge", () => {
    const model = storefrontPreviewModel({
      offerType: "bogo",
      title: "Buy 1 get 1 free",
      tiers: [
        {
          minQty: 1,
          getQty: 1,
          discountType: "percentage",
          discountValue: 100,
        },
      ],
    });

    expect(model.overlay).toBe("Buy 1 get 1 free");
    expect(model.rows[0]).toMatchObject({
      label: "Buy 1 get 1 free",
      badge: "Free",
      unitPriceLabel: "$20.00 each",
      defaultSelected: true,
    });
  });
  it("prices tiers from a live product amount and currency", () => {
    const model = storefrontPreviewModel(
      {
        offerType: "quantity_break",
        title: "Buy more, save more",
        tiers: [
          {
            minQty: 2,
            discountType: "percentage",
            discountValue: 10,
            label: "Save 10%",
          },
        ],
      },
      { exampleAmount: 49, currencyCode: "USD" },
    );

    expect(model.rows[0].unitPriceLabel).toBe("$44.10 each");
  });
});
describe("previewProductFromNode", () => {
  it("maps image, price, and storefront URL", () => {
    expect(
      previewProductFromNode(
        {
          title: "Forest bed",
          handle: "forest-bed",
          onlineStoreUrl: "https://pawnest.com/products/forest-bed",
          featuredMedia: {
            image: { url: "https://cdn.example/bed.jpg", altText: "Bed" },
          },
          priceRangeV2: {
            minVariantPrice: { amount: "49.00", currencyCode: "USD" },
          },
        },
        "pawnest-2272.myshopify.com",
      ),
    ).toEqual({
      title: "Forest bed",
      handle: "forest-bed",
      imageUrl: "https://cdn.example/bed.jpg",
      imageAlt: "Bed",
      exampleAmount: 49,
      currencyCode: "USD",
      storefrontUrl: "https://pawnest.com/products/forest-bed",
    });
  });
  it("puts the current product first in collection mix pieces", () => {
    expect(
      orderCollectionPieces(
        [
          {
            id: "gid://shopify/Product/2",
            title: "Liquid",
            variants: [
              { id: "22", title: "Default", price: "10.00", available: true },
            ],
          },
          {
            id: "gid://shopify/Product/1",
            title: "Complete",
            variants: [
              { id: "11", title: "Ice", price: "20.00", available: true },
            ],
          },
        ],
        "gid://shopify/Product/1",
      ).map((piece) => piece.id),
    ).toEqual(["gid://shopify/Product/1", "gid://shopify/Product/2"]);
  });
  it("falls back to the shop product URL when the storefront URL is missing", () => {
    expect(
      previewProductFromNode(
        { title: "Forest bed", handle: "forest-bed" },
        "pawnest-2272.myshopify.com",
      )?.storefrontUrl,
    ).toBe("https://pawnest-2272.myshopify.com/products/forest-bed");
  });
});
describe("offer schedule", () => {
  const now = new Date("2026-12-26T12:00:00.000Z");

  it("treats an active offer inside its window as live", () => {
    expect(
      isOfferLive(
        {
          status: "active",
          startsAt: "2026-12-26T10:00:00.000Z",
          endsAt: "2026-12-27T10:00:00.000Z",
        },
        now,
      ),
    ).toBe(true);
  });
  it("hides scheduled and expired offers from the storefront window", () => {
    expect(
      offerScheduleState(
        { status: "active", startsAt: "2026-12-27T10:00:00.000Z" },
        now,
      ),
    ).toBe("scheduled");
    expect(
      isOfferLive(
        { status: "active", endsAt: "2026-12-26T11:00:00.000Z" },
        now,
      ),
    ).toBe(false);
  });
});
describe("parseOfferForm A/B testing", () => {
  it("parses an enabled A/B test with Variant B tiers", () => {
    const result = parseOfferForm(
      form({
        title: "Test offer",
        status: "active",
        productIds: validProductId,
        tiers: validTiers,
        experimentEnabled: "on",
        experimentSplit: "35",
        variantBLabel: "3 for 20%",
        variantBTiers: JSON.stringify([
          { minQty: 2, discountType: "percentage", discountValue: 20 },
          { minQty: 3, discountType: "percentage", discountValue: 25 },
        ]),
      }),
    );

    expect(result.experimentEnabled).toBe(true);
    expect(result.experimentSplit).toBe(35);
    expect(result.variantBLabel).toBe("3 for 20%");
    expect(result.variantBTiers).toHaveLength(2);
    expect(result.variantBTiers?.[0]).toMatchObject({
      minQty: 2,
      discountValue: 20,
    });
  });
  it("clamps the split to 5-95", () => {
    const result = parseOfferForm(
      form({
        title: "Test offer",
        status: "active",
        productIds: validProductId,
        tiers: validTiers,
        experimentEnabled: "on",
        experimentSplit: "99",
        variantBTiers: validTiers,
      }),
    );

    expect(result.experimentSplit).toBe(95);
  });
  it("rejects an enabled A/B test without Variant B tiers", () => {
    expect(() =>
      parseOfferForm(
        form({
          title: "Test offer",
          status: "active",
          productIds: validProductId,
          tiers: validTiers,
          experimentEnabled: "on",
          variantBTiers: "[]",
        }),
      ),
    ).toThrow(Response);
  });
  it("rejects Variant B percentage discounts over 50%", () => {
    expect(() =>
      parseOfferForm(
        form({
          title: "Test offer",
          status: "active",
          productIds: validProductId,
          tiers: validTiers,
          experimentEnabled: "on",
          variantBTiers: JSON.stringify([
            { minQty: 2, discountType: "percentage", discountValue: 60 },
          ]),
        }),
      ),
    ).toThrow(Response);
  });
  it("strips A/B configuration from BOGO offers", () => {
    const result = parseOfferForm(
      form({
        title: "BOGO",
        status: "active",
        offerType: "bogo",
        allProducts: "true",
        tiers: JSON.stringify([
          {
            minQty: 1,
            getQty: 1,
            discountType: "percentage",
            discountValue: 100,
          },
        ]),
        experimentEnabled: "on",
        variantBTiers: validTiers,
      }),
    );

    expect(result.experimentEnabled).toBe(false);
    expect(result.variantBTiers).toEqual([]);
  });
});
