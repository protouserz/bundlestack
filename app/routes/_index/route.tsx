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
    { tagName: "link", rel: "canonical", href: localizedUrl("/", locale) },
    ...alternateLinks("/", SUPPORTED_LOCALES),
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "BundleStack" },
    { property: "og:title", content: copy.meta.title },
    { property: "og:description", content: copy.meta.description },
    { property: "og:url", content: localizedUrl("/", locale) },
    { property: "og:image", content: `${SITE_URL}/marketing/og.jpg` },
    { property: "og:locale", content: locale.replace("-", "_") },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: copy.meta.title },
    { name: "twitter:description", content: copy.meta.description },
    { name: "twitter:image", content: `${SITE_URL}/marketing/og.jpg` },
    {
      "script:ld+json": [
        organizationSchema(locale),
        websiteSchema(locale, copy),
        softwareApplicationSchema(locale, copy),
      ],
    },
  ];
};

export default function App() {
  const { locale, copy } = useLoaderData<typeof loader>();
  const storeHref = appStoreUrl(locale);
  const privacyHref = localizedPath("/privacy", locale);
  const supportHref = localizedPath("/support", locale);
  const compareNoteParts = copy.compare.note.split("{link}");
  const compareNoteBefore = compareNoteParts[0] ?? "";
  const compareNoteAfter = compareNoteParts.length > 1 ? compareNoteParts.slice(1).join("{link}") : "";

  return (
    <div className={styles.index}>
      <section className={styles.hero}>
        <div>
          <div className={styles.brandRow}>
            <div className={styles.brand}>
              <div className={styles.logo}>B</div>
              <span className={styles.brandName}>BundleStack</span>
            </div>
            <LocaleSwitcher locale={locale} label={copy.languageLabel} />
          </div>

          <h1 className={styles.heading}>
            {copy.hero.titleBefore}
            <span className={styles.highlight}>{copy.hero.titleHighlight}</span>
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
          <img
            className={styles.heroImage}
            src="/marketing/storefront.jpg"
            alt={copy.hero.imageAlt}
            width={1400}
            height={788}
          />
          <div className={styles.loginCard}>
            <h2 className={styles.loginTitle}>{copy.hero.installTitle}</h2>
            <p className={styles.loginSubtitle}>{copy.hero.installSubtitle}</p>
            <a className={styles.button} href={storeHref}>
              {copy.hero.installCta}
            </a>
            <a className={styles.secondaryLink} href="#demo">
              {copy.hero.installSecondary}
            </a>
          </div>
        </div>
      </section>

      <section className={styles.demo} id="demo" aria-labelledby="demo-heading">
        <div className={styles.demoInner}>
          <h2 id="demo-heading" className={styles.featuresHeading}>
            {copy.demo.heading}
          </h2>
          <p className={styles.featuresSubheading}>{copy.demo.subheading}</p>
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
              <h3 className={styles.demoCodesTitle}>{copy.demo.codesTitle}</h3>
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

      <section className={styles.features}>
        <div className={styles.featuresInner}>
          <h2 className={styles.featuresHeading}>{copy.features.heading}</h2>
          <p className={styles.featuresSubheading}>
            {copy.features.subheading}
          </p>
          <ul className={styles.featureGrid}>
            {copy.features.items.map((feature) => (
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
                alt={copy.features.shots[0]?.alt ?? ""}
                width={1400}
                height={788}
              />
              <figcaption>{copy.features.shots[0]?.caption}</figcaption>
            </figure>
            <figure className={styles.shot}>
              <img
                src="/marketing/offers.jpg"
                alt={copy.features.shots[1]?.alt ?? ""}
                width={1400}
                height={788}
              />
              <figcaption>{copy.features.shots[1]?.caption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className={styles.layouts} aria-labelledby="layouts-heading">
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
                />
                <h3 className={styles.layoutTitle}>{item.title}</h3>
                <p className={styles.layoutText}>{item.text}</p>
              </li>
            ))}
          </ul>
          <figure className={styles.layoutFigure}>
            <img
              src="/marketing/layouts-colors.jpg"
              alt={copy.layouts.figureAlt}
              width={1400}
              height={788}
              loading="lazy"
            />
          </figure>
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
            <img
              src="/marketing/storefront-features.jpg"
              alt={copy.showcase.figureAlt}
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

      <section className={styles.compare} aria-labelledby="compare-heading">
        <div className={styles.compareInner}>
          <h2 id="compare-heading" className={styles.compareHeading}>
            {copy.compare.heading}
          </h2>
          <p className={styles.compareSubheading}>{copy.compare.subheading}</p>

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
                  <strong>{copy.compare.columns.bundleStack}:</strong> {row.us}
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

      <section className={styles.steps}>
        <div className={styles.stepsInner}>
          <h2 className={styles.stepsHeading}>{copy.steps.heading}</h2>
          <ol className={styles.stepGrid}>
            {copy.steps.items.map((step, index) => (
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
          <RichText text={copy.footer.line} />
        </p>
        <p>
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
