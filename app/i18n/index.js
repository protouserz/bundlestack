import { en } from "./en";
import { catalogs } from "./catalogs";

export const SUPPORTED_LOCALES = [
  "en",
  "ar",
  "bg",
  "cs",
  "da",
  "de",
  "el",
  "es",
  "fi",
  "fr",
  "he",
  "hi",
  "hr",
  "hu",
  "id",
  "it",
  "ja",
  "ko",
  "lt",
  "ms",
  "nb",
  "nl",
  "pl",
  "pt-BR",
  "pt-PT",
  "ro",
  "ru",
  "sk",
  "sl",
  "sv",
  "th",
  "tr",
  "ur",
  "vi",
  "zh-CN",
  "zh-TW",
];
export const RTL_LOCALES = new Set(["ar", "he", "ur"]);

export function isRtlLocale(locale) {
  return RTL_LOCALES.has(negotiateLocale(locale));
}

const ALIASES = {
  en: "en",
  "en-us": "en",
  "en-gb": "en",
  es: "es",
  "es-es": "es",
  "es-mx": "es",
  "es-419": "es",
  fr: "fr",
  "fr-fr": "fr",
  "fr-ca": "fr",
  de: "de",
  "de-de": "de",
  it: "it",
  ja: "ja",
  ko: "ko",
  nl: "nl",
  da: "da",
  sv: "sv",
  fi: "fi",
  pl: "pl",
  cs: "cs",
  sk: "sk",
  sl: "sl",
  hr: "hr",
  hu: "hu",
  ro: "ro",
  ru: "ru",
  "ru-ru": "ru",
  bg: "bg",
  el: "el",
  tr: "tr",
  ar: "ar",
  he: "he",
  hi: "hi",
  ur: "ur",
  th: "th",
  vi: "vi",
  id: "id",
  ms: "ms",
  lt: "lt",
  nb: "nb",
  no: "nb",
  nn: "nb",
  "pt-br": "pt-BR",
  "pt-pt": "pt-PT",
  pt: "pt-BR",
  "zh-cn": "zh-CN",
  "zh-hans": "zh-CN",
  zh: "zh-CN",
  "zh-tw": "zh-TW",
  "zh-hant": "zh-TW",
};

export const LOCALE_COOKIE = "bundlestack_locale";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function localeCookie(locale) {
  return `${LOCALE_COOKIE}=${encodeURIComponent(locale)}; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax`;
}

export function parseLocale(raw) {
  const value = String(raw || "")
    .trim()
    .replace(/_/g, "-")
    .toLowerCase();

  if (!value) return null;
  if (ALIASES[value]) return ALIASES[value];
  const prefix = value.split("-")[0] ?? "";

  return ALIASES[prefix] ?? null;
}

export function localeFromCookie(cookieHeader) {
  if (!cookieHeader) return null;

  for (const part of cookieHeader.split(";")) {
    const separator = part.indexOf("=");

    if (separator === -1) continue;
    const name = part.slice(0, separator).trim();

    if (name !== LOCALE_COOKIE) continue;
    const raw = part.slice(separator + 1).trim();
    let decoded = raw;

    try {
      decoded = decodeURIComponent(raw);
    } catch {
      decoded = raw;
    }

    return parseLocale(decoded);
  }

  return null;
}

export function localeFromRequest(request, options = {}) {
  const url = new URL(request.url);
  const fromQuery =
    url.searchParams.get("locale") || url.searchParams.get("lang");

  if (fromQuery) return negotiateLocale(fromQuery);

  if (options.useCookie !== false) {
    const fromCookie = localeFromCookie(request.headers.get("cookie"));

    if (fromCookie) return fromCookie;
  }

  const header = request.headers.get("accept-language");

  if (header) {
    for (const entry of header.split(",")) {
      const fromHeader = parseLocale(entry.split(";")[0]);

      if (fromHeader) return fromHeader;
    }
  }

  return "en";
}

export function negotiateLocale(raw) {
  return parseLocale(raw) ?? "en";
}

export function toBcp47(locale) {
  return locale;
}

export function interpolate(template, vars) {
  if (!vars) return template;
  let result = template;

  for (const [key, value] of Object.entries(vars)) {
    result = result.split(`{${key}}`).join(String(value));
  }

  return result;
}

export function messagesFor(locale) {
  if (locale === "en") return en;
  const extra = catalogs[locale];

  if (!extra) return en;

  return { ...en, ...extra };
}

export function t(localeOrMessages, key, vars) {
  const messages =
    typeof localeOrMessages === "string"
      ? messagesFor(localeOrMessages)
      : localeOrMessages;

  return interpolate(messages[key] ?? en[key] ?? key, vars);
}

export function plural(localeOrMessages, key, count, vars) {
  const otherKey = `${key}_other`;
  const chosen = count === 1 ? key : otherKey in en ? otherKey : key;

  return t(localeOrMessages, chosen, { count, ...vars });
}

export { en };
