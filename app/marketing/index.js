import { en } from "./en";

export { en };
export const SITE_URL = "https://bundlestack.jitechnologysolutions.com";
export const APP_STORE_URL = "https://apps.shopify.com/bundlestack";
export const LOCALE_NAMES = {
  en: "English",
  ar: "العربية",
  bg: "Български",
  cs: "Čeština",
  da: "Dansk",
  de: "Deutsch",
  el: "Ελληνικά",
  es: "Español",
  fi: "Suomi",
  fr: "Français",
  he: "עברית",
  hi: "हिन्दी",
  hr: "Hrvatski",
  hu: "Magyar",
  id: "Bahasa Indonesia",
  it: "Italiano",
  ja: "日本語",
  ko: "한국어",
  lt: "Lietuvių",
  ms: "Bahasa Melayu",
  nb: "Norsk (bokmål)",
  nl: "Nederlands",
  pl: "Polski",
  "pt-BR": "Português (Brasil)",
  "pt-PT": "Português (Portugal)",
  ro: "Română",
  ru: "Русский",
  sk: "Slovenčina",
  sl: "Slovenščina",
  sv: "Svenska",
  th: "ไทย",
  tr: "Türkçe",
  ur: "اردو",
  vi: "Tiếng Việt",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
};
const localeModules = import.meta.glob("./locales/*.json");

export async function loadMarketingCopy(locale) {
  if (locale === "en") return en;
  const importer = localeModules[`./locales/${locale}.json`];

  if (!importer) return en;

  try {
    const mod = await importer();

    return mod.default ?? en;
  } catch {
    return en;
  }
}

export function appStoreUrl(locale) {
  return locale === "en"
    ? APP_STORE_URL
    : `${APP_STORE_URL}?locale=${encodeURIComponent(locale)}`;
}

export function localizedPath(path, locale) {
  if (locale === "en") return path;
  const separator = path.includes("?") ? "&" : "?";

  return `${path}${separator}locale=${encodeURIComponent(locale)}`;
}

export function localizedUrl(path, locale) {
  return `${SITE_URL}${localizedPath(path, locale)}`;
}

export function alternateLinks(path, locales) {
  return [
    ...locales.map((loc) => ({
      tagName: "link",
      rel: "alternate",
      hrefLang: loc,
      href: localizedUrl(path, loc),
    })),
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "x-default",
      href: localizedUrl(path, "en"),
    },
  ];
}
