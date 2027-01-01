import { isPaidPlan, type BillingPlan } from "../billing.plans";
import { safeJsonParse } from "../utils/json.server";

export type AnnouncementShowOn = "all" | "home" | "product" | "cart";
export type PopupFrequency = "session" | "once" | "always";
export type CustomHtmlPlacement = "top" | "bottom" | "afterAnnouncement";
export type RuleCondition =
  | "cart_total"
  | "cart_quantity"
  | "url_contains"
  | "product_id"
  | "locale"
  | "currency";
export type RuleOperator = "gte" | "lte" | "eq" | "neq" | "contains";
export type RuleFeature =
  | "announcementBar"
  | "progressBar"
  | "cartDrawer"
  | "popup"
  | "stickyCart"
  | "checkoutUpsell";

export type StorefrontRule = {
  id: string;
  feature: RuleFeature;
  condition: RuleCondition;
  operator: RuleOperator;
  value: string;
};

export type AnnouncementBarConfig = {
  enabled: boolean;
  text: string;
  linkText: string;
  linkUrl: string;
  backgroundColor: string;
  textColor: string;
  dismissible: boolean;
  showOn: AnnouncementShowOn;
  translations: Record<string, string>;
};

export type ProgressBarConfig = {
  enabled: boolean;
  targetType: "spend" | "quantity";
  threshold: number;
  message: string;
  achievedMessage: string;
  backgroundColor: string;
  textColor: string;
  showPercentage: boolean;
};

export type CartDrawerConfig = {
  enabled: boolean;
  title: string;
  subtitle: string;
  upsellTitle: string;
  showProgress: boolean;
  progressThreshold: number;
  emptyText: string;
  openOnAdd: boolean;
};

export type CheckoutUpsellConfig = {
  enabled: boolean;
  title: string;
  description: string;
  productIds: string[];
  showInCheckout: boolean;
  showOnThankYou: boolean;
  thankYouTitle: string;
  thankYouDescription: string;
  thankYouProductIds: string[];
};

export type CustomCssConfig = {
  enabled: boolean;
  css: string;
};

export type CustomHtmlConfig = {
  enabled: boolean;
  html: string;
  placement: CustomHtmlPlacement;
};

export type PopupConfig = {
  enabled: boolean;
  title: string;
  body: string;
  buttonText: string;
  buttonUrl: string;
  delaySeconds: number;
  frequency: PopupFrequency;
};

export type StickyCartConfig = {
  enabled: boolean;
  text: string;
  backgroundColor: string;
  textColor: string;
};

export type CustomRulesConfig = {
  enabled: boolean;
  rules: StorefrontRule[];
};

export type MultiCurrencyConfig = {
  enabled: boolean;
};

export type MultiLanguageConfig = {
  enabled: boolean;
  locales: string[];
};

export type StorefrontConfig = {
  announcementBar: AnnouncementBarConfig;
  progressBar: ProgressBarConfig;
  cartDrawer: CartDrawerConfig;
  checkoutUpsell: CheckoutUpsellConfig;
  customCss: CustomCssConfig;
  customHtml: CustomHtmlConfig;
  popup: PopupConfig;
  stickyCart: StickyCartConfig;
  customRules: CustomRulesConfig;
  multiCurrency: MultiCurrencyConfig;
  multiLanguage: MultiLanguageConfig;
};

export function defaultStorefrontConfig(): StorefrontConfig {
  return {
    announcementBar: {
      enabled: false,
      text: "Free shipping on orders over $50",
      linkText: "",
      linkUrl: "",
      backgroundColor: "#121212",
      textColor: "#ffffff",
      dismissible: true,
      showOn: "all",
      translations: {},
    },
    progressBar: {
      enabled: false,
      targetType: "spend",
      threshold: 50,
      message: "Spend {amount} more to unlock {gift}",
      achievedMessage: "Free shipping unlocked",
      backgroundColor: "#f3f4f6",
      textColor: "#111827",
      showPercentage: false,
    },
    cartDrawer: {
      enabled: false,
      title: "Your cart",
      subtitle: "",
      upsellTitle: "Frequently bought together",
      showProgress: true,
      progressThreshold: 50,
      emptyText: "Your cart is empty.",
      openOnAdd: true,
    },
    checkoutUpsell: {
      enabled: false,
      title: "Add a little extra",
      description: "Popular add-ons shoppers love at checkout.",
      productIds: [],
      showInCheckout: true,
      showOnThankYou: true,
      thankYouTitle: "One more thing",
      thankYouDescription: "Complete your order with these favorites.",
      thankYouProductIds: [],
    },
    customCss: {
      enabled: false,
      css: "",
    },
    customHtml: {
      enabled: false,
      html: "",
      placement: "bottom",
    },
    popup: {
      enabled: false,
      title: "Wait! Don't miss this",
      body: "Unlock a special offer before you go.",
      buttonText: "Shop now",
      buttonUrl: "/collections/all",
      delaySeconds: 8,
      frequency: "session",
    },
    stickyCart: {
      enabled: false,
      text: "View cart",
      backgroundColor: "#121212",
      textColor: "#ffffff",
    },
    customRules: {
      enabled: false,
      rules: [],
    },
    multiCurrency: {
      enabled: true,
    },
    multiLanguage: {
      enabled: false,
      locales: ["en"],
    },
  };
}

