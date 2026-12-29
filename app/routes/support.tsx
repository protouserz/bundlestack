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
  supportFaqSchema,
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
    { title: copy.support.metaTitle },
    { name: "description", content: copy.support.metaDescription },
    { tagName: "link", rel: "canonical", href: localizedUrl("/support", locale) },
    ...alternateLinks("/support", SUPPORTED_LOCALES),
    {
      "script:ld+json": [
        webPageSchema(
          locale,
          "/support",
          copy.support.metaTitle,
          copy.support.metaDescription,
        ),
        breadcrumbSchema(locale, copy, "/support", copy.support.title),
        supportFaqSchema(locale, copy),
      ],
    },
  ];
};

export default function SupportPage() {
  const { locale, copy } = useLoaderData<typeof loader>();
  const text = copy.support;

  return (
    <PublicPageLayout
      title={text.title}
      subtitle={text.subtitle}
      locale={locale}
      copy={copy}
    >
      <section>
        <h2>{text.helpHeading}</h2>
        <p>
          <RichText text={text.helpBody} />
        </p>
      </section>

      <section>
        <h2>{text.faqHeading}</h2>
        <h3>{text.q1}</h3>
        <p>
          <RichText text={text.a1} />
        </p>

        <h3>{text.q2}</h3>
        <p>
          <RichText text={text.a2} />
        </p>

        <h3>{text.q3}</h3>
        <p>
          <RichText text={text.a3} />
        </p>
      </section>

      <section>
        <h2>{text.bugsHeading}</h2>
        <p>
          <RichText text={text.bugsBody} />
        </p>
      </section>
    </PublicPageLayout>
  );
}
