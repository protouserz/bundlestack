import { describe, expect, it } from "vitest";
import {
  DiscountClass,
  ProductDiscountSelectionStrategy,
} from "../generated/api";
import { cartLinesDiscountsGenerateRun } from "./cart_lines_discounts_generate_run";

function input(jsonValue: Record<string, unknown>, quantity = 3) {
  return {
    cart: {
      lines: [
        {
          id: "gid://shopify/CartLine/0",
          quantity,
          cost: { amountPerQuantity: { amount: "10.0" } },
          merchandise: {
            __typename: "ProductVariant" as const,
            id: "gid://shopify/ProductVariant/1",
            product: {
              id: "gid://shopify/Product/1",
              inAnyCollection: false,
            },
          },
        },
        {
          id: "gid://shopify/CartLine/1",
          quantity: 1,
          cost: { amountPerQuantity: { amount: "5.0" } },
          merchandise: {
            __typename: "ProductVariant" as const,
            id: "gid://shopify/ProductVariant/2",
            product: {
              id: "gid://shopify/Product/2",
              inAnyCollection: false,
            },
          },
        },
      ],
    },
    discount: {
      discountClasses: [DiscountClass.Product],
      metafield: { jsonValue },
    },
  };
}

describe("promotion discounts", () => {
  it("uses Variant B tiers only when the cart is tagged for that experiment", () => {
    const config = {
      productIds: ["gid://shopify/Product/1"],
      tiers: [{ minQty: 2, discountValue: 10 }],
      experiment: {
        id: "offer123",
        variantBTiers: [{ minQty: 2, discountValue: 25 }],
      },
    };
    const variantA = input(config, 2);
    const resultA = cartLinesDiscountsGenerateRun(variantA as never);
    expect(resultA.operations[0]?.productDiscountsAdd?.candidates[0]?.value).toEqual({
      percentage: { value: 10 },
    });

    const variantB = input(config, 2) as ReturnType<typeof input> & {
      cart: { attribute?: { value?: string | null } | null };
    };
    variantB.cart.attribute = { value: "offer123:B" };
    const resultB = cartLinesDiscountsGenerateRun(variantB as never);
    expect(resultB.operations[0]?.productDiscountsAdd?.candidates[0]?.value).toEqual({
      percentage: { value: 25 },
    });

    const otherOffer = input(config, 2) as ReturnType<typeof input> & {
      cart: { attribute?: { value?: string | null } | null };
    };
    otherOffer.cart.attribute = { value: "differentOffer:B" };
    const resultOther = cartLinesDiscountsGenerateRun(otherOffer as never);
    expect(resultOther.operations[0]?.productDiscountsAdd?.candidates[0]?.value).toEqual({
      percentage: { value: 10 },
    });
  });

  it("applies mix & match when the cart hits min items", () => {
    const result = cartLinesDiscountsGenerateRun(
      input({
        type: "mix_match",
        minItems: 3,
        discountType: "percentage",
        discountValue: 15,
        productIds: ["gid://shopify/Product/1"],
      }),
    );

    expect(result.operations[0]?.productDiscountsAdd?.candidates[0]).toMatchObject({
      message: "Mix & match 15% off",
      value: { percentage: { value: 15 } },
    });
    expect(
      result.operations[0]?.productDiscountsAdd?.selectionStrategy,
    ).toBe(ProductDiscountSelectionStrategy.First);
  });

  it("limits mix & match to products in the selected collections", () => {
    const payload = input(
      {
        type: "mix_match",
        minItems: 2,
        discountType: "percentage",
        discountValue: 15,
        productIds: [],
        collectionIds: ["gid://shopify/Collection/55"],
      },
      1,
    );
    payload.cart.lines[0].merchandise.product.inAnyCollection = true;
    payload.cart.lines[1].merchandise.product.inAnyCollection = true;

    const result = cartLinesDiscountsGenerateRun(payload as never);
    expect(result.operations[0]?.productDiscountsAdd?.candidates[0]).toMatchObject({
      message: "Mix & match 15% off",
      targets: [
        { cartLine: { id: "gid://shopify/CartLine/0" } },
        { cartLine: { id: "gid://shopify/CartLine/1" } },
      ],
    });
  });

  it("skips mix & match when cart lines are outside the selected collections", () => {
    const result = cartLinesDiscountsGenerateRun(
      input({
        type: "mix_match",
        minItems: 2,
        discountType: "percentage",
        discountValue: 15,
        productIds: [],
        collectionIds: ["gid://shopify/Collection/55"],
      }) as never,
    );
    expect(result.operations).toEqual([]);
  });

  it("makes an in-cart gift free after the spend threshold", () => {
    const result = cartLinesDiscountsGenerateRun(
      input(
        {
          type: "free_gift",
          minSubtotal: 20,
          giftProductIds: ["gid://shopify/Product/2"],
          giftQuantity: 1,
          productIds: ["gid://shopify/Product/1"],
        },
        3,
      ),
    );

    const candidate =
      result.operations[0]?.productDiscountsAdd?.candidates[0];
    expect(candidate?.message).toBe("Free gift");
    expect(candidate?.targets).toEqual([
      { cartLine: { id: "gid://shopify/CartLine/1", quantity: 1 } },
    ]);
    expect(candidate?.value).toMatchObject({
      fixedAmount: { amount: "5.00", appliesToEachItem: true },
    });
  });

  it("unlocks each progressive gift milestone the cart reaches", () => {
    const payload = input(
      {
        type: "progressive_gifts",
        milestones: [
          {
            threshold: 20,
            giftProductId: "gid://shopify/Product/2",
            giftQuantity: 1,
          },
          {
            threshold: 100,
            giftProductId: "gid://shopify/Product/3",
            giftQuantity: 1,
          },
        ],
        productIds: [],
      },
      3,
    );
    payload.cart.lines.push({
      id: "gid://shopify/CartLine/2",
      quantity: 1,
      cost: { amountPerQuantity: { amount: "4.0" } },
      merchandise: {
        __typename: "ProductVariant" as const,
        id: "gid://shopify/ProductVariant/3",
        product: {
          id: "gid://shopify/Product/3",
          inAnyCollection: false,
        },
      },
    } as never);

    const result = cartLinesDiscountsGenerateRun(payload as never);
    const candidates = result.operations[0]?.productDiscountsAdd?.candidates ?? [];
    expect(candidates).toHaveLength(1);
    expect(candidates[0]?.targets).toEqual([
      { cartLine: { id: "gid://shopify/CartLine/1", quantity: 1 } },
    ]);
    expect(candidates[0]?.message).toBe("Free gift unlocked");
  });

  it("stacks an extra subscription discount on the selected tier", () => {
    const payload = input(
      {
        productIds: ["gid://shopify/Product/1"],
        tiers: [{ minQty: 2, discountValue: 10 }],
        subscriptionDiscount: 5,
      },
      3,
    );
    (payload.cart.lines[0] as unknown as { attribute: { value: string } }).attribute = {
      value: "1",
    };

    const result = cartLinesDiscountsGenerateRun(payload as never);
    const candidates = result.operations[0]?.productDiscountsAdd?.candidates ?? [];
    expect(candidates).toHaveLength(1);
    expect(candidates[0]?.targets).toEqual([
      { cartLine: { id: "gid://shopify/CartLine/0" } },
    ]);
    expect(candidates[0]?.message).toBe("Subscribe & save 15%");
    expect(candidates[0]?.value).toMatchObject({ percentage: { value: 15 } });
  });

  it("localizes checkout messages for the cart language", () => {
    const result = cartLinesDiscountsGenerateRun({
      ...input(
        {
          type: "free_gift",
          minSubtotal: 20,
          giftProductIds: ["gid://shopify/Product/2"],
          giftQuantity: 1,
          productIds: ["gid://shopify/Product/1"],
        },
        3,
      ),
      localization: { language: { isoCode: "ES" } },
    } as never);

    expect(
      result.operations[0]?.productDiscountsAdd?.candidates[0]?.message,
    ).toBe("Regalo");
  });
});

