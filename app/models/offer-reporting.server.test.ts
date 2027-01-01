import { beforeEach, describe, expect, it, vi } from "vitest";

const prismaMock = vi.hoisted(() => ({
  bundleOffer: {
    findFirst: vi.fn(),
  },
  offerStat: {
    upsert: vi.fn(),
    groupBy: vi.fn(),
  },
  promotion: {
    findFirst: vi.fn(),
  },
  promotionStat: {
    upsert: vi.fn(),
  },
}));

vi.mock("../db.server", () => ({ default: prismaMock }));

import {
  decideExperimentWinner,
  getOfferReport,
  normalizeOfferEvent,
  normalizePromotionEvent,
  recordOfferEvent,
  recordPromotionEvent,
} from "./offer-reporting.server";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("normalizeOfferEvent", () => {
  it("accepts known storefront events only", () => {
    expect(normalizeOfferEvent("view")).toBe("view");
    expect(normalizeOfferEvent("click")).toBe("click");
    expect(normalizeOfferEvent("add_to_cart")).toBe("add_to_cart");
    expect(normalizeOfferEvent("purchase")).toBeNull();
    expect(normalizeOfferEvent(undefined)).toBeNull();
  });
});

describe("decideExperimentWinner", () => {
  const variant = (
    name: "A" | "B",
    views: number,
    clicks: number,
    addToCarts: number,
  ) => ({ variant: name, views, clicks, addToCarts });

  it("waits for at least 20 views per variant", () => {
    expect(
      decideExperimentWinner([
        variant("A", 19, 10, 5),
        variant("B", 25, 2, 0),
      ]),
    ).toEqual({ winner: null, metric: null });
  });

  it("picks the higher add-to-cart rate once both variants have traffic", () => {
    expect(
      decideExperimentWinner([
        variant("A", 100, 20, 5),
        variant("B", 100, 25, 12),
      ]),
    ).toEqual({ winner: "B", metric: "addToCarts" });
  });

  it("falls back to click rate when there are no add-to-carts yet", () => {
    expect(
      decideExperimentWinner([
        variant("A", 100, 10, 0),
        variant("B", 100, 18, 0),
      ]),
    ).toEqual({ winner: "B", metric: "clicks" });
  });

  it("reports no winner when the lift is small", () => {
    expect(
      decideExperimentWinner([
        variant("A", 100, 20, 10),
        variant("B", 100, 20, 10),
      ]),
    ).toEqual({ winner: null, metric: "addToCarts" });
  });
});

describe("normalizePromotionEvent", () => {
  it("accepts funnel promotion events only", () => {
    expect(normalizePromotionEvent("impression")).toBe("impression");
    expect(normalizePromotionEvent("redemption")).toBe("redemption");
    expect(normalizePromotionEvent("purchase")).toBeNull();
    expect(normalizePromotionEvent(undefined)).toBeNull();
  });
});

describe("recordOfferEvent", () => {
  it("upserts a daily stat for the assigned variant with only the event incremented", async () => {
    prismaMock.bundleOffer.findFirst.mockResolvedValue({
      id: "offer1",
      status: "active",
      experimentEnabled: true,
    });
    prismaMock.offerStat.upsert.mockResolvedValue({});

    await expect(
      recordOfferEvent("shop.myshopify.com", {
        offerId: "offer1",
        event: "click",
        variant: "b",
      }),
    ).resolves.toBe(true);

    expect(prismaMock.offerStat.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          offerId_variant_date: {
            offerId: "offer1",
            variant: "B",
            date: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
          },
        },
        create: expect.objectContaining({
          shop: "shop.myshopify.com",
          offerId: "offer1",
          variant: "B",
          views: 0,
          clicks: 1,
          addToCarts: 0,
        }),
        update: { clicks: { increment: 1 } },
      }),
    );
  });

  it("forces variant A when the experiment is disabled", async () => {
    prismaMock.bundleOffer.findFirst.mockResolvedValue({
      id: "offer1",
      status: "active",
      experimentEnabled: false,
    });
    prismaMock.offerStat.upsert.mockResolvedValue({});

    await recordOfferEvent("shop.myshopify.com", {
      offerId: "offer1",
      event: "view",
      variant: "B",
    });

    expect(prismaMock.offerStat.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          offerId_variant_date: expect.objectContaining({ variant: "A" }),
        },
        update: { views: { increment: 1 } },
      }),
    );
  });

  it("ignores offers that are not active or belong to another shop", async () => {
    prismaMock.bundleOffer.findFirst.mockResolvedValue(null);
    await expect(
      recordOfferEvent("shop.myshopify.com", {
        offerId: "missing",
        event: "view",
      }),
    ).resolves.toBe(false);
    expect(prismaMock.offerStat.upsert).not.toHaveBeenCalled();
  });
});

