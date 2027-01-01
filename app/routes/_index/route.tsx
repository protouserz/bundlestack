import type { LoaderFunctionArgs, MetaFunction } from "react-router";
import { redirect, useLoaderData } from "react-router";

import { LocaleSwitcher } from "../../components/LocaleSwitcher";
import { RichText } from "../../components/RichText";
import { localeFromRequest, SUPPORTED_LOCALES } from "../../i18n";
import {
  alternateLinks,
  appStoreUrl,
  en,
  loadMarketingCopy,
  localizedPath,
  localizedUrl,
  SITE_URL,
} from "../../marketing";
import {
  organizationSchema,
  softwareApplicationSchema,
  videoSchema,
  webPageSchema,
  websiteSchema,
} from "../../marketing/structuredData";
import styles from "./styles.module.css";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }

  const locale = localeFromRequest(request);
  const copy = await loadMarketingCopy(locale);
  return { locale, copy };
};

export const meta: MetaFunction<typeof loader> = ({ data }) => {
  const locale = data?.locale ?? "en";
  const copy = data?.copy ?? en;
  return [
    { title: copy.meta.title },
    { name: "description", content: copy.meta.description },
    { name: "theme-color", content: "#0f172a" },
    { tagName: "link", rel: "canonical", href: localizedUrl("/", locale) },
    ...alternateLinks("/", SUPPORTED_LOCALES),
    {
      tagName: "link",
      rel: "preload",
      as: "image",
      href: "/marketing/storefront-700.webp",
      type: "image/webp",
      fetchPriority: "high",
      imageSrcSet: "/marketing/storefront-700.webp 700w, /marketing/storefront.webp 1400w",
      imageSizes: "(max-width: 900px) 100vw, 560px",
    },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "BundleStack" },
    { property: "og:title", content: copy.meta.title },
    { property: "og:description", content: copy.meta.description },
    { property: "og:url", content: localizedUrl("/", locale) },
    { property: "og:image", content: `${SITE_URL}/marketing/og.jpg?v=20270101b` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "675" },
    { property: "og:image:alt", content: copy.hero.imageAlt },
    { property: "og:locale", content: locale.replace("-", "_") },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: copy.meta.title },
    { name: "twitter:description", content: copy.meta.description },
    { name: "twitter:image", content: `${SITE_URL}/marketing/og.jpg?v=20270101b` },
    { name: "twitter:image:alt", content: copy.hero.imageAlt },
    {
      "script:ld+json": [
        organizationSchema(),
        websiteSchema(locale, copy),
        softwareApplicationSchema(locale, copy),
        videoSchema(locale, copy),
        webPageSchema(locale, "/", copy.meta.title, copy.meta.description),
      ],
    },
  ];
};

