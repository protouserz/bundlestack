# App Store listing — overwrite live copy

The public listing at https://apps.shopify.com/bundlestack now uses the copy below. Keep these fields in **Partners → Apps → BundleStack: Quantity Breaks → Distribution → App Store listing** if a later edit truncates them.

Canonical English copy lives in [`docs/app-store-listing.md`](../app-store-listing.md). Other languages: [`docs/app-store-listing-i18n.md`](../app-store-listing-i18n.md).

## Current English fields

| Field | Live copy |
|-------|-----------|
| App name | **BundleStack: Quantity Breaks** (must match `shopify.app.toml`) |
| Tagline | **Quantity breaks, volume discounts & bundles that boost AOV** |
| App introduction (max 100) | See 100-character intro below |
| App details (max 500) | See 500-character details below |
| Search keywords | `quantity breaks, volume discount, bundle discounts, tiered pricing, buy more save more, bulk discounts, product bundles, bundle builder, bogo, free gifts` |

App name changes must be made in both **Partners → Basic app information** and `name` in `shopify.app.toml`, then deployed — Shopify fails a name-mismatch check if they diverge.

---

## Limits (easy to miss)

| Field | Max |
|-------|-----|
| App name | **30** characters |
| App introduction | **100** characters |
| App details | **500** characters |
| Tagline | Not on this page — **Basic app information** (or App discovery) |

Do not paste the long docs draft into App details. It will hit 500/500 and cut off mid-word.

**App introduction (100 chars):**
```
Quantity breaks, volume discounts & bundle deals. Buy 2 save 10%, Buy 3 save 15%, BOGO & free gifts.
```

**App details (under 500 chars):**
```
Quantity breaks and volume discounts that grow order value. Shoppers see Buy 2 save 10% or Buy 3 save 15% on the product page, then the discount applies at checkout.

Create an offer for products or collections. From Buy 2, shoppers can mix items from those collections. BOGO, free gifts, mix and match, bundle builders, product bundles, tiered pricing, buy more save more, bulk discounts, upsells, and discount codes are included. Discounts sync automatically. Unlimited offers. Free to install.
```

---

## Screenshots — no ratings or testimonials

**Problem:** Screenshots must not show star ratings, review scores, or testimonial-style content.

**Fix:** Re-upload screenshots from:

`docs/app-store/screenshots/listing-dashboard-1600x900.png`
`docs/app-store/screenshots/listing-offers-1600x900.png`
`docs/app-store/screenshots/listing-storefront-1600x900.png`
`docs/app-store/screenshots/listing-cart-1600x900.png`

**Better:** Capture real screenshots from `bundlestack-dev` admin (Cmd+Shift+4) with NO review/rating UI visible.

**Do not include:** star icons, "4.9", customer quotes, testimonial banners.

---

## After fixes

1. **Save** listing
2. Hard-refresh https://apps.shopify.com/bundlestack and confirm the new app name, tagline, and copy are live and not truncated
3. Search the App Store for **quantity breaks** after 24–48 hours (index lag is normal)