describe("recordPromotionEvent", () => {
  it("scopes stored rows by shop so storefront widgets do not collide", async () => {
    prismaMock.promotionStat.upsert.mockResolvedValue({});

    await expect(
      recordPromotionEvent("shop-a.myshopify.com", {
        promotionId: "widget:announcement_bar",
        promotionType: "announcement_bar",
        event: "impression",
      }),
    ).resolves.toBe(true);

    expect(prismaMock.promotionStat.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          shop_promotionId_date: {
            shop: "shop-a.myshopify.com",
            promotionId: "widget:announcement_bar",
            date: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
          },
        },
      }),
    );
  });

  it("rejects unknown widget ids, event types, and promotions from other shops", async () => {
    prismaMock.promotionStat.upsert.mockResolvedValue({});
    prismaMock.promotion.findFirst.mockResolvedValue(null);

    await expect(
      recordPromotionEvent("shop-a.myshopify.com", {
        promotionId: "widget:not_a_widget",
        promotionType: "announcement_bar",
        event: "impression",
      }),
    ).resolves.toBe(false);

    await expect(
      recordPromotionEvent("shop-a.myshopify.com", {
        promotionId: "widget:announcement_bar",
        promotionType: "bogo",
        event: "impression",
      }),
    ).resolves.toBe(false);

    await expect(
      recordPromotionEvent("shop-a.myshopify.com", {
        promotionId: "promo1",
        promotionType: "injected_type",
        event: "impression",
      }),
    ).resolves.toBe(false);

    await expect(
      recordPromotionEvent("shop-a.myshopify.com", {
        promotionId: "promo1",
        promotionType: "bogo",
        event: "click",
      }),
    ).resolves.toBe(false);
    expect(prismaMock.promotion.findFirst).toHaveBeenCalledWith({
      where: { id: "promo1", shop: "shop-a.myshopify.com" },
      select: { id: true },
    });
    expect(prismaMock.promotionStat.upsert).not.toHaveBeenCalled();
  });

  it("records events for promotions owned by the shop", async () => {
    prismaMock.promotion.findFirst.mockResolvedValue({ id: "promo1" });
    prismaMock.promotionStat.upsert.mockResolvedValue({});

    await expect(
      recordPromotionEvent("shop-a.myshopify.com", {
        promotionId: "promo1",
        promotionType: "bogo",
        event: "click",
      }),
    ).resolves.toBe(true);
    expect(prismaMock.promotionStat.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        create: expect.objectContaining({ clicks: 1 }),
        update: { clicks: { increment: 1 } },
      }),
    );
  });
});

describe("getOfferReport", () => {
  it("limits both variant totals and daily series to the last 30 days", async () => {
    const now = new Date("2026-12-29T12:00:00.000Z");
    prismaMock.bundleOffer.findFirst.mockResolvedValue({
      id: "offer1",
      discountUses: 7,
      experimentEnabled: true,
      experimentSplit: 40,
      variantBLabel: "3 for 20%",
    });
    prismaMock.offerStat.groupBy
      .mockResolvedValueOnce([
        { variant: "A", _sum: { views: 100, clicks: 20, addToCarts: 10 } },
        { variant: "B", _sum: { views: 100, clicks: 30, addToCarts: 25 } },
      ])
      .mockResolvedValueOnce([
        { date: "2026-12-29", _sum: { views: 50, clicks: 10, addToCarts: 5 } },
      ]);

    const report = await getOfferReport("shop.myshopify.com", "offer1", now);

    expect(prismaMock.offerStat.groupBy).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        by: ["variant"],
        where: {
          shop: "shop.myshopify.com",
          offerId: "offer1",
          date: { gte: "2026-11-30" },
        },
      }),
    );
    expect(prismaMock.offerStat.groupBy).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        by: ["date"],
        where: {
          shop: "shop.myshopify.com",
          offerId: "offer1",
          date: { gte: "2026-11-30" },
        },
      }),
    );
    expect(report?.days).toHaveLength(30);
    expect(report?.days.at(-1)?.date).toBe("2026-12-29");
    expect(report?.views).toBe(200);
    expect(report?.redemptions).toBe(7);
    expect(report?.winner).toBe("B");
    expect(report?.winnerMetric).toBe("addToCarts");
  });
});
