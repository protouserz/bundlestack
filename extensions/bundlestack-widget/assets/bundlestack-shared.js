// Shared storefront fetch cache — loaded before badge/widget/overlay scripts.
// Dedupes identical app-proxy GETs when multiple BundleStack assets run on one page.
(function (global) {
  function solidColor(value) {
    if (!value || value === "transparent" || value === "rgba(0, 0, 0, 0)") {
      return "";
    }
    return value;
  }

  function varColor(el, names) {
    if (!el) return "";
    var cs = getComputedStyle(el);
    for (var i = 0; i < names.length; i++) {
      var raw = cs.getPropertyValue(names[i]).trim();
      if (!raw) continue;
      if (/^[\d.]/.test(raw)) {
        var inner = raw.indexOf(",") >= 0 ? raw : raw.replace(/\s+/g, ", ");
        return "rgb(" + inner + ")";
      }
      if (raw !== "transparent") return raw;
    }
    return "";
  }

  function sampleThemeColors(root) {
    var host =
      document.querySelector(".color-scheme-1, .gradient") || document.body;
    var accent = varColor(host, [
      "--color-button",
      "--color-base-accent-1",
      "--color-primary",
    ]);
    var btn =
      document.querySelector(".shopify-payment-button__button--unbranded") ||
      document.querySelector(".shopify-payment-button__button") ||
      document.querySelector('form[action*="/cart/add"] button[name="add"]') ||
      document.querySelector(".product-form__submit");
    if ((!accent || accent === "rgb(255, 255, 255)") && btn) {
      var buttonStyles = getComputedStyle(btn);
      accent =
        solidColor(buttonStyles.backgroundColor) ||
        solidColor(buttonStyles.color);
    }
    var text =
      varColor(host, ["--color-foreground", "--color-base-text"]) ||
      solidColor(getComputedStyle(host).color);
    var surface =
      varColor(host, ["--color-background", "--color-base-background-1"]) ||
      solidColor(getComputedStyle(root.parentElement || host).backgroundColor) ||
      solidColor(getComputedStyle(host).backgroundColor);
    return {
      accent: accent,
      text: text,
      surface: surface,
      soft:
        accent && surface
          ? "color-mix(in srgb, " + accent + " 14%, " + surface + ")"
          : "",
    };
  }

  function isThemeLook(look) {
    return look && (look.matchTheme === true || look.matchTheme === "true");
  }

  function productRoot(root) {
    return (
      root.closest("product-info") ||
      root.closest(".product") ||
      document
    );
  }

  function isVisible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var rect = el.getBoundingClientRect();
    if (rect.width <= 0 && rect.height <= 0) return false;
    var style = getComputedStyle(el);
    return style.display !== "none" && style.visibility !== "hidden";
  }

  function findPrice(root) {
    var ctx = productRoot(root);
    var selectors = [
      ".price",
      ".product__price",
      ".product-price",
      '[id^="price-"]',
    ];
    for (var i = 0; i < selectors.length; i++) {
      var match = ctx.querySelector(selectors[i]);
      if (match) return match;
    }
    // Custom themes (for example a product builder card) often render price
    // rows inside generic blocks. Use the last visible row nearest the buy box.
    var rows = ctx.querySelectorAll(".qkb-builder-price-row");
    var last = null;
    for (var j = 0; j < rows.length; j++) {
      if (isVisible(rows[j])) last = rows[j];
    }
    return last || rows[0] || null;
  }

  function findAddButton(root) {
    var ctx = productRoot(root);
    var form =
      ctx.querySelector("product-form form") ||
      ctx.querySelector('form[action*="/cart/add"]') ||
      document.querySelector('form[action*="/cart/add"]');
    if (!form) return null;
    return (
      form.querySelector('[name="add"]') ||
      form.querySelector(".product-form__submit") ||
      form.querySelector('button[type="submit"]')
    );
  }

  function placeWidget(root, placement) {
    if (!root || !placement || placement === "theme") return;
    if (placement === "after_price") {
      var price = findPrice(root);
      if (price && price.parentNode) {
        var node = price;
        if (price.matches && price.matches(".qkb-builder-price-row")) {
          // Keep the widget full-width under the price + tax block rather than
          // dropping it inside a nested flex/grid row.
          var priceBlock = price.closest(".qkb-block");
          if (priceBlock) node = priceBlock;
        } else {
          var parent = price.parentElement;
          if (
            parent &&
            /price/i.test((parent.className || "") + " " + (parent.id || ""))
          ) {
            node = parent;
          }
        }
        if (node.parentNode && node.nextSibling !== root) {
          node.parentNode.insertBefore(root, node.nextSibling);
        }
        return;
      }
    }
    var add = findAddButton(root);
    if (add && add.parentNode) {
      var anchor = add;
      var addParent = add.parentElement;
      if (
        addParent &&
        addParent.matches &&
        addParent.matches(".qkb-builder-actions")
      ) {
        // Insert above the two-button grid so the widget spans the card width.
        anchor = addParent;
      }
      if (anchor.parentNode && anchor.previousSibling !== root) {
        anchor.parentNode.insertBefore(root, anchor);
      }
    }
  }

  global.__bundlestackApplyLook = function (root, look) {
    if (!root || !look) return;
    var layout = look.layout;
    if (layout !== "row" && layout !== "wrap") {
      layout = root.getAttribute("data-layout") || layout || "stack";
    }
    root.classList.toggle("bundlestack-widget--row", layout === "row");
    root.classList.toggle("bundlestack-widget--wrap", layout === "wrap");
    root.classList.toggle(
      "bundlestack-widget--mix-detailed",
      look.mixStyle === "detailed",
    );
    var placement =
      look.placement && look.placement !== "theme"
        ? look.placement
        : root.getAttribute("data-placement") || look.placement || "theme";
    placeWidget(root, placement);
    var title = root.querySelector(".bundlestack-widget__title");
    if (
      title &&
      look.heading &&
      look.heading !== "Buy more, save more"
    ) {
      title.textContent = look.heading;
    }
    var group = root.querySelector(".bundlestack-widget__tiers");
    if (group && look.heading) group.setAttribute("aria-label", look.heading);

    if (isThemeLook(look)) {
      var theme = sampleThemeColors(root);
      var text = theme.text || look.textColor;
      var surface = theme.surface || look.background;
      var accent = theme.accent || look.accent;
      var soft = theme.soft || look.selectedBackground;
      if (text) root.style.setProperty("--bs-navy", text);
      if (surface) root.style.setProperty("--bs-surface", surface);
      if (accent) {
        root.style.setProperty("--bs-emerald", accent);
        root.style.setProperty("--bs-emerald-border", accent);
      }
      if (soft) root.style.setProperty("--bs-emerald-soft", soft);
      return;
    }

    if (look.textColor) root.style.setProperty("--bs-navy", look.textColor);
    if (look.background) root.style.setProperty("--bs-surface", look.background);
    if (look.accent) {
      root.style.setProperty("--bs-emerald", look.accent);
      root.style.setProperty("--bs-emerald-border", look.accent);
    }
    if (look.selectedBackground) {
      root.style.setProperty("--bs-emerald-soft", look.selectedBackground);
    }
  };

  function decodeHtml(value) {
    if (!value || value.indexOf("&") < 0) return value;
    var el = document.createElement("textarea");
    el.innerHTML = value;
    return el.value;
  }

  global.__bsT = function (key, vars) {
    var fallback = {
      heading: "Buy more, save more",
      buy: "Buy {qty}",
      buyGetFree: "Buy {buy} get {get} free",
      buySave: "Buy {qty}, save {saving}",
      buyMoreUpTo: "Buy more, save up to {saving}",
      savePercent: "Save {value}%",
      saveAmount: "Save {value}",
      each: "each",
      free: "Free",
      clear: "Clear selection",
      preview: "Preview the live store.",
      viewOffers: "View volume discount offers",
      mixMatch: "Mix & match",
      collection: "Collection",
      mixHint: "Mix and match any {count} items. Choose a product for each piece.",
      piece: "Piece {n}",
      addMix: "Add mix to cart",
      mixEmpty: "Choose an available product for each piece.",
      mixError: "Could not add this mix. Try again.",
      youSave: "You save {amount}",
      bundleTotal: "Bundle total",
      freeGift: "Free gift",
      cartTitle: "Frequently bought together",
      cartAdd: "Add",
    };
    var s = decodeHtml(
      (global.__bsI18n && global.__bsI18n[key]) || fallback[key] || "",
    );
    if (vars) {
      for (var k in vars) {
        if (Object.prototype.hasOwnProperty.call(vars, k)) {
          s = s.split("{" + k + "}").join(String(vars[k]));
        }
      }
    }
    return s;
  };

  if (global.__bundlestackFetchJson) return;

  var cache = Object.create(null);

  function revealPendingWidgets() {
    document.querySelectorAll(".bundlestack-widget--pending").forEach(function (root) {
      if (!root.querySelector(".bundlestack-widget__loading")) {
        var loading = document.createElement("div");
        loading.className = "bundlestack-widget__loading";
        loading.setAttribute("role", "status");
        loading.innerHTML =
          '<span class="bundlestack-widget__spinner" aria-hidden="true"></span>';
        root.insertBefore(loading, root.firstChild);
      }
      root.classList.remove("bundlestack-widget--hidden");
      root.hidden = false;
      root.removeAttribute("hidden");
      root.style.removeProperty("display");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", revealPendingWidgets);
  } else {
    revealPendingWidgets();
  }

  global.__bundlestackFetchJson = function (url, options) {
    if (cache[url]) return cache[url];

    var promise = fetch(url, options || {})
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .catch(function (err) {
        delete cache[url];
        throw err;
      });

    cache[url] = promise;
    return promise;
  };
})(typeof window !== "undefined" ? window : this);
