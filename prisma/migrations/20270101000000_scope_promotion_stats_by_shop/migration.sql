-- Scope promotion analytics rows by shop. Storefront widget events use shared
-- pseudo IDs (e.g. "widget:announcement_bar"), so the previous unique key on
-- (promotionId, date) caused events from different shops to overwrite each other.
DROP INDEX IF EXISTS "PromotionStat_promotionId_date_key";

CREATE UNIQUE INDEX "PromotionStat_shop_promotionId_date_key" ON "PromotionStat"("shop", "promotionId", "date");