export default function App() {
  const { locale, copy } = useLoaderData<typeof loader>();
  const storeHref = appStoreUrl(locale);
  const homeHref = localizedPath("/", locale);
  const privacyHref = localizedPath("/privacy", locale);
  const supportHref = localizedPath("/support", locale);
  const compareNoteParts = copy.compare.note.split("{link}");
  const compareNoteBefore = compareNoteParts[0] ?? "";
  const compareNoteAfter = compareNoteParts.length > 1 ? compareNoteParts.slice(1).join("{link}") : "";

  return (
    <div className={styles.index}>
      <a className={styles.skipLink} href="#main-content">
        {copy.skipLink}
      </a>

      <header className={styles.siteHeader}>
        <div className={styles.siteHeaderInner}>
          <a
            className={styles.brand}
            href={homeHref}
            aria-label="BundleStack"
          >
            <span className={styles.logo} aria-hidden="true">
              B
            </span>
            <span className={styles.brandName}>BundleStack</span>
          </a>
          <nav className={styles.nav} aria-label={copy.nav.label}>
            <a href="#new-features">{copy.nav.new}</a>
            <a href="#demo">{copy.nav.demo}</a>
            <a href="#features">{copy.nav.features}</a>
            <a href="#layouts">{copy.nav.layouts}</a>
            <a href="#pricing">{copy.nav.pricing}</a>
            <a href="#compare">{copy.nav.compare}</a>
          </nav>
          <div className={styles.headerActions}>
            <LocaleSwitcher locale={locale} label={copy.languageLabel} />
            <a className={styles.headerCta} href={storeHref}>
              {copy.hero.installTitle}
            </a>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="hero-heading">
          <div>
            <h1 id="hero-heading" className={styles.heading}>
              {copy.hero.titleBefore}
              <span className={styles.highlight}>
                {copy.hero.titleHighlight}
              </span>
            </h1>

            <p className={styles.text}>{copy.hero.text}</p>

            <div className={styles.stats}>
              {copy.hero.stats.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.heroMedia}>
            <picture>
              <source
                type="image/webp"
                srcSet="/marketing/storefront-700.webp 700w, /marketing/storefront.webp 1400w"
                sizes="(max-width: 900px) 100vw, 560px"
              />
              <img
                className={styles.heroImage}
                src="/marketing/storefront.jpg"
                alt={copy.hero.imageAlt}
                width={1400}
                height={788}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            <div className={styles.loginCard}>
              <h2 className={styles.loginTitle}>{copy.hero.installTitle}</h2>
              <p className={styles.loginSubtitle}>
                {copy.hero.installSubtitle}
              </p>
              <a className={styles.button} href={storeHref}>
                {copy.hero.installCta}
              </a>
              <a className={styles.secondaryLink} href="#demo">
                {copy.hero.installSecondary}
              </a>
            </div>
          </div>
        </section>

        <section
          className={styles.showcase}
          id="new-features"
          aria-labelledby="showcase-heading"
        >
          <div className={styles.showcaseInner}>
            <h2 id="showcase-heading" className={styles.featuresHeading}>
              {copy.showcase.heading}
            </h2>
            <p className={styles.featuresSubheading}>
              {copy.showcase.subheading}
            </p>
            <ul className={styles.showcaseGrid}>
              {copy.showcase.items.map((item) => (
                <li key={item.title} className={styles.showcaseCard}>
                  <div className={styles.showcaseIcon} aria-hidden="true">
                    {item.icon}
                  </div>
                  <h3 className={styles.showcaseTitle}>{item.title}</h3>
                  <p className={styles.showcaseText}>{item.text}</p>
                </li>
              ))}
            </ul>
            <figure className={styles.showcaseFigure}>
              <picture>
                <source
                  type="image/webp"
                  srcSet="/marketing/storefront-features-700.webp?v=20270101b 700w, /marketing/storefront-features.webp?v=20270101b 1400w"
                  sizes="(max-width: 1120px) 100vw, 1072px"
                />
                <img
                  src="/marketing/storefront-features.jpg?v=20270101b"
                  alt={copy.showcase.figureAlt}
                  width={1400}
                  height={788}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </figure>
          </div>
        </section>

        <section
          className={styles.demo}
          id="demo"
          aria-labelledby="demo-heading"
        >
          <div className={styles.demoInner}>
            <h2 id="demo-heading" className={styles.featuresHeading}>
              {copy.demo.heading}
            </h2>
            <p className={styles.featuresSubheading}>
              {copy.demo.subheading}
            </p>
            <video
              className={styles.demoVideo}
              controls
              playsInline
              preload="metadata"
              poster="/marketing/video-poster.jpg?v=20270101b"
              width={1600}
              height={900}
              title={copy.demo.heading}
              aria-label={copy.demo.heading}
            >
              <source src="/bundlestack-listing.mp4?v=20270101c" type="video/mp4" />
              <track
                kind="captions"
                src="/bundlestack-listing.vtt?v=20270101c"
                srcLang="en"
                label="English"
                default
              />
            </video>
            <div className={styles.demoCodes}>
              <div className={styles.demoCodesCopy}>
                <h3 className={styles.demoCodesTitle}>
                  {copy.demo.codesTitle}
                </h3>
                <p className={styles.demoCodesText}>{copy.demo.codesText}</p>
                <a className={styles.demoCodesCta} href={storeHref}>
                  {copy.demo.codesCta}
                </a>
              </div>
              <dl className={styles.codeChips} aria-label={copy.demo.codesLabel}>
                {copy.demo.codes.map((chip) => (
                  <div key={chip.code} className={styles.codeChip}>
                    <dt>{chip.code}</dt>
                    <dd>{chip.desc}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section
          className={styles.features}
          id="features"
          aria-labelledby="features-heading"
        >
          <div className={styles.featuresInner}>
            <h2 id="features-heading" className={styles.featuresHeading}>
              {copy.features.heading}
            </h2>
            <p className={styles.featuresSubheading}>
              {copy.features.subheading}
            </p>
            <ul className={styles.featureGrid}>
              {copy.features.items.map((feature) => (
                <li key={feature.title} className={styles.featureCard}>
                  <div className={styles.featureIcon} aria-hidden="true">
                    {feature.icon}
                  </div>
                  <h3 className={styles.featureTitle}>{feature.title}</h3>
                  <p className={styles.featureText}>{feature.text}</p>
                </li>
              ))}
            </ul>
            <div className={styles.shotGrid}>
              <figure className={styles.shot}>
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/marketing/analytics-700.webp 700w, /marketing/analytics.webp 1400w"
                    sizes="(max-width: 720px) 100vw, 540px"
                  />
                  <img
                    src="/marketing/analytics.jpg"
                    alt={copy.features.shots[0]?.alt ?? ""}
                    width={1400}
                    height={788}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <figcaption>{copy.features.shots[0]?.caption}</figcaption>
              </figure>
              <figure className={styles.shot}>
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/marketing/storefront-studio-700.webp 700w, /marketing/storefront-studio.webp 1400w"
                    sizes="(max-width: 720px) 100vw, 540px"
                  />
                  <img
                    src="/marketing/storefront-studio.jpg"
                    alt={copy.features.shots[1]?.alt ?? ""}
                    width={1400}
                    height={788}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <figcaption>{copy.features.shots[1]?.caption}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section
          className={styles.layouts}
          id="layouts"
          aria-labelledby="layouts-heading"
        >
          <div className={styles.layoutsInner}>
            <h2 id="layouts-heading" className={styles.featuresHeading}>
              {copy.layouts.heading}
            </h2>
            <p className={styles.featuresSubheading}>
              {copy.layouts.subheading}
            </p>
            <ul className={styles.layoutGrid}>
              {copy.layouts.items.map((item) => (
                <li key={item.title} className={styles.layoutCard}>
                  <span
                    className={styles.layoutSwatch}
                    style={{ background: item.color }}
                    aria-hidden="true"
                  />
                  <h3 className={styles.layoutTitle}>{item.title}</h3>
                  <p className={styles.layoutText}>{item.text}</p>
                </li>
              ))}
            </ul>
            <figure className={styles.layoutFigure}>
              <picture>
                <source
                  type="image/webp"
                  srcSet="/marketing/layouts-colors-700.webp 700w, /marketing/layouts-colors.webp 1400w"
                  sizes="(max-width: 1120px) 100vw, 1072px"
                />
                <img
                  src="/marketing/layouts-colors.jpg"
                  alt={copy.layouts.figureAlt}
                  width={1400}
                  height={788}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </figure>
          </div>
        </section>

        <section
          className={styles.pricing}
          id="pricing"
          aria-labelledby="pricing-heading"
        >
          <div className={styles.pricingInner}>
            <h2 id="pricing-heading" className={styles.featuresHeading}>
              {copy.pricing.heading}
            </h2>
            <p className={styles.featuresSubheading}>
              {copy.pricing.subheading}
            </p>
            <ul className={styles.pricingGrid}>
              {copy.pricing.plans.map((plan) => (
                <li key={plan.id} className={styles.pricingCard}>
                  <p className={styles.pricingName}>{plan.name}</p>
                  <p className={styles.pricingPrice}>
                    {plan.price}
                    <span>
                      /{plan.price === "$0" ? copy.pricing.forever : copy.pricing.month}
                    </span>
                  </p>
                  <p className={styles.pricingBlurb}>{plan.blurb}</p>
                  <ul className={styles.pricingFeatures}>
                    {plan.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <a className={styles.pricingCta} href={storeHref}>
                    {copy.pricing.cta}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className={styles.compare}
          id="compare"
          aria-labelledby="compare-heading"
        >
          <div className={styles.compareInner}>
            <h2 id="compare-heading" className={styles.compareHeading}>
              {copy.compare.heading}
            </h2>
            <p className={styles.compareSubheading}>
              {copy.compare.subheading}
            </p>

            <div className={styles.tableWrap}>
              <table className={styles.compareTable}>
                <thead>
                  <tr>
                    <th scope="col">{copy.compare.columns.whatYouGet}</th>
                    <th scope="col">{copy.compare.columns.bundleStack}</th>
                    <th scope="col">{copy.compare.columns.specialists}</th>
                    <th scope="col">{copy.compare.columns.suites}</th>
                  </tr>
                </thead>
                <tbody>
                  {copy.compare.rows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td
                        className={styles.usCell}
                        data-label={copy.compare.columns.bundleStack}
                      >
                        {row.us}
                      </td>
                      <td data-label={copy.compare.columns.specialists}>
                        {row.specialists}
                      </td>
                      <td data-label={copy.compare.columns.suites}>
                        {row.suites}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={styles.compareCards}>
              {copy.compare.rows.map((row) => (
                <article key={row.label} className={styles.compareCard}>
                  <h3>{row.label}</h3>
                  <p>
                    <strong>{copy.compare.columns.bundleStack}:</strong>{" "}
                    {row.us}
                  </p>
                  <p>
                    <strong>{copy.compare.columns.specialists}:</strong>{" "}
                    {row.specialists}
                  </p>
                  <p>
                    <strong>{copy.compare.columns.suites}:</strong> {row.suites}
                  </p>
                </article>
              ))}
            </div>
            <p className={styles.compareNote}>
              {compareNoteAfter ? (
                <>
                  {compareNoteBefore}
                  <a href={storeHref}>{copy.compare.noteLink}</a>
                  {compareNoteAfter}
                </>
              ) : (
                <>
                  {copy.compare.note}{" "}
                  <a href={storeHref}>{copy.compare.noteLink}</a>
                </>
              )}
            </p>

            <div className={styles.prosCons}>
              <article className={styles.prosCard}>
                <h3 className={styles.prosTitle}>{copy.compare.winsTitle}</h3>
                <ul>
                  {copy.compare.wins.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article className={styles.consCard}>
                <h3 className={styles.consTitle}>{copy.compare.consTitle}</h3>
                <ul>
                  {copy.compare.cons.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.steps} aria-labelledby="steps-heading">
          <div className={styles.stepsInner}>
            <h2 id="steps-heading" className={styles.stepsHeading}>
              {copy.steps.heading}
            </h2>
            <ol className={styles.stepGrid}>
              {copy.steps.items.map((step, index) => (
                <li key={step.title} className={styles.step}>
                  <div className={styles.stepNumber} aria-hidden="true">
                    {index + 1}
                  </div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>
          <RichText text={copy.footer.line} />
        </p>
        <p>
          <a href="#new-features" className={styles.footerLink}>
            {copy.nav.new}
          </a>
          {" · "}
          <a href="#demo" className={styles.footerLink}>
            {copy.nav.demo}
          </a>
          {" · "}
          <a href="#pricing" className={styles.footerLink}>
            {copy.nav.pricing}
          </a>
          {" · "}
          <a href={storeHref} className={styles.footerLink}>
            {copy.footer.appStore}
          </a>
          {" · "}
          <a href={privacyHref} className={styles.footerLink}>
            {copy.footer.privacy}
          </a>
          {" · "}
          <a href={supportHref} className={styles.footerLink}>
            {copy.footer.support}
          </a>
        </p>
      </footer>
    </div>
  );
}
