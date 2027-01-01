-- Normalize legacy paid plan values to the Pro and Scale tiers.
-- The pre-2027 "starter" tier was the Pro plan; the app also normalizes
-- this defensively on read so the migration is safe to re-run.
UPDATE "ShopSettings"
SET "billingPlan" = 'pro'
WHERE "billingPlan" = 'starter';

UPDATE "ShopSettings"
SET "pendingBillingPlan" = 'pro'
WHERE "pendingBillingPlan" = 'starter';
