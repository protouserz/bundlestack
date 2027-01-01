import type { LoaderFunctionArgs, MetaFunction } from "react-router";
import { useLoaderData } from "react-router";
import { RichText } from "../components/RichText";
import { PublicPageLayout } from "../components/public/PublicPageLayout";
import { localeFromRequest, SUPPORTED_LOCALES } from "../i18n";
import {
  alternateLinks,
  en,
  loadMarketingCopy,
  localizedUrl,
} from "../marketing";
import {
  breadcrumbSchema,
  webPageSchema,
} from "../marketing/structuredData";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const locale = localeFromRequest(request);
  const copy = await loadMarketingCopy(locale);
  return { locale, copy };
};

export const meta: MetaFunction<typeof loader> = ({ data }) => {
  const locale = data?.locale ?? "en";
  const copy = data?.copy ?? en;
  return [
    { title: copy.privacy.metaTitle },
    { name: "description", content: copy.privacy.metaDescription },
    { tagName: "link", rel: "canonical", href: localizedUrl("/privacy", locale) },
    ...alternateLinks("/privacy", SUPPORTED_LOCALES),
    {
      "script:ld+json": [
        webPageSchema(
          locale,
          "/privacy",
          copy.privacy.metaTitle,
          copy.privacy.metaDescription,
        ),
        breadcrumbSchema(locale, copy, "/privacy", copy.privacy.title),
      ],
    },
  ];
};

export default function PrivacyPolicy() {
  const { locale, copy } = useLoaderData<typeof loader>();
  const text = copy.privacy;

  return (
    <PublicPageLayout
      title={text.title}
      subtitle={text.subtitle}
      locale={locale}
      copy={copy}
    >
      <section>
        <h2>{text.overviewHeading}</h2>
        <p>
          <RichText text={text.overviewBody} />
        </p>
      </section>

      <section>
        <h2>{text.storeHeading}</h2>
        <ul>
          {text.storeBullets.map((bullet) => (
            <li key={bullet}>
              <RichText text={bullet} />
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{text.noStoreHeading}</h2>
        <ul>
          {text.noStoreBullets.map((bullet) => (
            <li key={bullet}>
              <RichText text={bullet} />
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{text.retentionHeading}</h2>
        <p>
          <RichText text={text.retentionBody} />
        </p>
      </section>

      <section>
        <h2>{text.requestsHeading}</h2>
        <p>
          <RichText text={text.requestsBody} />
        </p>
      </section>

      <section>
        <h2>{text.contactHeading}</h2>
        <p>
          <RichText text={text.contactBody} />
        </p>
      </section>
    </PublicPageLayout>
  );
}
