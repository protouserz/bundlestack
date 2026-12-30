export const SITE_VERIFICATION_META_NAMES = {
  google: "google-site-verification",
  bing: "msvalidate.01",
  yandex: "yandex-verification",
};

function readToken(value) {
  const trimmed = value?.trim();

  return trimmed ? trimmed : undefined;
}

export function siteVerificationTokens(env = process.env) {
  const tokens = {
    google: readToken(env.GOOGLE_SITE_VERIFICATION),
    bing: readToken(env.BING_SITE_VERIFICATION),
    yandex: readToken(env.YANDEX_SITE_VERIFICATION),
  };

  return tokens;
}

export function siteVerificationMeta(tokens) {
  return Object.keys(SITE_VERIFICATION_META_NAMES).flatMap((provider) => {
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
