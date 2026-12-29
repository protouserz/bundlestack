import { describe, expect, it } from "vitest";
import {
  interpolate,
  isRtlLocale,
  negotiateLocale,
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
});

describe("translate", () => {
  it("interpolates placeholders", () => {
    expect(interpolate("Buy {qty}", { qty: 2 })).toBe("Buy 2");
  });

  it("uses Spanish catalog strings for nav and storefront copy", () => {
    expect(t("es", "nav.offers")).toBe("Ofertas");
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
    expect(t("es", "billing.proF1")).toBe("Atención al cliente por correo");
    expect(t("es", "health.syncDiscounts")).toBe("Sincronizar descuentos");
    expect(t("es", "offers.dangerBody")).not.toMatch(/Permanently delete/);
  });

  it("translates the full admin catalog in Simplified Chinese", () => {
    expect(t("zh-CN", "nav.offers")).toBe("优惠");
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
