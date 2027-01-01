import { describe, expect, it } from "vitest";
import {
  defaultStorefrontConfig,
  gateStorefrontConfigForPlan,
  sanitizeStorefrontConfig,
} from "./storefront-config";

describe("storefront config gating", () => {
  it("strips every Pro storefront surface on the Free plan", () => {
    const config = defaultStorefrontConfig();
    config.announcementBar.enabled = true;
    config.cartDrawer.enabled = true;
    config.checkoutUpsell.enabled = true;
    config.checkoutUpsell.productIds = ["gid://shopify/Product/1"];
    config.customCss = { enabled: true, css: "body{color:red}" };
    config.customHtml = { enabled: true, html: "<b>hi</b>", placement: "top" };
    config.popup.enabled = true;
    config.stickyCart.enabled = true;
    config.customRules.enabled = true;
    config.customRules.rules = [
      {
        id: "r1",
        feature: "cartDrawer",
        condition: "cart_total",
        operator: "gte",
        value: "50",
      },
    ];

    const gated = gateStorefrontConfigForPlan(config, "free");
    expect(gated.announcementBar.enabled).toBe(false);
    expect(gated.cartDrawer.enabled).toBe(false);
    expect(gated.checkoutUpsell.enabled).toBe(false);
    expect(gated.checkoutUpsell.productIds).toEqual([]);
    expect(gated.customCss).toEqual({ enabled: false, css: "" });
    expect(gated.customHtml).toEqual({ enabled: false, html: "", placement: "bottom" });
    expect(gated.popup.enabled).toBe(false);
    expect(gated.stickyCart.enabled).toBe(false);
    expect(gated.customRules.rules).toEqual([]);
  });

  it("keeps Pro storefront config on the Pro plan and sanitizes unsafe markup", () => {
    const config = sanitizeStorefrontConfig({
      customHtml: {
        enabled: true,
        html: '<script>alert(1)</script><p onclick="x()">Hello</p>',
        placement: "top",
      },
      customCss: { enabled: true, css: "body{color:red}" },
    });
    expect(config.customHtml.html).not.toContain("<script");
    expect(config.customHtml.html).not.toContain("onclick");
    expect(config.customHtml.html).toContain("Hello");

    const gated = gateStorefrontConfigForPlan(config, "pro");
    expect(gated.customHtml.enabled).toBe(true);
    expect(gated.customCss.enabled).toBe(true);
  });
});
