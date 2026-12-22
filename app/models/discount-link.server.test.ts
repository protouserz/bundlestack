import { beforeEach, describe, expect, it, vi } from "vitest";

const listOffers = vi.fn();
const listPromotions = vi.fn();

vi.mock("./bundle.server", () => ({
  listOffers: (...args: unknown[]) => listOffers(...args),
}));

vi.mock("./promotion.server", () => ({
  listPromotions: (...args: unknown[]) => listPromotions(...args),
}));

import { resolveDiscountEditPath } from "./discount-link.server";

describe("resolveDiscountEditPath", () => {
  beforeEach(() => {
    listOffers.mockReset();
    listPromotions.mockReset();
    listOffers.mockResolvedValue([]);
    listPromotions.mockResolvedValue([]);
  });

  it("opens the matching quantity-break offer", async () => {
    listOffers.mockResolvedValue([
      {
        id: "offer123",
        discountIds: ["gid://shopify/DiscountNode/555"],
      },
    ]);

    await expect(resolveDiscountEditPath("shop.myshopify.com", "555")).resolves.toBe(
      "/app/offers/offer123",
    );
  });

  it("matches a stored automatic discount GID", async () => {
    listOffers.mockResolvedValue([
      {
        id: "offer123",
        discountIds: ["gid://shopify/DiscountAutomaticNode/555"],
      },
    ]);

    await expect(
      resolveDiscountEditPath(
        "shop.myshopify.com",
        "gid://shopify/DiscountNode/555",
      ),
    ).resolves.toBe("/app/offers/offer123");
  });

  it("opens the matching promotion editor", async () => {
    listPromotions.mockResolvedValue([
      {
        id: "promo9",
        promotionType: "mix_match",
        discountIds: ["gid://shopify/DiscountNode/777"],
      },
    ]);

    await expect(resolveDiscountEditPath("shop.myshopify.com", "777")).resolves.toBe(
      "/app/promotions/mix-match/promo9",
    );
  });

  it("falls back to the offers list when no record owns the discount", async () => {
    await expect(resolveDiscountEditPath("shop.myshopify.com", "999")).resolves.toBe(
      "/app/offers",
    );
  });
});
