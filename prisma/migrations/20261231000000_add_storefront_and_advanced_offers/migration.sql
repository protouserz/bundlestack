-- BundleStack: Pro storefront customization, checkout upsells, and advanced analytics.
ALTER TABLE "ShopSettings" ADD COLUMN "storefrontConfig" TEXT NOT NULL DEFAULT '{}';

ALTER TABLE "OfferStat" ADD COLUMN "checkouts" INTEGER NOT NULL DEFAULT 0;

CREATE TABLE "PromotionStat" (
    "id" TEXT NOT NULL,
    "shop" TEXT NOT NULL,
    "promotionId" TEXT NOT NULL,
    "promotionType" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "impressions" INTEGER NOT NULL DEFAULT 0,
    "clicks" INTEGER NOT NULL DEFAULT 0,
    "addToCarts" INTEGER NOT NULL DEFAULT 0,
    "checkouts" INTEGER NOT NULL DEFAULT 0,
    "redemptions" INTEGER NOT NULL DEFAULT 0,
    "revenue" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PromotionStat_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "PromotionStat_promotionId_date_key" ON "PromotionStat"("promotionId", "date");
CREATE INDEX "PromotionStat_shop_date_idx" ON "PromotionStat"("shop", "date");
CREATE INDEX "PromotionStat_shop_promotionType_date_idx" ON "PromotionStat"("shop", "promotionType", "date");