describe("collection quantity breaks", () => {
  it("applies tiers only to products in the selected collections", () => {
    const payload = input(
      {
        productIds: [],
        collectionIds: ["gid://shopify/Collection/55"],
        tiers: [{ minQty: 2, discountValue: 10 }],
      },
      2,
    );
    payload.cart.lines[0].merchandise.product.inAnyCollection = true;
    payload.cart.lines[1].merchandise.product.inAnyCollection = false;

    const result = cartLinesDiscountsGenerateRun(payload as never);
    expect(result.operations[0]?.productDiscountsAdd?.candidates[0]).toMatchObject({
      message: "Buy 2+, save 10%",
      targets: [{ cartLine: { id: "gid://shopify/CartLine/0" } }],
      value: { percentage: { value: 10 } },
    });
  });

  it("mixes different collection products to reach a quantity tier", () => {
    const payload = input(
      {
        productIds: [],
        collectionIds: ["gid://shopify/Collection/55"],
        tiers: [{ minQty: 2, discountValue: 10 }],
      },
      1,
    );
    payload.cart.lines[0].merchandise.product.inAnyCollection = true;
    payload.cart.lines[1].merchandise.product.inAnyCollection = true;

    const result = cartLinesDiscountsGenerateRun(payload as never);
    expect(result.operations[0]?.productDiscountsAdd?.candidates[0]).toMatchObject({
      message: "Buy 2+, save 10%",
      targets: [
        { cartLine: { id: "gid://shopify/CartLine/0" } },
        { cartLine: { id: "gid://shopify/CartLine/1" } },
      ],
      value: { percentage: { value: 10 } },
    });
  });

  it("skips collection offers when no cart lines are in the collection", () => {
    const result = cartLinesDiscountsGenerateRun(
      input({
        productIds: [],
        collectionIds: ["gid://shopify/Collection/55"],
        tiers: [{ minQty: 2, discountValue: 10 }],
      }) as never,
    );
    expect(result.operations).toEqual([]);
  });
});
