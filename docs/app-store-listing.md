# App Store listing copy

Paste these into **Partners → Apps → BundleStack → Distribution → App Store listing**. Save after each field. Listing edits usually go live without a full re-review.

Keep the **app name** as `BundleStack: Quantity Breaks` so it matches `shopify.app.toml` (name-mismatch check). Put the remaining keywords in the tagline and intro.

**Production URLs:**

- App Store listing: https://apps.shopify.com/bundlestack
- App URL: https://bundlestack.jitechnologysolutions.com
- Privacy: https://bundlestack.jitechnologysolutions.com/privacy
- Support: https://bundlestack.jitechnologysolutions.com/support

## Other languages

The listing is published in **37 languages** — the same locales the app's admin and storefront ship (`app/i18n/*.ts`): English, Arabic, Bulgarian, Chinese (Simplified), Chinese (Traditional), Croatian, Czech, Danish, Dutch, Finnish, French, German, Greek, Hebrew, Hindi, Hungarian, Indonesian, Italian, Japanese, Korean, Lithuanian, Malay, Norwegian (Bokmål), Polish, Portuguese (Brazil), Portuguese (Portugal), Romanian, Russian, Slovak, Slovenian, Spanish, Swedish, Thai, Turkish, Urdu, and Vietnamese.

Shopify auto-translates the English primary listing into those languages. Curated copy that overrides the top 12 languages (so pricing stays Free + Pro + Scale and AI/MCP wording stays consistent) lives in [`app-store-listing-i18n.md`](./app-store-listing-i18n.md) and [`app-store-listing-i18n.json`](./app-store-listing-i18n.json). Keep the **app name** `BundleStack: Quantity Breaks` in every language.

The listing editor only exposes the English primary listing, so the English copy below is the source of truth. Saving it refreshes Shopify's translations.

## App name (max 30 characters)

BundleStack: Quantity Breaks

## Tagline / App card subtitle (max 62 characters in the listing editor)

Quantity breaks, bundles & upsells managed with AI (MCP)

(Basic app information tagline: `Quantity breaks, volume discounts & bundles that boost AOV` — keep in sync if edited there.)

## App introduction (max 100 characters)

Quantity breaks, bundles, upsells & cart drawer. Pro $4.99/mo; 14-day free trial.

## App details (max 500 characters) — paragraphs only, NO bullet lists

Quantity breaks, BOGO, free gifts, mix & match, bundles, upsells & coupons grow AOV. Show Buy 2 save 10% or Buy 3 save 15% with badges & Subscribe & Save.

Pro adds cart drawer, announcement bar, pop-ups, custom CSS/HTML, checkout & thank-you upsells, AI recommendations, add-ons, free shipping, funnel analytics, and AI assistants (MCP). Scale adds higher limits, 365-day analytics, and priority support. Free; Pro $4.99/mo ($49/yr), Scale $14.99/mo ($149/yr), 14-day trial. Auto discount sync.

## App category & categories

- **Primary category:** Marketing and conversion › Upsell and bundles › Upsell and cross-sell
- **Product bundles slot:** Shopify allows up to 2 category tags per app. A **Taxonomy Appeal** was submitted (31 Dec 2026) to add **Product bundles** as the second tag alongside Upsell and cross-sell (submitting an appeal pauses any Category Ads; review takes up to 7 days).
- **App category details (selected):**
  - Offers and recommendations: AI recommendations, Bundles, Free gifts, Free shipping, Frequently bought together, Gift wrap, Priority processing, Product add-ons, Product recommendations, Quantity breaks, Shipping protection, Subscription upgrade, Tiered discounts, Volume discounts, Warranties
  - Customization: Announcement bar, Cart drawer, Cart upsell, Checkout upsell, Custom CSS, Custom HTML, Custom rules, Multi-currency, Multi-language, One-click add-ons, Pop-ups, Product page upsell, Progress bar, Sticky cart, Thank you page upsell
  - Analytics: A/B testing, Click-through rates, Conversion rates, Funnel performance, Optimization suggestions, Recommendation performance
