# AOV promotions and coupons

Offer types beyond quantity breaks. **BOGO**, **free gifts**, **frequently bought together** (upsell and cross-sell), **mix & match**, **bundle builders**, and **coupons** are included on Free. Quantity breaks also stay on Free. Mix & match shows a piece picker on the product page. Frequently bought together offers also appear in the cart drawer and on the cart page. Pro ($4.99/month or $49/year, 14-day free trial) adds storefront customization (announcement bar, pop-ups, sticky cart, cart drawer, custom CSS/HTML and rules), checkout and thank-you upsells, AI recommendations, product add-ons, free shipping, funnel analytics, email support, and AI assistants (MCP). Scale ($14.99/month or $149/year, 14-day free trial) adds higher limits, 365-day analytics, and priority support.

The storefront proxy returns every active promotion type. Already-synced Shopify automatic discounts keep applying at checkout until they are deleted.

## Offer types

| Type | Admin path | Plan |
|------|------------|------|
| Quantity breaks & simple BOGO | `/app/offers` | Free |
| BOGO (incl. different product) | `/app/promotions/bogo` | Free |
| Free gifts | `/app/promotions/free-gifts` | Free |
| Mix & match | `/app/promotions/mix-match` | Free |
| Bundle builder | `/app/promotions/builders` | Free |
| FBT / upsells | `/app/promotions/fbt` | Free |
| Coupons | `/app/coupons` | Free |

Hub: `/app/promotions`

## Architecture

- Prisma `Promotion` + `Coupon`
- Types in `app/models/promotion.types.ts` / `coupon.types.ts`
- Sync: `promotion-sync.server.ts` → automatic App Function (`bundlestack-qb-discount`)
- Coupons: `discount-code.server.ts` → `discountCodeBasicCreate`
- Storefront proxy `/apps/bundlestack/offers` returns `{ offers, promotions }`

## Function rules

| Type | Rule |
|------|------|
| quantity_break | Existing tier % off matching lines |
| bogo (offers) | Same-product cheapest get-units as a fixed unit price |
| bogo (promotions) | Buy X get Y, optional different get products |
| free_gift | Threshold on subtotal/qty → free gift units already in cart |
| mix_match | N+ units from a set → % / fixed on those lines |
| bundle_builder | Enough step selections → % / fixed on matched lines |
| fbt | Anchor + recommended → % / fixed on recommended |

Deploy the Function after this ships:

```bash
npm run deploy
```

Gift products must be in the cart for free-gift discounts to apply.
