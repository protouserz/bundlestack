import type { LoaderFunctionArgs, MetaFunction } from "react-router";
import { redirect } from "react-router";

import {
  PLAN_FEATURES,
  PLAN_LABELS,
  PLAN_PRICES,
  SUPPORT_PLAN,
} from "../../billing.plans";
import styles from "./styles.module.css";

const APP_STORE_URL = "https://apps.shopify.com/bundlestack";
const SITE_URL = "https://bundlestack.jitechnologysolutions.com";
const PAGE_TITLE = "BundleStack: Quantity breaks and volume discounts";
const PAGE_DESCRIPTION =
  "Quantity breaks, BOGO, free gifts, mix and match, bundle builders, and cart upsells on Free. Buy 2 save 10%, Buy 3 save 15%. Pro is $2/month for email support.";

export const meta: MetaFunction = () => [
  { title: PAGE_TITLE },
  { name: "description", content: PAGE_DESCRIPTION },
  { tagName: "link", rel: "canonical", href: `${SITE_URL}/` },
  { property: "og:type", content: "website" },
  { property: "og:site_name", content: "BundleStack" },
  { property: "og:title", content: PAGE_TITLE },
  { property: "og:description", content: PAGE_DESCRIPTION },
  { property: "og:url", content: `${SITE_URL}/` },
  { property: "og:image", content: `${SITE_URL}/marketing/og.jpg` },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: PAGE_TITLE },
  { name: "twitter:description", content: PAGE_DESCRIPTION },
  { name: "twitter:image", content: `${SITE_URL}/marketing/og.jpg` },
];

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }

  return null;
};

const FEATURES = [
  {
    icon: "📦",
    title: "Quantity breaks, BOGO, and free gifts",
    text: "Tiered discounts like Buy 2 save 10%, Buy 1 get 1, or a free gift. Target products or collections, schedule a start and end date, and sync Shopify Function discounts at checkout.",
  },
  {
    icon: "🎨",
    title: "Widget, layouts, and photo tags",
    text: "Drop the BundleStack block on the product page. Shoppers pick a tier in one click. Choose stacked, row, or wrap layouts, style offers with your own brand colors, and show offer tags on collection and product photos.",
  },
  {
    icon: "🛒",
    title: "Mix, match, builders, and upsells",
    text: "BOGO, free gifts, mix and match, bundle builders, frequently bought together, and coupons stay on Free. Shoppers can add the matching upsell from the product page or the cart.",
  },
];

const STEPS = [
  {
    title: "Install and connect",
    text: "Add BundleStack from the Shopify App Store and authorize access through Shopify.",
  },
  {
    title: "Create an offer",
    text: "Pick products or collections, set quantity tiers, and activate. Discounts sync to Shopify automatically.",
  },
  {
    title: "Save the widget",
    text: "Open the theme editor, enable the BundleStack block or app embed, then click Save. Store health in the app checks that the widget is live.",
  },
];

const COMPARE_ROWS = [
  {
    label: "Typical price",
    us: "Free; Pro $2/mo",
    specialists: "Often $7–30/mo, or a revenue-capped free plan",
    suites: "Often $20–100+/mo",
  },
  {
    label: "Quantity breaks",
    us: "Unlimited on Free, no revenue cap",
    specialists: "Yes — this is the core product",
    suites: "Yes, plus many other offer types",
  },
  {
    label: "BOGO",
    us: "Included on Free, including different-product BOGO",
    specialists: "Usually on a paid plan",
    suites: "Usually included",
  },
  {
    label: "Product-page and cart upsells",
    us: "Included on Free",
    specialists: "Sometimes",
    suites: "Usually a flagship feature",
  },
  {
    label: "Mix and match",
    us: "Included on Free, with a product-page piece picker",
    specialists: "Usually on a paid plan",
    suites: "Usually included",
  },
  {
    label: "Coupons",
    us: "Included on Free",
    specialists: "Varies by app",
    suites: "Usually included",
  },
  {
    label: "Free gifts",
    us: "Included on Free, with optional auto-add",
    specialists: "Varies by app",
    suites: "Usually included",
  },
  {
    label: "Bundle builders",
    us: "Included on Free",
    specialists: "Varies by app",
    suites: "Usually included",
  },
  {
    label: "Checkout discounts",
    us: "Shopify Function — automatic",
    specialists: "Functions on some plans; others still use codes",
    suites: "Usually automatic",
  },
  {
    label: "Product-page widget",
    us: "Theme block, app embed, and photo tags",
    specialists: "Usually",
    suites: "Usually, often more templates",
  },
  {
    label: "Email support",
    us: "Pro",
    specialists: "Usually paid",
    suites: "Usually on higher tiers",
  },
  {
    label: "Reviews and installs",
    us: "New listing — reviews live on the App Store",
    specialists: "Often thousands of reviews",
    suites: "Often thousands of reviews",
  },
];