type UnknownRecord = Record<string, unknown>;

function record(value: unknown): UnknownRecord {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as UnknownRecord)
    : {};
}

function bool(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function text(value: unknown, fallback: string, max = 500): string {
  const raw = typeof value === "string" ? value : value == null ? "" : String(value);
  const trimmed = raw.trim();
  const out = trimmed.slice(0, max);
  return out || fallback;
}

function optionalText(value: unknown, max = 500): string {
  const raw = typeof value === "string" ? value : value == null ? "" : String(value);
  return raw.trim().slice(0, max);
}

function color(value: unknown, fallback: string): string {
  const raw = optionalText(value, 40);
  if (/^#[0-9a-fA-F]{3,8}$/.test(raw)) return raw;
  if (/^(rgb|rgba|hsl|hsla)\([\d\s.,%/+-]+\)$/i.test(raw)) return raw;
  return fallback;
}

function hasControlChars(value: string): boolean {
  for (let i = 0; i < value.length; i += 1) {
    if (value.charCodeAt(i) < 0x20) return true;
  }
  return false;
}

function stripControlAndWhitespace(value: string): string {
  let out = "";
  for (let i = 0; i < value.length; i += 1) {
    if (value.charCodeAt(i) > 0x20) out += value[i];
  }
  return out;
}

function safeUrl(value: unknown): string {
  const raw = optionalText(value, 500);
  if (!raw) return "";
  // Reject quotes/control characters so URLs cannot break out of HTML attributes.
  if (hasControlChars(raw) || /["'<>]/.test(raw)) return "";
  if (raw.startsWith("#")) return raw;
  if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
  if (/^(https?:|mailto:|tel:)/i.test(raw)) return raw;
  return "";
}

function decodeHtmlEntities(value: string): string {
  const codePoint = (hex: string | undefined, dec: string | undefined) => {
    const parsed = hex ? parseInt(hex, 16) : parseInt(dec ?? "", 10);
    return parsed > 0 && parsed <= 0x10ffff ? String.fromCodePoint(parsed) : "";
  };
  return value
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex: string) => codePoint(hex, undefined))
    .replace(/&#(\d+);?/g, (_, dec: string) => codePoint(undefined, dec))
    .replace(/&colon;/gi, ":")
    .replace(/&(tab|newline);/gi, "");
}

function isSafeHtmlUri(value: string): boolean {
  // Strip whitespace/control chars the same way browsers do before checking schemes.
  const normalized = stripControlAndWhitespace(decodeHtmlEntities(value)).toLowerCase();
  if (!normalized) return true;
  if (normalized.startsWith("#")) return true;
  if (normalized.startsWith("/")) return !normalized.startsWith("//");
  return /^(https?:|mailto:|tel:)/.test(normalized);
}

function sanitizeHtml(input: string): string {
  let html = input
    .replace(/<\s*(script|iframe|object|embed|link|meta|style|base|svg|math|form)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|iframe|object|embed|link|meta|style|base|svg|math|form)\b[^>]*\/?>/gi, "")
    .replace(/<\s*\/\s*form\s*>/gi, "")
    // Browsers treat "/" as an attribute separator too (e.g. <img/onerror=...>).
    .replace(/[\s/]+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/[\s/]+srcdoc\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
  html = html.replace(
    /\s(href|src|xlink:href|action|formaction)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi,
    (match, attr: string, dq?: string, sq?: string, bare?: string) => {
      const value = dq ?? sq ?? bare ?? "";
      return isSafeHtmlUri(value) ? match : ` ${attr}=""`;
    },
  );
  return html.trim().slice(0, 12000);
}

function sanitizeCss(input: string): string {
  return input
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(/@import\b[^;]*;?/gi, "")
    .replace(/expression\s*\(/gi, "")
    .replace(/javascript\s*:/gi, "")
    .trim()
    .slice(0, 12000);
}

function sanitizeRule(value: unknown, index: number): StorefrontRule | null {
  const item = record(value);
  const features: RuleFeature[] = [
    "announcementBar",
    "progressBar",
    "cartDrawer",
    "popup",
    "stickyCart",
    "checkoutUpsell",
  ];
  const conditions: RuleCondition[] = [
    "cart_total",
    "cart_quantity",
    "url_contains",
    "product_id",
    "locale",
    "currency",
  ];
  const operators: RuleOperator[] = ["gte", "lte", "eq", "neq", "contains"];
  const feature = String(item.feature ?? "") as RuleFeature;
  const condition = String(item.condition ?? "") as RuleCondition;
  const operator = String(item.operator ?? "") as RuleOperator;
  const ruleValue = optionalText(item.value, 200);
  if (
    !features.includes(feature) ||
    !conditions.includes(condition) ||
    !operators.includes(operator) ||
    !ruleValue
  ) {
    return null;
  }
  return {
    id: optionalText(item.id, 60) || `rule-${index + 1}`,
    feature,
    condition,
    operator,
    value: ruleValue,
  };
}

function productGidList(value: unknown, max = 24): string[] {
  const raw = Array.isArray(value) ? value : [];
  const out: string[] = [];
  for (const entry of raw) {
    const id = optionalText(entry, 120);
    if (!/^gid:\/\/shopify\/Product\/\d+$/.test(id)) continue;
    if (out.includes(id)) continue;
    out.push(id);
    if (out.length >= max) break;
  }
  return out;
}

function sanitizeTranslations(value: unknown): Record<string, string> {
  const item = record(value);
  const out: Record<string, string> = {};
  for (const [key, raw] of Object.entries(item)) {
    const locale = key.trim().slice(0, 16).replace(/[^a-zA-Z-]/g, "");
    const translated = optionalText(raw, 300);
    if (locale && translated) out[locale] = translated;
  }
  return out;
}

export function sanitizeStorefrontConfig(input: unknown): StorefrontConfig {
  const defaults = defaultStorefrontConfig();
  const root = record(input);
  const bar = record(root.announcementBar);
  const progress = record(root.progressBar);
  const drawer = record(root.cartDrawer);
  const checkout = record(root.checkoutUpsell);
  const css = record(root.customCss);
  const html = record(root.customHtml);
  const popup = record(root.popup);
  const sticky = record(root.stickyCart);
  const rules = record(root.customRules);
  const currency = record(root.multiCurrency);
  const language = record(root.multiLanguage);

  const showOnValues: AnnouncementShowOn[] = ["all", "home", "product", "cart"];
  const showOn = showOnValues.includes(bar.showOn as AnnouncementShowOn)
    ? (bar.showOn as AnnouncementShowOn)
    : "all";
  const placementValues: CustomHtmlPlacement[] = ["top", "bottom", "afterAnnouncement"];
  const htmlPlacement = placementValues.includes(html.placement as CustomHtmlPlacement)
    ? (html.placement as CustomHtmlPlacement)
    : "bottom";
  const frequencyValues: PopupFrequency[] = ["session", "once", "always"];
  const frequency = frequencyValues.includes(popup.frequency as PopupFrequency)
    ? (popup.frequency as PopupFrequency)
    : "session";
  const rawRules = Array.isArray(rules.rules) ? rules.rules : [];
  const sanitizedRules = rawRules
    .slice(0, 40)
    .map((rule, index) => sanitizeRule(rule, index))
    .filter((rule): rule is StorefrontRule => Boolean(rule));
  const rawLocales = Array.isArray(language.locales) ? language.locales : [];
  const locales = [
    ...new Set(
      rawLocales
        .map((entry) => optionalText(entry, 16).replace(/[^a-zA-Z-]/g, ""))
        .filter(Boolean),
    ),
  ].slice(0, 20);

  const threshold = Number(progress.threshold);
  const drawerThreshold = Number(drawer.progressThreshold);
  const delay = Number(popup.delaySeconds);

  return {
    announcementBar: {
      enabled: bool(bar.enabled, defaults.announcementBar.enabled),
      text: text(bar.text, defaults.announcementBar.text, 300),
      linkText: optionalText(bar.linkText, 60),
      linkUrl: safeUrl(bar.linkUrl),
      backgroundColor: color(bar.backgroundColor, defaults.announcementBar.backgroundColor),
      textColor: color(bar.textColor, defaults.announcementBar.textColor),
      dismissible: bool(bar.dismissible, true),
      showOn,
      translations: sanitizeTranslations(bar.translations),
    },
    progressBar: {
      enabled: bool(progress.enabled, defaults.progressBar.enabled),
      targetType: progress.targetType === "quantity" ? "quantity" : "spend",
      threshold:
        Number.isFinite(threshold) && threshold > 0
          ? Math.min(1_000_000, threshold)
          : defaults.progressBar.threshold,
      message: text(progress.message, defaults.progressBar.message, 200),
      achievedMessage: text(
        progress.achievedMessage,
        defaults.progressBar.achievedMessage,
        200,
      ),
      backgroundColor: color(progress.backgroundColor, defaults.progressBar.backgroundColor),
      textColor: color(progress.textColor, defaults.progressBar.textColor),
      showPercentage: bool(progress.showPercentage, false),
    },
    cartDrawer: {
      enabled: bool(drawer.enabled, defaults.cartDrawer.enabled),
      title: text(drawer.title, defaults.cartDrawer.title, 80),
      subtitle: optionalText(drawer.subtitle, 160),
      upsellTitle: text(drawer.upsellTitle, defaults.cartDrawer.upsellTitle, 80),
      showProgress: bool(drawer.showProgress, true),
      progressThreshold:
        Number.isFinite(drawerThreshold) && drawerThreshold > 0
          ? Math.min(1_000_000, drawerThreshold)
          : defaults.cartDrawer.progressThreshold,
      emptyText: text(drawer.emptyText, defaults.cartDrawer.emptyText, 160),
      openOnAdd: bool(drawer.openOnAdd, true),
    },
    checkoutUpsell: {
      enabled: bool(checkout.enabled, defaults.checkoutUpsell.enabled),
      title: text(checkout.title, defaults.checkoutUpsell.title, 80),
      description: optionalText(checkout.description, 240),
      productIds: productGidList(checkout.productIds),
      showInCheckout: bool(checkout.showInCheckout, true),
      showOnThankYou: bool(checkout.showOnThankYou, true),
      thankYouTitle: text(checkout.thankYouTitle, defaults.checkoutUpsell.thankYouTitle, 80),
      thankYouDescription: optionalText(checkout.thankYouDescription, 240),
      thankYouProductIds: productGidList(checkout.thankYouProductIds),
    },
    customCss: {
      enabled: bool(css.enabled, false),
      css: sanitizeCss(typeof css.css === "string" ? css.css : ""),
    },
    customHtml: {
      enabled: bool(html.enabled, false),
      html: sanitizeHtml(typeof html.html === "string" ? html.html : ""),
      placement: htmlPlacement,
    },
    popup: {
      enabled: bool(popup.enabled, defaults.popup.enabled),
      title: text(popup.title, defaults.popup.title, 100),
      body: text(popup.body, defaults.popup.body, 300),
      buttonText: text(popup.buttonText, defaults.popup.buttonText, 40),
      buttonUrl: safeUrl(popup.buttonUrl) || "/collections/all",
      delaySeconds:
        Number.isFinite(delay) && delay >= 0
          ? Math.min(120, Math.floor(delay))
          : defaults.popup.delaySeconds,
      frequency,
    },
    stickyCart: {
      enabled: bool(sticky.enabled, defaults.stickyCart.enabled),
      text: text(sticky.text, defaults.stickyCart.text, 60),
      backgroundColor: color(sticky.backgroundColor, defaults.stickyCart.backgroundColor),
      textColor: color(sticky.textColor, defaults.stickyCart.textColor),
    },
    customRules: {
      enabled: bool(rules.enabled, false),
      rules: sanitizedRules,
    },
    multiCurrency: {
      enabled: bool(currency.enabled, defaults.multiCurrency.enabled),
    },
    multiLanguage: {
      enabled: bool(language.enabled, defaults.multiLanguage.enabled),
      locales: locales.length > 0 ? locales : defaults.multiLanguage.locales,
    },
  };
}

export function parseStorefrontConfig(raw: unknown): StorefrontConfig {
  if (typeof raw === "string") {
    return sanitizeStorefrontConfig(safeJsonParse<unknown>(raw, {}));
  }
  return sanitizeStorefrontConfig(raw ?? {});
}

/** Strip every Pro-only surface when the shop is not on a paid plan. */
export function gateStorefrontConfigForPlan(
  config: StorefrontConfig,
  plan: BillingPlan,
): StorefrontConfig {
  if (isPaidPlan(plan)) return config;
  const empty = defaultStorefrontConfig();
  return {
    ...empty,
    announcementBar: { ...empty.announcementBar, enabled: false },
    progressBar: { ...empty.progressBar, enabled: false },
    cartDrawer: { ...empty.cartDrawer, enabled: false },
    checkoutUpsell: { ...empty.checkoutUpsell, enabled: false, productIds: [], thankYouProductIds: [] },
    customCss: { enabled: false, css: "" },
    customHtml: { enabled: false, html: "", placement: "bottom" },
    popup: { ...empty.popup, enabled: false },
    stickyCart: { ...empty.stickyCart, enabled: false },
    customRules: { enabled: false, rules: [] },
    multiCurrency: { enabled: false },
    multiLanguage: { enabled: false, locales: [] },
  };
}

/** Runtime payload served to the storefront app proxy. */
export function storefrontProxyPayload(
  config: StorefrontConfig,
  plan: BillingPlan,
) {
  const gated = gateStorefrontConfigForPlan(config, plan);
  return {
    plan: isPaidPlan(plan) ? "pro" : "free",
    config: gated,
  };
}
