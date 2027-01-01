import type { AppLocale } from "../i18n";
import {
  APP_STORE_URL,
  appStoreUrl,
  localizedUrl,
  SITE_URL,
} from "./index";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SOFTWARE_ID = `${SITE_URL}/#software`;
const VIDEO_ID = `${SITE_URL}/#demo-video`;

// Keep these in sync with /public/bundlestack-listing.mp4.
const DEMO_VIDEO_UPLOAD_DATE = "2027-01-01";
const DEMO_VIDEO_DURATION = "PT3M28S";

export type SchemaCopy = {
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };
  readonly features: {
    readonly items: ReadonlyArray<{ readonly title: string }>;
  };
  readonly showcase: {
    readonly items: ReadonlyArray<{ readonly title: string }>;
  };
  readonly pricing: {
    readonly plans: ReadonlyArray<{
      readonly name: string;
      readonly blurb: string;
      readonly price: string;
    }>;
  };
  readonly public: {
    readonly home: string;
  };
  readonly support: {
    readonly q1: string;
    readonly q2: string;
    readonly q3: string;
    readonly a1: string;
    readonly a2: string;
    readonly a3: string;
  };
};

function stripMarkup(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .trim();
}

function planPrice(price: string): string {
  const digits = price.replace(/[^0-9.]/g, "");
  return digits.length > 0 ? digits : "0";
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "BundleStack",
    url: SITE_URL,
    image: `${SITE_URL}/marketing/og.jpg`,
    sameAs: [APP_STORE_URL],
  };
}

export function websiteSchema(locale: AppLocale, copy: SchemaCopy) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "BundleStack",
    url: localizedUrl("/", locale),
    description: copy.meta.description,
    inLanguage: locale,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function softwareApplicationSchema(
  locale: AppLocale,
  copy: SchemaCopy,
) {
  const storeUrl = appStoreUrl(locale);
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": SOFTWARE_ID,
    name: "BundleStack",
    description: copy.meta.description,
    url: localizedUrl("/", locale),
    image: `${SITE_URL}/marketing/og.jpg`,
    screenshot: [
      `${SITE_URL}/marketing/storefront.jpg`,
      `${SITE_URL}/marketing/storefront-features.jpg`,
      `${SITE_URL}/marketing/analytics.jpg`,
      `${SITE_URL}/marketing/storefront-studio.jpg`,
      `${SITE_URL}/marketing/offers.jpg`,
      `${SITE_URL}/marketing/layouts-colors.jpg`,
    ],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Shopify app",
    operatingSystem: "Shopify",
    inLanguage: locale,
    datePublished: "2026-07-13",
    isAccessibleForFree: true,
    offers: copy.pricing.plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      description: plan.blurb,
      price: planPrice(plan.price),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: storeUrl,
    })),
    featureList: [
      ...copy.features.items,
      ...copy.showcase.items,
    ].map((feature) => feature.title),
    subjectOf: { "@id": VIDEO_ID },
    publisher: { "@id": ORGANIZATION_ID },
    provider: { "@id": ORGANIZATION_ID },
    sameAs: [APP_STORE_URL],
  };
}

export function videoSchema(locale: AppLocale, copy: SchemaCopy) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": VIDEO_ID,
    name: copy.meta.title,
    description: copy.meta.description,
    thumbnailUrl: [`${SITE_URL}/marketing/og.jpg`],
    contentUrl: `${SITE_URL}/bundlestack-listing.mp4`,
    uploadDate: DEMO_VIDEO_UPLOAD_DATE,
    duration: DEMO_VIDEO_DURATION,
    inLanguage: locale,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function webPageSchema(
  locale: AppLocale,
  path: string,
  name: string,
  description: string,
) {
  const url = localizedUrl(path, locale);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": SOFTWARE_ID },
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function breadcrumbSchema(
  locale: AppLocale,
  copy: SchemaCopy,
  path: string,
  name: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${localizedUrl(path, locale)}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: copy.public.home,
        item: localizedUrl("/", locale),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: stripMarkup(name),
        item: localizedUrl(path, locale),
      },
    ],
  };
}

export function supportFaqSchema(locale: AppLocale, copy: SchemaCopy) {
  const qa: ReadonlyArray<readonly [string, string]> = [
    [copy.support.q1, copy.support.a1],
    [copy.support.q2, copy.support.a2],
    [copy.support.q3, copy.support.a3],
  ];
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${localizedUrl("/support", locale)}#faq`,
    inLanguage: locale,
    mainEntity: qa.map(([question, answer]) => ({
      "@type": "Question",
      name: stripMarkup(question),
      acceptedAnswer: {
        "@type": "Answer",
        text: stripMarkup(answer),
      },
    })),
  };
}
