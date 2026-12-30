import prisma from "../db.server";
import {
  createOffer,
  DEFAULT_OFFER_TITLE,
  DEFAULT_QUANTITY_TIERS,
  updateOfferDiscountIds,
} from "./bundle.server";
import { applyOfferDiscountSync } from "./discount.server";

export async function seedDefaultOfferIfNeeded(shop, admin) {
  const existing = await prisma.bundleOffer.findFirst({
    where: { shop },
    select: { id: true },
  });

  if (existing) {
    return { created: false };
  }

  try {
    const offer = await createOffer(shop, {
      title: DEFAULT_OFFER_TITLE,
      status: "active",
      productIds: [],
      tiers: DEFAULT_QUANTITY_TIERS,
    });
    const discountIds = await applyOfferDiscountSync(admin, offer, []);

    await updateOfferDiscountIds(shop, offer.id, discountIds);

    return { created: true, offer };
  } catch (error) {
    console.error(`Failed to seed default offer for ${shop}:`, error);

    return { created: false, error };
  }
}