const PROS = [
  "No revenue cap on Free for quantity breaks, BOGO, free gifts, mix and match, bundle builders, cart upsells, and coupons.",
  "Pro is $2/month for email support.",
  "Discounts apply at checkout through a Shopify Function, not a code shoppers have to enter.",
  "Uninstall removes the discounts BundleStack created.",
  "Admin stays small: pick products, set tiers, go live.",
];

const CONS = [
  "The listing is new, so public reviews and install counts are still catching up with Bundler, Kaching, Bold, and Rebuy.",
  "BundleStack is an offer app, not a merchandising suite with email flows or A/B tests.",
];

const PRICING_PLANS = [
  {
    id: "free" as const,
    blurb: "Core offers with no monthly fee and no revenue cap.",
  },
  {
    id: SUPPORT_PLAN,
    blurb: "Keep every Free feature and add email support.",
  },
];

export default function App() {
  return (
    <div className={styles.index}>
      <section className={styles.hero}>
        <div>
          <div className={styles.brand}>
            <div className={styles.logo}>B</div>
            <span className={styles.brandName}>BundleStack</span>
          </div>

          <h1 className={styles.heading}>
            Turn single orders into{" "}
            <span className={styles.highlight}>bigger carts</span>
          </h1>

          <p className={styles.text}>
            Quantity breaks, BOGO, free gifts, mix and match, bundle builders,
            and cart upsells on Free — Buy 2 save 10%, Buy 3 save 15% —
            with a product-page widget, photo tags, and automatic Shopify
            discount sync. Pro is $2/month for email support.
          </p>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>Free</span>
              <span className={styles.statLabel}>core offers, no cap</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>Pro $2</span>
              <span className={styles.statLabel}>email support</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>Unlimited</span>
              <span className={styles.statLabel}>quantity-break offers</span>
            </div>
          </div>
        </div>

        <div className={styles.heroMedia}>
          <img
            className={styles.heroImage}
            src="/marketing/storefront.jpg"
            alt="Product page with Buy 2 and Buy 3 quantity-break tiers and a mix-and-match picker"
            width={1400}
            height={788}
          />
          <div className={styles.loginCard}>
            <h2 className={styles.loginTitle}>Install on Shopify</h2>
            <p className={styles.loginSubtitle}>
              Add BundleStack from the Shopify App Store, then open it from Apps
              in your admin. Installation and authentication stay on Shopify.
            </p>
            <a className={styles.button} href={APP_STORE_URL}>
              Install on Shopify App Store
            </a>
            <a className={styles.secondaryLink} href="#demo">
              Watch the product walkthrough
            </a>
          </div>
        </div>
      </section>

      <section className={styles.demo} id="demo" aria-labelledby="demo-heading">
        <div className={styles.demoInner}>
          <h2 id="demo-heading" className={styles.featuresHeading}>
            See the offer on a real product page
          </h2>
          <p className={styles.featuresSubheading}>
            Shoppers choose a quantity tier, mix pieces after Buy 2, and the
            discount applies at checkout. The walkthrough is the same flow
            merchants set up in admin.
          </p>
          <video
            className={styles.demoVideo}
            controls
            playsInline
            preload="metadata"
            poster="/marketing/og.jpg"
            width={1600}
            height={900}
          >
            <source src="/bundlestack-listing.mp4" type="video/mp4" />
            <track
              kind="captions"
              src="/bundlestack-listing.vtt"
              srcLang="en"
              label="English"
              default
            />
          </video>
          <div className={styles.demoCodes}>
            <div className={styles.demoCodesCopy}>
              <h3 className={styles.demoCodesTitle}>
                Try it live: SAVE10 or FLAT50 at checkout
              </h3>
              <p className={styles.demoCodesText}>
                Open the demo store from the View demo store button on our
                Shopify App Store listing, add products to the cart, and apply
                a coupon at checkout. SAVE10 takes 10% off the order; FLAT50
                takes $50 off.
              </p>
              <a className={styles.demoCodesCta} href={APP_STORE_URL}>
                Open the App Store listing to view the demo store
              </a>
            </div>
            <dl className={styles.codeChips} aria-label="Demo coupon codes">
              <div className={styles.codeChip}>
                <dt>SAVE10</dt>
                <dd>10% off your order</dd>
              </div>
              <div className={styles.codeChip}>
                <dt>FLAT50</dt>
                <dd>$50 off your order</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.featuresInner}>
          <h2 className={styles.featuresHeading}>
            Everything you need to grow AOV
          </h2>
          <p className={styles.featuresSubheading}>
            BundleStack keeps quantity breaks, BOGO, free gifts, mix and match,
            bundle builders, and frequently bought together on Free. Pro is
            $2/month for email support.
          </p>
          <ul className={styles.featureGrid}>
            {FEATURES.map((feature) => (
              <li key={feature.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>{feature.icon}</div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureText}>{feature.text}</p>
              </li>
            ))}
          </ul>
          <div className={styles.shotGrid}>
            <figure className={styles.shot}>
              <img
                src="/marketing/dashboard.jpg"
                alt="BundleStack dashboard with store health and a live offer preview"
                width={1400}
                height={788}
              />
              <figcaption>Dashboard, store health, and offer preview</figcaption>
            </figure>
            <figure className={styles.shot}>
              <img
                src="/marketing/offers.jpg"
                alt="Offers list with collection targeting and layout options"
                width={1400}
                height={788}
              />
              <figcaption>Collection targeting and layout options</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className={styles.layouts} aria-labelledby="layouts-heading">
        <div className={styles.layoutsInner}>
          <h2 id="layouts-heading" className={styles.featuresHeading}>
            Any layout. Any palette.
          </h2>
          <p className={styles.featuresSubheading}>
            Compare every tier side by side in a horizontal row, let cards wrap
            on narrow screens, or style any offer with your own brand colors —
            accessible contrast built in.
          </p>
          <ul className={styles.layoutGrid}>
            <li className={styles.layoutCard}>
              <span className={styles.layoutSwatch} style={{ background: "#059669" }} />
              <h3 className={styles.layoutTitle}>Row layout</h3>
              <p className={styles.layoutText}>
                Show every quantity tier side by side so shoppers compare
                discounts at a glance.
              </p>
            </li>
            <li className={styles.layoutCard}>
              <span className={styles.layoutSwatch} style={{ background: "#be123c" }} />
              <h3 className={styles.layoutTitle}>Wrap layout</h3>
              <p className={styles.layoutText}>
                Cards reflow automatically on narrow screens and product pages
                with less width.
              </p>
            </li>
            <li className={styles.layoutCard}>
              <span className={styles.layoutSwatch} style={{ background: "#38bdf8" }} />
              <h3 className={styles.layoutTitle}>Custom brand colors</h3>
              <p className={styles.layoutText}>
                Set accent, background, text, and selected-tier colors per
                offer, with readable contrast built in.
              </p>
            </li>
          </ul>
          <figure className={styles.layoutFigure}>
            <img
              src="/marketing/layouts-colors.jpg"
              alt="Row, wrap, and custom brand-color widget layouts on Shopify product pages"
              width={1400}
              height={788}
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      <section className={styles.pricing} aria-labelledby="pricing-heading">
        <div className={styles.pricingInner}>
          <h2 id="pricing-heading" className={styles.featuresHeading}>
            Pricing
          </h2>
          <p className={styles.featuresSubheading}>
            Start on Free. Upgrade to {PLAN_LABELS[SUPPORT_PLAN]} only if you
            want email support.
          </p>
          <ul className={styles.pricingGrid}>
            {PRICING_PLANS.map((plan) => {
              const price = PLAN_PRICES[plan.id];
              return (
                <li key={plan.id} className={styles.pricingCard}>
                  <p className={styles.pricingName}>{PLAN_LABELS[plan.id]}</p>
                  <p className={styles.pricingPrice}>
                    {price === 0 ? "$0" : `$${price}`}
                    <span>/{price === 0 ? "forever" : "month"}</span>
                  </p>
                  <p className={styles.pricingBlurb}>{plan.blurb}</p>
                  <ul className={styles.pricingFeatures}>
                    {PLAN_FEATURES[plan.id].map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <a className={styles.pricingCta} href={APP_STORE_URL}>
                    Install on Shopify App Store
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={styles.compare} aria-labelledby="compare-heading">
        <div className={styles.compareInner}>
          <h2 id="compare-heading" className={styles.compareHeading}>
            How we compare to other apps
          </h2>
          <p className={styles.compareSubheading}>
            Most quantity-break apps charge $7–30/month or cap the free plan by
            revenue. All-in-one AOV suites cost more and take longer to set up.
            BundleStack keeps quantity breaks, BOGO, free gifts, mix and match,
            and bundle builders free.
          </p>

          <div className={styles.tableWrap}>
            <table className={styles.compareTable}>
              <thead>
                <tr>
                  <th scope="col">What you get</th>
                  <th scope="col">BundleStack</th>
                  <th scope="col">Quantity-break apps</th>
                  <th scope="col">AOV suites</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td className={styles.usCell} data-label="BundleStack">
                      {row.us}
                    </td>
                    <td data-label="Quantity-break apps">{row.specialists}</td>
                    <td data-label="AOV suites">{row.suites}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={styles.compareCards}>
            {COMPARE_ROWS.map((row) => (
              <article key={row.label} className={styles.compareCard}>
                <h3>{row.label}</h3>
                <p>
                  <strong>BundleStack:</strong> {row.us}
                </p>
                <p>
                  <strong>Quantity-break apps:</strong> {row.specialists}
                </p>
                <p>
                  <strong>AOV suites:</strong> {row.suites}
                </p>
              </article>
            ))}
          </div>
          <p className={styles.compareNote}>
            Specialist apps include listings like Bundler and Kaching. AOV suites
            include broader tools like Bold, Pumper, and Rebuy. Competitor prices
            and features change — check each App Store listing. BundleStack
            reviews are on the{" "}
            <a href={APP_STORE_URL}>Shopify App Store listing</a>.
          </p>

          <div className={styles.prosCons}>
            <article className={styles.prosCard}>
              <h3 className={styles.prosTitle}>Where BundleStack wins</h3>
              <ul>
                {PROS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className={styles.consCard}>
              <h3 className={styles.consTitle}>Where others are stronger</h3>
              <ul>
                {CONS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.steps}>
        <div className={styles.stepsInner}>
          <h2 className={styles.stepsHeading}>Up and running in 3 steps</h2>
          <ol className={styles.stepGrid}>
            {STEPS.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <div className={styles.stepNumber}>{index + 1}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>
          <strong>BundleStack</strong> · Quantity breaks, BOGO, free gifts, and
          upsells for Shopify · Free to start, Pro $2/month
        </p>
        <p>
          <a href={APP_STORE_URL} className={styles.footerLink}>
            Shopify App Store
          </a>
          {" · "}
          <a href="/privacy" className={styles.footerLink}>
            Privacy Policy
          </a>
          {" · "}
          <a href="/support" className={styles.footerLink}>
            Support
          </a>
        </p>
      </footer>
    </div>
  );
}
