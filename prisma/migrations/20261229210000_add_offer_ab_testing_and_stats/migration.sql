-- AlterTable
ALTER TABLE "BundleOffer"
ADD COLUMN "experimentEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "experimentSplit" INTEGER NOT NULL DEFAULT 50,
ADD COLUMN "variantBLabel" TEXT NOT NULL DEFAULT 'Variant B',
ADD COLUMN "variantBTiers" TEXT NOT NULL DEFAULT '[]';

-- CreateTable
CREATE TABLE "OfferStat" (
    "id" TEXT NOT NULL,
    "shop" TEXT NOT NULL,
    "offerId" TEXT NOT NULL,
    "variant" TEXT NOT NULL DEFAULT 'A',
    "date" TEXT NOT NULL,
    "views" INTEGER NOT NULL DEFAULT 0,
    "clicks" INTEGER NOT NULL DEFAULT 0,
    "addToCarts" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OfferStat_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "OfferStat_offerId_variant_date_key" ON "OfferStat"("offerId", "variant", "date");
CREATE INDEX "OfferStat_shop_offerId_date_idx" ON "OfferStat"("shop", "offerId", "date");
CREATE INDEX "OfferStat_shop_date_idx" ON "OfferStat"("shop", "date");

-- AddForeignKey
ALTER TABLE "OfferStat" ADD CONSTRAINT "OfferStat_offerId_fkey" FOREIGN KEY ("offerId") REFERENCES "BundleOffer"("id") ON DELETE CASCADE ON UPDATE CASCADE;
