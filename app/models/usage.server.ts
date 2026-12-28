import type { AdminApiContext } from "@shopify/shopify-app-react-router/server";
import prisma from "../db.server";
import { fetchDiscountNodesByIds } from "../utils/graphql.server";
import { listOffersRaw } from "./bundle.server";
import { listCoupons } from "./coupon.server";
import { parseDiscountIds } from "./discount.server";
import { listPromotions } from "./promotion.server";

function usesForDiscountIds(
  discountIds: string[],
  discountNodes: Awaited<ReturnType<typeof fetchDiscountNodesByIds>>,
): number {
  return discountIds.reduce((sum, discountId) => {
    const node = discountNodes.get(discountId);
    return sum + (node?.discount?.asyncUsageCount ?? 0);
  }, 0);
}

/**
 * Refresh Shopify discount usage counts for offers, promotions, and coupons.
 * Returns the total number of discounted checkouts across all app discounts.
 */
export async function syncDiscountUsesForShop(
  admin: AdminApiContext,
  shop: string,
): Promise<number> {
  const [offers, promotions, coupons] = await Promise.all([
    listOffersRaw(shop),
    listPromotions(shop),
    listCoupons(shop),
  ]);

  const couponDiscountIds = coupons
    .map((coupon) => coupon.discountId)
    .filter((id): id is string => Boolean(id));
  const allDiscountIds = [
    ...offers.flatMap((offer) => parseDiscountIds(offer.discountIds)),
    ...promotions.flatMap((promotion) => promotion.discountIds),
    ...couponDiscountIds,
  ];
  const discountNodes = await fetchDiscountNodesByIds(admin, allDiscountIds);

  let totalUses = 0;

  try {
    let offerUsesTotal = 0;
    for (const offer of offers) {
      const offerUses = usesForDiscountIds(
        parseDiscountIds(offer.discountIds),
        discountNodes,
      );

      await prisma.bundleOffer.update({
        where: { id: offer.id },
        data: { discountUses: offerUses },
      });

      offerUsesTotal += offerUses;
    }

    for (const promotion of promotions) {
      const promotionUses = usesForDiscountIds(
        promotion.discountIds,
        discountNodes,
      );

      await prisma.promotion.update({
        where: { id: promotion.id },
        data: { discountUses: promotionUses },
      });

      totalUses += promotionUses;
    }

    const couponUses = usesForDiscountIds(couponDiscountIds, discountNodes);
    totalUses += offerUsesTotal + couponUses;

    await prisma.shopSettings.upsert({
      where: { shop },
      create: { shop, totalRevenue: offerUsesTotal },
      update: { totalRevenue: offerUsesTotal },
    });
  } catch (error) {
    console.error("Failed to sync discount uses:", error);
    totalUses =
      offers.reduce((sum, offer) => sum + (offer.discountUses ?? 0), 0) +
      promotions.reduce(
        (sum, promotion) => sum + (promotion.discountUses ?? 0),
        0,
      );
  }

  return totalUses;
}