- **Integrations:** ChatGPT, Claude, Cursor

## App discovery content

- **App card subtitle (max 62):** Quantity breaks, bundles & upsells managed with AI (MCP)
- **Title tag (max 60):** BundleStack: Quantity Breaks, Bundles, Upsells & AI
- **Meta description (max 160):** Quantity breaks, bundles, BOGO, cart drawer & checkout upsells. AI recommendations, free shipping & funnel analytics. Free; Pro $4.99/mo, Scale $14.99/mo.

## Search terms (max 5 terms, 20 characters each on the listing form)

quantity breaks, product bundles, volume discount, bundle discounts, buy more save more

(Broader keyword bank for web/SEO copy: bulk discounts, bundle builder, bogo, free gifts, progressive gifts, subscribe and save, tiered pricing.)

## Tracking (Google Analytics 4)

Configured under **Distribution → App Store listing → Tracking information → Google analytics code**:

- **Measurement ID:** `G-NK5FG25CEE`
- **API Secret:** stored in Partners (Measurement Protocol secret named `BundleStack App Store listing`, created in the GA4 stream settings; do not commit the secret)
- **GA4 account/property/stream:** Account `J & I Technology Solutions` → Property `BundleStack` → Web stream `BundleStack App Store` (`https://bundlestack.jitechnologysolutions.com`, stream ID 16666189549).

The Measurement ID tracks App Store listing page views. Adding the Measurement Protocol API secret enables Shopify to send app-install conversion events too. Replace the secret in Partners if it is ever rotated.

## Support

- Support URL: https://bundlestack.jitechnologysolutions.com/support
- Support email: info@jitechnologysolutions.com (must not contain "Shopify")
- GitHub issues: https://github.com/protouserz/bundlestack/issues

## Pricing plans (App Store form)

Edit in **Partners → Apps → BundleStack → Distribution → App Store listing → Pricing**.
Each plan has a short description plus a **Features** list (one feature per line). Those lines are what fill the empty middle of the store cards.

### Free — $0 / month

**Short description:** Full product included

**Features (max 8, 40 characters each):**
```
Quantity breaks, volume discounts & BOGO
Mix and match with piece picker
Bundle builders & cart upsells
Ribbon badges, Subscribe & Save
Progressive free gifts & milestones
Custom layouts, colors & photo tags
Offer reporting & A/B testing
Checkout coupons, sync & store health
```

### Pro — $4.99 / month or $49 / year (14-day free trial)

**Short description:** Storefront customization, checkout upsells, analytics, email support, and AI assistants (MCP)

**Features (max 8, 40 characters each):**
```
Everything in Free
Cart drawer, announcement bar & pop-ups
Custom CSS, HTML & custom rules
Checkout & thank-you page upsells
AI recs, add-ons & free shipping
Funnel & recommendation analytics
Connect AI assistants (MCP)
Email customer support
```

### Scale — $14.99 / month or $149 / year (14-day free trial)

**Short description:** High-volume limits, 365-day analytics, and priority support for growing Shopify stores

**Features (max 8, 40 characters each):**
```
Everything in Pro
500k views & 25k MCP calls/month
365-day analytics history
Priority email support (24h)
Multi-store & high-volume ready
```

## Feature list (max 5, 80 characters each)

```
Quantity breaks, volume discounts, BOGO, free gifts & tiered pricing
Mix & match, bundle builders, and frequently bought together upsells
Cart drawer, announcement bar, pop-ups, custom CSS, HTML & rules
Checkout & thank-you upsells, AI recommendations, add-ons, free shipping
Funnel analytics, optimization suggestions, reports & AI assistant (MCP)
```

## Screenshot captions

Listing media (1600×900 PNG, Shopify App Store order) in `docs/app-store/screenshots/listing-v3/`:

- Feature media — `00-feature-media-1600x900.png`  
  Caption: `Any layout. Any palette. Row, wrap and custom brand colors.`
