import { describe, expect, it } from "vitest";
import {
  interpolate,
  isRtlLocale,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  localeCookie,
  localeFromCookie,
  localeFromRequest,
  negotiateLocale,
  parseLocale,
  RTL_LOCALES,
  SUPPORTED_LOCALES,
  t,
} from "./index";
import {
  overlayCopy,
  tierBadgeCopy,
  tierLabelCopy,
  widgetHeadingCopy,
} from "./storefrontCopy";

describe("locale negotiation", () => {
  it("maps Shopify iframe locales onto listing languages", () => {
    expect(negotiateLocale("es")).toBe("es");
    expect(negotiateLocale("es-MX")).toBe("es");
    expect(negotiateLocale("zh-CN")).toBe("zh-CN");
    expect(negotiateLocale("zh-Hans")).toBe("zh-CN");
    expect(negotiateLocale("zh_TW")).toBe("zh-TW");
    expect(negotiateLocale("pt-BR")).toBe("pt-BR");
    expect(negotiateLocale("pt-PT")).toBe("pt-PT");
    expect(negotiateLocale("nb")).toBe("nb");
    expect(negotiateLocale("no")).toBe("nb");
    expect(negotiateLocale("en")).toBe("en");
    expect(negotiateLocale("ru")).toBe("ru");
    expect(negotiateLocale("ru-RU")).toBe("ru");
  });

  it("round-trips every supported locale and RTL direction", () => {
    for (const locale of SUPPORTED_LOCALES) {
      expect(negotiateLocale(locale), locale).toBe(locale);
      expect(negotiateLocale(locale.toUpperCase()), locale).toBe(locale);
      expect(isRtlLocale(locale), locale).toBe(RTL_LOCALES.has(locale));
    }
  });

  it("parses locale details and rejects unknown values", () => {
    expect(parseLocale("pt_br")).toBe("pt-BR");
    expect(parseLocale("zh-Hans")).toBe("zh-CN");
    expect(parseLocale("nonsense")).toBeNull();
    expect(parseLocale("")).toBeNull();
    expect(parseLocale(null)).toBeNull();
  });
});

describe("locale persistence", () => {
  it("serializes a long-lived cookie for the selected locale", () => {
    const header = localeCookie("de");
    expect(header).toContain(`${LOCALE_COOKIE}=de`);
    expect(header).toContain("Path=/");
    expect(header).toContain("SameSite=Lax");
    expect(header).toContain(`Max-Age=${LOCALE_COOKIE_MAX_AGE}`);
    expect(LOCALE_COOKIE_MAX_AGE).toBe(31536000);
  });

  it("reads and validates the locale cookie", () => {
    expect(localeFromCookie(`${LOCALE_COOKIE}=fr`)).toBe("fr");
    expect(localeFromCookie(`theme=dark; ${LOCALE_COOKIE}=pt-BR; x=1`)).toBe(
      "pt-BR",
    );
    expect(localeFromCookie(`${LOCALE_COOKIE}=${encodeURIComponent("zh-TW")}`)).toBe(
      "zh-TW",
    );
    expect(localeFromCookie(`${LOCALE_COOKIE}=bogus`)).toBeNull();
    expect(localeFromCookie("other=de")).toBeNull();
    expect(localeFromCookie(null)).toBeNull();
  });

  it("prefers query over cookie over Accept-Language", () => {
    const request = (url: string, headers: Record<string, string>) =>
      new Request(url, { headers });

    expect(
      localeFromRequest(
        request("https://example.com/", {
          cookie: `${LOCALE_COOKIE}=fr`,
          "accept-language": "de-DE,de;q=0.9",
        }),
      ),
    ).toBe("fr");

    expect(
      localeFromRequest(
        request("https://example.com/?locale=ja", {
          cookie: `${LOCALE_COOKIE}=fr`,
          "accept-language": "de-DE,de;q=0.9",
        }),
      ),
    ).toBe("ja");

    expect(
      localeFromRequest(
        request("https://example.com/", { "accept-language": "de-DE,de;q=0.9" }),
      ),
    ).toBe("de");

    expect(
      localeFromRequest(
        request("https://example.com/", {
          cookie: `${LOCALE_COOKIE}=fr`,
          "accept-language": "de-DE,de;q=0.9",
        }),
        { useCookie: false },
      ),
    ).toBe("de");

    expect(
      localeFromRequest(
        request("https://example.com/", {
          cookie: `${LOCALE_COOKIE}=bogus`,
          "accept-language": "xx-YY, es-MX;q=0.8",
        }),
      ),
    ).toBe("es");
  });
});

