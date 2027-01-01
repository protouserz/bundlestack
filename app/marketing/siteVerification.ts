export interface SiteVerificationTokens {
  google?: string;
  bing?: string;
  yandex?: string;
}

export type SiteVerificationMetaName =
  | "google-site-verification"
  | "msvalidate.01"
  | "yandex-verification";

export interface SiteVerificationMeta {
  name: SiteVerificationMetaName;
  content: string;
}

export const SITE_VERIFICATION_META_NAMES: Record<
  keyof SiteVerificationTokens,
  SiteVerificationMetaName
> = {
  google: "google-site-verification",
  bing: "msvalidate.01",
  yandex: "yandex-verification",
};

function readToken(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export function siteVerificationTokens(
  env: Record<string, string | undefined> = process.env,
): SiteVerificationTokens {
  const tokens: SiteVerificationTokens = {
    google: readToken(env.GOOGLE_SITE_VERIFICATION),
    bing: readToken(env.BING_SITE_VERIFICATION),
    yandex: readToken(env.YANDEX_SITE_VERIFICATION),
  };
  return tokens;
}

export function siteVerificationMeta(
  tokens: SiteVerificationTokens,
): SiteVerificationMeta[] {
  return (Object.keys(SITE_VERIFICATION_META_NAMES) as Array<
    keyof SiteVerificationTokens
  >).flatMap((provider) => {
    const content = tokens[provider];
    if (!content) return [];
    return [
      {
        name: SITE_VERIFICATION_META_NAMES[provider],
        content,
      },
    ];
  });
}