- Screenshot 1 — `01-quantity-breaks-1600x900.png`  
  Caption: `Quantity breaks & volume discounts on every product page`
- Screenshot 2 — `02-mix-and-match-1600x900.png`  
  Caption: `Mix & match bundles shoppers build piece by piece`
- Screenshot 3 — `03-all-offers-1600x900.png`  
  Caption: `Quantity breaks, BOGO, free gifts, mix & match & more`
- Screenshot 4 — `04-badges-subscribe-gifts-1600x900.png`  
  Caption: `Ribbon badges, Subscribe & Save, and progressive free gifts`
- Screenshot 5 — `05-cart-upsells-1600x900.png`  
  Caption: `Turn every cart into a bigger order with cart upsells`
- Screenshot 6 — `06-free-to-start-1600x900.png`  
  Caption: `Start free. Pro $4.99/mo or $49/yr; Scale $14.99/mo. Clean uninstall.`
- Additional library asset — `04-offer-builder-1600x900.png`  
  Caption: `Launch a no-code offer in minutes with tiered discounts`  
  Use on the website or social when highlighting the no-code offer builder.

The Shopify Partner submission form allows up to 6 desktop screenshots, so the
live listing uses Screenshots 1–6 above; the offer builder remains in the library.

Uploaded alt text:

- Feature media: `Row layout, wrap layout and custom brand colors for BundleStack`
- Screenshot 1: `Product page quantity breaks: Buy 2 save 10%, Buy 3 15%`
- Screenshot 2: `Mix and match bundle picker with live savings and total`
- Screenshot 3: `Promotions dashboard with all BundleStack offer types`
- Screenshot 4: `Ribbon badges, Subscribe & Save and progressive gifts widget`
- Screenshot 5: `Cart drawer upsell with frequently bought together offer`
- Screenshot 6: `Free, Pro $4.99/mo and Scale $14.99/mo pricing with clean uninstall`
- Additional library asset: `No-code offer builder with catalog targeting and tiers`

Fresh full-width demo-store captures for the three new styling sections live in `docs/demo-store-showcase/` (`section-08-row-layout.png`, `section-09-wrap-layout.png`, `section-10-custom-colors.png`, 3840px wide).

Note: Shopify media rules forbid star ratings, review counts, or testimonial quotes, so the graphics use product UI, benefit headlines, and feature pills only. Raw 2× renders are in `raw-2x/`.

## Feature video

Promotional video (1600×900, ~3:43): `docs/app-store/bundlestack-listing-promo.mp4`

YouTube (public): https://youtu.be/4wbbf711Ehc
Hosted copy: https://bundlestack.jitechnologysolutions.com/bundlestack-listing.mp4

The video is narration-only with a natural Microsoft neural female voice (Ava), timed to the product walkthrough: quantity breaks and mix-and-match on the product page, ribbon badges, Subscribe & Save and progressive gifts, layouts and brand colors, the full offer suite and no-code builder, cart upsells, Pro storefront customization (announcement bar, pop-ups, sticky cart, cart drawer, custom CSS/HTML and rules), AI recommendations, product add-ons and free shipping, funnel and recommendation analytics with optimization tips, checkout discounts and demo coupon codes, and the Free vs $4.99/month Pro ($49/year) and $14.99/month Scale ($149/year) pricing comparison.

YouTube Studio requires a one-time channel verification before description links become clickable and a custom thumbnail can be uploaded. Shopify’s listing Video field requires a YouTube URL and a video no longer than 3 minutes, so use a trimmed cut before switching Feature media from Image to Video.

## Demo screencast script (~3 min)

1. Install app from dev store (OAuth grant)
2. Dashboard → Create offer → pick product → add tiers → Active → Save
3. Theme editor → add BundleStack block to product template
4. Storefront → product page → click tier → add to cart → checkout shows discount
5. Mention clean uninstall and pricing: Free, Pro $4.99/mo ($49/yr), Scale $14.99/mo ($149/yr), 14-day trial