describe("translate", () => {
  it("interpolates placeholders", () => {
    expect(interpolate("Buy {qty}", { qty: 2 })).toBe("Buy 2");
  });

  it("uses Spanish catalog strings for nav and storefront copy", () => {
    expect(t("es", "nav.offers")).toBe("Ofertas");
    expect(t("es", "nav.connect")).toBe("Conectar");
    expect(t("es", "storefront.heading")).toBe("Compra más, ahorra más");
    expect(t("es", "storefront.buyGetFree", { buy: 1, get: 1 })).toBe(
      "Compra 1 y llévate 1 gratis",
    );
  });

  it("translates default dashboard preview labels in Spanish", () => {
    const tes = (
      key: Parameters<typeof t>[1],
      vars?: Record<string, string | number>,
    ) => t("es", key, vars);
    const tiers = [
      { minQty: 2, discountType: "percentage" as const, discountValue: 10, label: "Save 10%" },
      { minQty: 3, discountType: "percentage" as const, discountValue: 15, label: "Save 15%" },
    ];

    expect(widgetHeadingCopy("Buy more, save more", tes)).toBe(
      "Compra más, ahorra más",
    );
    expect(overlayCopy({ offerType: "quantity_break", tiers }, tes)).toBe(
      "Compra 2, ahorra 10%",
    );
    expect(tierLabelCopy(tiers[0], "quantity_break", tes)).toBe("Compra 2");
    expect(tierBadgeCopy(tiers[0], "quantity_break", tes)).toBe("Ahorra 10%");
  });

  it("translates the full admin catalog in Lithuanian", () => {
    expect(t("lt", "offers.dangerBody")).toMatch(/Visam laikui ištrinti/);
    expect(t("lt", "offers.dangerBody")).not.toMatch(/Permanently delete/);
  });

  it("translates danger-zone copy in every listing language", () => {
    const locales = [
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
    ] as const;
    for (const locale of locales) {
      expect(t(locale, "offers.dangerBody")).not.toMatch(/Permanently delete/);
      expect(t(locale, "common.save")).not.toBe("Save");
    }
  });

  it("translates the full admin catalog in Spanish", () => {
    expect(t("es", "offers.dangerBody")).toMatch(/Elimina esta oferta/);
    expect(t("es", "coupons.create")).toBe("Crear cupón");
    expect(t("es", "billing.proF1")).toBe(
      "Cajón del carrito, barra de anuncios, ventanas emergentes y CSS/HTML personalizados",
    );
    expect(t("es", "health.syncDiscounts")).toBe("Sincronizar descuentos");
    expect(t("es", "offers.dangerBody")).not.toMatch(/Permanently delete/);
  });

  it("marks MCP connections as Pro-only in every locale", () => {
    expect(t("en", "connect.planNote")).toMatch(/Pro plan/);
    for (const locale of SUPPORTED_LOCALES) {
      expect(t(locale, "connect.proRequired"), locale).not.toBe("");
      if (locale !== "en") {
        expect(t(locale, "connect.proRequired"), locale).not.toBe(
          t("en", "connect.proRequired"),
        );
      }
    }
  });

  it("translates the full admin catalog in Simplified Chinese", () => {
    expect(t("zh-CN", "nav.offers")).toBe("优惠");
    expect(t("zh-CN", "nav.connect")).toBe("连接");
    expect(t("zh-CN", "connect.title")).toBe("连接 AI 助手");
    expect(t("zh-CN", "widget.layoutRow")).toBe("横向排列");
    expect(t("zh-CN", "widget.layoutWrap")).toBe("横向换行");
    expect(t("zh-CN", "widget.placementAfterPrice")).toBe(
      "价格下方、加入购物车上方",
    );
    expect(t("zh-CN", "offers.tiersSection")).toBe("数量档位");
    expect(t("zh-CN", "billing.title")).toBe("账单与卸载");
    expect(t("zh-CN", "support.title")).toBe("支持");
    expect(t("zh-CN", "offers.dangerBody")).not.toMatch(/Permanently delete/);
  });
});
