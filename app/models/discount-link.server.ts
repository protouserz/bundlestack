import { discountNodeIdsMatch, discountNodeNumericId } from "../utils/graphql.server";
import { listOffers } from "./bundle.server";
import { listPromotions } from "./promotion.server";
import { promotionEditPath } from "./promotion-routes";

function discountIdMatches(storedIds: string[], candidate: string): boolean {
  const decoded = decodeURIComponent(candidate).trim();
  if (!decoded) return false;

  return storedIds.some((stored) => {
    if (stored === decoded) return true;
    if (discountNodeIdsMatch(stored, decoded)) return true;
    const storedNumeric = discountNodeNumericId(stored);
    return storedNumeric !== null && storedNumeric === decoded;
  });
}

/** Map a Shopify discount ID from the Discounts admin onto the matching BundleStack editor. */
export async function resolveDiscountEditPath(
  shop: string,
  discountId: string,
): Promise<string> {
  const offers = await listOffers(shop);
  const offer = offers.find((row) =>
    discountIdMatches(row.discountIds ?? [], discountId),
  );
  if (offer) return `/app/offers/${offer.id}`;

  const promotions = await listPromotions(shop);
  const promotion = promotions.find((row) =>
    discountIdMatches(row.discountIds, discountId),
  );
  if (promotion) {
    return promotionEditPath(promotion.promotionType, promotion.id);
  }

  return "/app/offers";
}
