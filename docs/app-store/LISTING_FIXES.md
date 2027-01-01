# App Store listing — overwrite live copy

The public listing at https://apps.shopify.com/bundlestack now uses the copy below. Keep these fields in **Partners → Apps → BundleStack: Quantity Breaks → Distribution → App Store listing** if a later edit truncates them.

Canonical English copy lives in [`docs/app-store-listing.md`](../app-store-listing.md). Other languages: [`docs/app-store-listing-i18n.md`](../app-store-listing-i18n.md).

## Current English fields

| Field | Live copy |
|-------|-----------|
| App name | **BundleStack: Quantity Breaks** (must match `shopify.app.toml`) |
| Subtitle / app card subtitle (max 62) | **Quantity breaks, bundles & upsells managed with AI (MCP)** |
| App introduction (max 100) | See 100-character intro below |
| App details (max 500) | See 500-character details below |
| Search terms (max 5) | `quantity breaks`, `product bundles`, `volume discount`, `bundle discounts`, `buy more save more` |
| Title tag (max 60) | `BundleStack: Quantity Breaks, Bundles, Upsells & AI` |
| Meta description (max 160) | `Quantity breaks, bundles, BOGO, cart drawer & checkout upsells. AI recommendations, free shipping & funnel analytics. Free plan; Pro $2/month.` |
| Integrations | `ChatGPT`, `Claude`, `Cursor` |
| GA4 Measurement ID | `G-NK5FG25CEE` (API secret entered separately in Partners) |
| Primary category | Marketing and conversion › Upsell and bundles › Upsell and cross-sell |
| Product bundles tag | Appeal submitted 31 Dec 2026 (max 2 tags per app; review up to 7 days) |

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
Quantity breaks, bundles, cart drawer & checkout upsells. AI assistants (MCP) manage offers.
```

**App details (under 500 chars):**
```
Quantity breaks and volume discounts that grow order value. Shoppers see Buy 2 save 10% or Buy 3 save 15% with ribbon badges and Subscribe & Save.

Create BOGO, free gifts, progressive gifts, mix & match, bundle builders, upsells, and coupons. Pro adds a cart drawer, announcement bar, pop-ups, custom CSS/HTML, checkout and thank-you upsells, AI recommendations, add-ons, free shipping, and funnel analytics. Connect AI assistants over MCP. Discounts sync automatically. Free to install.
```

**Features (5 x 80 chars):**
```
Quantity breaks, volume discounts, BOGO, free gifts & tiered pricing
Mix & match, bundle builders, and frequently bought together upsells
Cart drawer, announcement bar, pop-ups, custom CSS, HTML & rules
Checkout & thank-you upsells, AI recommendations, add-ons, free shipping
Funnel analytics, optimization suggestions, reports & AI assistant (MCP)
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
