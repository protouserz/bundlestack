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

  function parseCssColor(value) {
    if (!value) return null;
    var v = String(value).trim().toLowerCase();
    if (
      !v ||
      v === "transparent" ||
      v === "none" ||
      v === "inherit" ||
      v === "currentcolor"
    ) {
      return null;
    }
    var m = v.match(
      /^rgba?\(\s*([\d.]+)[,\s/]+([\d.]+)[,\s/]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)$/
    );
    if (m) {
      var a = 1;
      if (m[4] !== undefined) {
        a = m[4].slice(-1) === "%" ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
      }
      return {
        r: Math.round(+m[1]),
        g: Math.round(+m[2]),
        b: Math.round(+m[3]),
        a: isNaN(a) ? 1 : a,
      };
    }
    m = v.match(/^#([0-9a-f]{3,8})$/);
    if (m) {
      var hex = m[1];
      if (hex.length === 3 || hex.length === 4) {
        hex = hex.replace(/(.)/g, "$1$1");
      }
      if (hex.length === 6 || hex.length === 8) {
        return {
          r: parseInt(hex.slice(0, 2), 16),
          g: parseInt(hex.slice(2, 4), 16),
          b: parseInt(hex.slice(4, 6), 16),
          a: hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1,
        };
      }
    }
    m = v.match(/^([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)$/);
    if (m) {
      return { r: Math.round(+m[1]), g: Math.round(+m[2]), b: Math.round(+m[3]), a: 1 };
    }
    return null;
  }

  function cssFromColor(c) {
    if (!c) return "";
    if (c.a === undefined || c.a >= 0.999) {
      return "rgb(" + c.r + ", " + c.g + ", " + c.b + ")";
    }
    return (
      "rgba(" + c.r + ", " + c.g + ", " + c.b + ", " + Math.round(c.a * 1000) / 1000 + ")"
    );
  }

  function colorChroma(c) {
    return Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b);
  }

  function isNeutralColor(c) {
    return !c || colorChroma(c) <= 22;
  }

  function isNearWhite(c) {
    return !!c && c.r >= 246 && c.g >= 246 && c.b >= 246;
  }

  function isNearBlack(c) {
    return !!c && c.r <= 26 && c.g <= 26 && c.b <= 26;
  }

  function colorKey(c) {
    return Math.round(c.r / 10) + "," + Math.round(c.g / 10) + "," + Math.round(c.b / 10);
  }

  function colorLuminance(c) {
    return (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b) / 255;
  }

  function contrastRatio(a, b) {
    var la = colorLuminance(a);
    var lb = colorLuminance(b);
    var hi = Math.max(la, lb);
    var lo = Math.min(la, lb);
    return (hi + 0.05) / (lo + 0.05);
  }

  function computedBackground(el) {
    if (!el || !el.ownerDocument || !el.ownerDocument.defaultView) return null;
    var cs = getComputedStyle(el);
    var c = parseCssColor(cs.backgroundColor);
    if (c && c.a >= 0.6) return c;
    var img = cs.backgroundImage;
    if (img && img !== "none" && /gradient/i.test(img)) {
      var matches = img.match(/rgba?\([^)]+\)|#[0-9a-f]{3,8}/gi) || [];
      for (var i = 0; i < matches.length; i++) {
        var g = parseCssColor(matches[i]);
        if (g && g.a >= 0.6) return g;
      }
    }
    return null;
  }

  function findOpaqueSurface(el, skipBody) {
    var depth = 0;
    while (el && el !== document.documentElement && depth < 12) {
      if (skipBody && el === document.body) break;
      var c = computedBackground(el);
      if (c) return { color: c, el: el };
      el = el.parentElement;
      depth++;
    }
    return null;
  }

  function cssVarValue(el, names) {
    if (!el) return "";
    var cs = getComputedStyle(el);
    for (var i = 0; i < names.length; i++) {
      var raw = cs.getPropertyValue(names[i]).trim();
      if (raw) return raw;
    }
    return "";
  }

  function sampleThemeColors(root) {
    var host =
      document.querySelector(".color-scheme-1, .gradient") || document.body;
    var form = findCartForm(root);
    var add = findAddButton(root, form);
    var ctx = directProductRoot(root);
    var buyBox = findBuyBox(ctx, form, add);
    var scope = ctx || buyBox || (add && add.parentElement) || document.body;

    // Surface follows the real card/panel the widget sits in rather than
    // generic (often stale) Dawn colour variables.
    var surfaceInfo = findOpaqueSurface(root.parentElement, true);
    if (!surfaceInfo) surfaceInfo = findOpaqueSurface(add && add.parentElement, true);
    if (!surfaceInfo) surfaceInfo = findOpaqueSurface(scope, true);
    if (!surfaceInfo) surfaceInfo = findOpaqueSurface(document.body, false);
    var surface = surfaceInfo ? surfaceInfo.color : null;
    if (!surface) {
      surface = parseCssColor(
        cssVarValue(scope, ["--qkb-card", "--color-background", "--color-base-background-1"]) ||
          cssVarValue(host, ["--color-background", "--color-base-background-1"])
      );
    }
    var surfaceEl = surfaceInfo ? surfaceInfo.el : null;

    // Text colour: nearest card/heading first, then theme tokens.
    var text = null;
    var textSources = [];
    if (surfaceEl) textSources.push(getComputedStyle(surfaceEl).color);
    var titleEl = scope.querySelector
      ? scope.querySelector("h1, h2, [class*='title' i]")
      : null;
    if (titleEl) textSources.push(getComputedStyle(titleEl).color);
    textSources.push(cssVarValue(scope, ["--qkb-body", "--qkb-text", "--color-foreground", "--color-base-text"]));
    textSources.push(cssVarValue(host, ["--color-foreground", "--color-base-text"]));
    textSources.push(getComputedStyle(document.body).color);
    for (var t = 0; t < textSources.length; t++) {
      var tc = parseCssColor(textSources[t]);
      if (!tc || tc.a < 0.5) continue;
      if (surface && contrastRatio(tc, surface) < 3) continue;
      text = { r: tc.r, g: tc.g, b: tc.b, a: 1 };
      break;
    }

    // Accent votes from visible product-page colours. Neutral/gray tokens
    // (e.g. stale --color-button: 183,172,162) never win over the real
    // price and add-to-cart colours.
    var accentVotes = {};
    var voteOrder = [];
    function voteAccent(raw, weight) {
      var c = parseCssColor(raw);
      if (!c || c.a < 0.15) return;
      if (isNeutralColor(c) || isNearWhite(c) || isNearBlack(c)) return;
      c = { r: c.r, g: c.g, b: c.b, a: 1 };
      var key = colorKey(c);
      if (!accentVotes[key]) {
        accentVotes[key] = { color: c, score: 0 };
        voteOrder.push(key);
      }
      accentVotes[key].score += weight;
    }

    var priceEl = findPriceIn(scope, add);
    if (priceEl) voteAccent(getComputedStyle(priceEl).color, 3);

    if (add) {
      var addStyle = getComputedStyle(add);
      voteAccent(addStyle.backgroundColor, 2);
      voteAccent(addStyle.color, 2.5);
      voteAccent(addStyle.borderTopColor || addStyle.borderColor, 1.25);
    }
    if (scope.querySelectorAll) {
      var actionEls = scope.querySelectorAll(
        'button, input[type="submit"], [role="button"], .shopify-payment-button__button'
      );
      for (var i = 0; i < actionEls.length && i < 24; i++) {
        var actionEl = actionEls[i];
        if (actionEl === add || !isVisible(actionEl)) continue;
        var actionStyle = getComputedStyle(actionEl);
        var isPay = /payment-button/i.test(String(actionEl.className || ""));
        voteAccent(actionStyle.backgroundColor, isPay ? 0.5 : 1);
        voteAccent(actionStyle.color, isPay ? 0.25 : 0.75);
        voteAccent(actionStyle.borderTopColor || actionStyle.borderColor, 0.5);
      }
    }
    var accentVars = [
      "--qkb-primary",
      "--qkb-btn-bg",
      "--qkb-heading",
      "--color-base-accent-1",
      "--color-accent",
      "--color-primary",
      "--brand-color",
      "--theme-accent",
      "--color-button",
    ];
    for (var v = 0; v < accentVars.length; v++) {
      var rawVar =
        getComputedStyle(scope).getPropertyValue(accentVars[v]).trim() ||
        getComputedStyle(host).getPropertyValue(accentVars[v]).trim();
      if (rawVar) voteAccent(rawVar, 1.5);
    }

    var bestAccent = null;
    for (var k = 0; k < voteOrder.length; k++) {
      var entry = accentVotes[voteOrder[k]];
      if (!bestAccent || entry.score > bestAccent.score) bestAccent = entry;
    }
    var accent = bestAccent ? bestAccent.color : null;
    if (!accent && add) {
      var addC = getComputedStyle(add);
      var fallbackColors = [
        addC.backgroundColor,
        addC.borderTopColor || addC.borderColor,
        addC.color,
      ];
      var firstOpaque = null;
      for (var f = 0; f < fallbackColors.length; f++) {
        var fc = parseCssColor(fallbackColors[f]);
        if (!fc || fc.a < 0.5) continue;
        fc = { r: fc.r, g: fc.g, b: fc.b, a: 1 };
        if (!firstOpaque) firstOpaque = fc;
        if (!isNearWhite(fc)) {
          accent = fc;
          break;
        }
      }
      if (!accent) accent = firstOpaque;
    }
    if (!accent) {
      accent = parseCssColor(
        cssVarValue(scope, ["--qkb-primary", "--color-button", "--color-base-accent-1", "--color-primary"]) ||
          cssVarValue(host, ["--color-button", "--color-base-accent-1", "--color-primary"])
      );
    }

    var accentCss = accent ? cssFromColor(accent) : "";
    if (accent && surface && contrastRatio(accent, surface) < 1.6) {
      var mixTarget =
        text && contrastRatio(text, surface) >= 4.5
          ? text
          : colorLuminance(surface) > 0.5
            ? { r: 0, g: 0, b: 0, a: 1 }
            : { r: 255, g: 255, b: 255, a: 1 };
      accentCss =
        "color-mix(in srgb, " +
        cssFromColor(accent) +
        " 70%, " +
        cssFromColor(mixTarget) +
        ")";
    }

    // Pick a readable foreground for filled accents (badges / buttons) instead
    // of mutating the merchant's brand accent into a muddy tone.
    var onAccentCss = "#fff";
    if (accent) {
      var whiteOnAccent = { r: 255, g: 255, b: 255, a: 1 };
      var darkOnAccent =
        text && contrastRatio(text, accent) >= 4.5
          ? text
          : { r: 18, g: 18, b: 18, a: 1 };
      if (contrastRatio(whiteOnAccent, accent) >= 4.5) {
        onAccentCss = "#fff";
      } else if (contrastRatio(darkOnAccent, accent) >= 4.5) {
        onAccentCss = cssFromColor(darkOnAccent);
      } else if (colorLuminance(accent) > 0.55) {
        onAccentCss = "#111";
      }
    }

    var surfaceCss = surface ? cssFromColor(surface) : "";
    var textCss = text ? cssFromColor(text) : "";

    var muted = parseCssColor(
      cssVarValue(scope, ["--qkb-muted", "--color-muted", "--color-foreground-75"])
    );
    var mutedCss = "";
    if (muted && muted.a >= 0.5 && (!surface || contrastRatio(muted, surface) >= 3)) {
      mutedCss = cssFromColor(muted);
    } else if (textCss && surfaceCss) {
      mutedCss = "color-mix(in srgb, " + textCss + " 66%, " + surfaceCss + ")";
    }

    return {
      accent: accentCss,
      onAccent: onAccentCss,
      text: textCss,
      surface: surfaceCss,
      muted: mutedCss,
      panel:
        accentCss && surfaceCss
          ? "color-mix(in srgb, " + accentCss + " 4%, " + surfaceCss + ")"
          : "",
      soft:
        accentCss && surfaceCss
          ? "color-mix(in srgb, " + accentCss + " 8%, " + surfaceCss + ")"
          : "",
      border:
        accentCss && surfaceCss
          ? "color-mix(in srgb, " + accentCss + " 28%, " + surfaceCss + ")"
          : "",
      ring:
        accentCss
          ? "color-mix(in srgb, " + accentCss + " 26%, transparent)"
          : "",
    };
  }

  function isThemeLook(look) {
    return look && (look.matchTheme === true || look.matchTheme === "true");
  }

  function directProductRoot(root) {
    return (
      (root &&
        (root.closest("product-info") ||
          root.closest("product-component") ||
          root.closest(".product-information") ||
          root.closest(".product"))) ||
      null
    );
  }

  function cleanText(el) {
    return ((el && el.textContent) || "").replace(/\s+/g, " ").trim();
  }

  function isVisible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    var style = getComputedStyle(el);
    return (
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      style.opacity !== "0"
    );
  }

  function hasCurrencyText(text) {
    return /(?:[$€£¥₹₩₪₫฿₱₴₦₺₽]|R\$|Rs\.?|Rp\b|RM\b|kr\b|zł|Kč|Ft\b|lei\b|лв|USD|EUR|GBP|INR|CAD|AUD|JPY|CNY|SEK|NOK|DKK|PLN|CZK|HUF|RON|BGN|TRY|SAR|AED|QAR|KWD|BHD|OMR|MYR|SGD|IDR|PHP|THB|VND|NGN|ZAR|BRL|MXN|ARS|CLP|COP|PEN)/i.test(
      text,
    );
  }

  function looksLikePrice(el) {
    var text = cleanText(el);
    if (!text || text.length > 160 || !/\d/.test(text)) return false;
    if (hasCurrencyText(text)) return true;
    var hint = String(el.className || "") + " " + String(el.id || "");
    if (
      el.getAttribute &&
      (el.getAttribute("itemprop") === "price" ||
        el.hasAttribute("data-price"))
    ) {
      return text.length <= 80;
    }
    return /price|money|amount/i.test(hint) && text.length <= 60;
  }

  function isInteractiveContainer(el) {
    if (!el || !el.querySelector) return false;
    return !!el.querySelector(
      "form, input, select, textarea, button, [role='button']",
    );
  }

  function countGridTracks(value) {
    if (!value || value === "none") return 0;
    var depth = 0;
    var count = 0;
    var inToken = false;
    for (var i = 0; i < value.length; i++) {
      var ch = value.charAt(i);
      if (ch === "(") {
        depth++;
        inToken = true;
      } else if (ch === ")") {
        depth = Math.max(0, depth - 1);
      } else if (/\s/.test(ch) && depth === 0) {
        inToken = false;
      } else if (!inToken) {
        count++;
        inToken = true;
      }
    }
    return count;
  }

  function isHorizontalContainer(el) {
    if (!el || !el.ownerDocument || !el.ownerDocument.defaultView) return false;
    var cs = getComputedStyle(el);
    var display = cs.display;
    if (display === "flex" || display === "inline-flex") {
      return (cs.flexDirection || "row").indexOf("row") === 0;
    }
    if (display === "grid" || display === "inline-grid") {
      return countGridTracks(cs.gridTemplateColumns) > 1;
    }
    return false;
  }

  function formHasVisibleSubmit(form) {
    if (!form || !form.querySelector) return false;
    var nodes = form.querySelectorAll(
      '[name="add"], .product-form__submit, button[type="submit"], button:not([type])',
    );
    for (var i = 0; i < nodes.length; i++) {
      if (isVisible(nodes[i])) return true;
    }
    return false;
  }

  function findCartForm(root) {
    var direct = directProductRoot(root);
    var scopes = direct ? [direct, document] : [document];
    var selectors = [
      "product-form form",
      "form.product-form",
      'form[action*="/cart/add"]',
      'form[id*="product-form" i]',
    ];
    var seen = [];
    var forms = [];
    var fallback = null;
    for (var s = 0; s < scopes.length; s++) {
      for (var i = 0; i < selectors.length; i++) {
        var found;
        try {
          found = scopes[s].querySelectorAll(selectors[i]);
        } catch (err) {
          continue;
        }
        for (var j = 0; j < found.length; j++) {
          if (seen.indexOf(found[j]) !== -1) continue;
          seen.push(found[j]);
          if (!fallback) fallback = found[j];
          forms.push(found[j]);
        }
      }
    }
    for (var a = 0; a < forms.length; a++) {
      if (isVisible(forms[a]) && formHasVisibleSubmit(forms[a])) {
        return forms[a];
      }
    }
    for (var b = 0; b < forms.length; b++) {
      if (isVisible(forms[b])) return forms[b];
    }
    return fallback;
  }

  function findAddButton(root, form) {
    var scope =
      directProductRoot(root) ||
      (form && form.parentElement) ||
      document;
    var lookups = [];
    if (form) {
      lookups.push(
        form.querySelector('[name="add"]'),
        form.querySelector(".product-form__submit"),
        form.querySelector('button[type="submit"]'),
        form.querySelector("button:not([type])"),
      );
    }
    lookups.push(
      scope.querySelector('[name="add"]'),
      scope.querySelector(".product-form__submit"),
      scope.querySelector('[data-testid*="add-to-cart" i]'),
      scope.querySelector('[data-action*="add-to-cart" i]'),
    );
    for (var i = 0; i < lookups.length; i++) {
      if (lookups[i] && isVisible(lookups[i])) return lookups[i];
    }
    for (var j = 0; j < lookups.length; j++) {
      if (lookups[j]) return lookups[j];
    }
    var label = /add to (cart|bag|basket|trolley)|in den warenkorb|ajouter au panier|añadir al carrito|adicionar ao carrinho|aggiungi al carrello|toevoegen aan winkelwagen|в корзину|sepete ekle|adicionar al carrito|dodaj do koszyka/i;
    var buttons = scope.querySelectorAll(
      'button, input[type="submit"], [role="button"]',
    );
    for (var k = 0; k < buttons.length; k++) {
      var btn = buttons[k];
      if (!isVisible(btn)) continue;
      var text =
        cleanText(btn) ||
        btn.value ||
        btn.getAttribute("aria-label") ||
        "";
      if (label.test(text)) return btn;
    }
    return null;
  }

  function priceCandidates(container) {
    if (!container || !container.querySelectorAll) return [];
    var selectors = [
      '[itemprop="price"]',
      "[data-price]",
      ".price",
      ".product__price",
      ".product-price",
      '[id^="price-"]',
      '[id*="price" i]',
      '[class*="price" i]',
      '[class*="money" i]',
      '[class*="amount" i]',
    ];
    var seen = [];
    var results = [];
    for (var i = 0; i < selectors.length; i++) {
      var nodes;
      try {
        nodes = container.querySelectorAll(selectors[i]);
      } catch (err) {
        continue;
      }
      for (var j = 0; j < nodes.length; j++) {
        var el = nodes[j];
        if (seen.indexOf(el) !== -1) continue;
        seen.push(el);
        if (!isVisible(el) || isInteractiveContainer(el)) continue;
        var rect = el.getBoundingClientRect();
        if (rect.height > 260) continue;
        if (!looksLikePrice(el)) continue;
        results.push(el);
      }
    }
    return results;
  }

  function priceScore(el, addBtn) {
    var score = 0;
    var cls = String(el.className || "") + " " + String(el.id || "");
    if (
      el.matches &&
      el.matches('.price, .product__price, .product-price, [id^="price-"]')
    ) {
      score += 100;
    }
    if (
      el.getAttribute &&
      (el.getAttribute("itemprop") === "price" ||
        el.hasAttribute("data-price"))
    ) {
      score += 60;
    }
    if (/price|amount|money/i.test(cls)) score += 35;
    if (/compare|original|regular|before|shipping|save\b/i.test(cls)) {
      score -= 25;
    }
    if (cleanText(el).length > 80) score -= 20;
    if (addBtn && addBtn.getBoundingClientRect && el.getBoundingClientRect) {
      var a = el.getBoundingClientRect();
      var b = addBtn.getBoundingClientRect();
      var dy = Math.abs((a.top + a.bottom) / 2 - (b.top + b.bottom) / 2);
      var dx = Math.abs((a.left + a.right) / 2 - (b.left + b.right) / 2);
      score -= Math.min(dy, 2000) / 80;
      score -= Math.min(dx, 2000) / 300;
    }
    return score;
  }

  function findPriceIn(container, addBtn) {
    var candidates = priceCandidates(container);
    var best = null;
    var bestScore = -Infinity;
    for (var i = 0; i < candidates.length; i++) {
      var score = priceScore(candidates[i], addBtn) + i * 0.01;
      if (score > bestScore) {
        bestScore = score;
        best = candidates[i];
      }
    }
    return best;
  }

  function productScope(root, form, add) {
    var direct = directProductRoot(root);
    if (direct) return direct;
    var start = form || add;
    if (start) {
      var fallback = start;
      var el = start.parentElement;
      for (
        var i = 0;
        i < 7 && el && el !== document.body && el !== document.documentElement;
        i++
      ) {
        fallback = el;
        if (findPriceIn(el, add)) return el;
        el = el.parentElement;
      }
      return fallback;
    }
    return document;
  }

  function findBuyBox(ctx, form, add) {
    var start = add || form;
    if (!start) return ctx || document.body;
    var el = start.parentElement;
    var best = form || start;
    for (
      var i = 0;
      i < 10 && el && el !== document.body && el !== document.documentElement;
      i++, el = el.parentElement
    ) {
      if (
        ctx &&
        ctx !== document &&
        ctx !== document.body &&
        !ctx.contains(el)
      ) {
        break;
      }
      best = el;
      if (findPriceIn(el, add)) return el;
      if (ctx && el === ctx) break;
    }
    return best;
  }

  function priceAnchor(price, buyBox, add) {
    var node = price;
    for (var depth = 0; depth < 4; depth++) {
      var parent = node.parentElement;
      if (
        !parent ||
        parent === buyBox ||
        parent === document.body ||
        parent === document.documentElement
      ) {
        break;
      }
      if (parent.tagName === "FORM" || isInteractiveContainer(parent)) break;
      if (add && parent.contains(add)) break;
      var cls = String(parent.className || "") + " " + String(parent.id || "");
      var text = cleanText(parent);
      if (text.length > 160) break;
      if (
        parent.querySelector &&
        parent.querySelector("h1, h2, h3, h4, img, a, [role='heading']")
      ) {
        break;
      }
      var priceRelated =
        looksLikePrice(parent) ||
        hasCurrencyText(text) ||
        /price|tax|vat|total|compare|save/i.test(cls);
      if (!priceRelated && !isHorizontalContainer(parent)) break;
      node = parent;
    }
    return node;
  }

  function actionAnchor(add, buyBox) {
    var anchor = add;
    for (var depth = 0; depth < 6; depth++) {
      var parent = anchor.parentElement;
      if (
        !parent ||
        parent === buyBox ||
        parent === document.body ||
        parent === document.documentElement
      ) {
        break;
      }
      if (!isHorizontalContainer(parent)) break;
      anchor = parent;
    }
    return anchor;
  }

  function placementReferenceWidth(root, form, add) {
    var width = 0;
    var parent = root ? root.parentElement : null;
    if (
      parent &&
      parent !== document.body &&
      parent !== document.documentElement &&
      parent.getBoundingClientRect
    ) {
      width = Math.max(width, parent.getBoundingClientRect().width);
    }
    if (form && form.getBoundingClientRect) {
      width = Math.max(width, form.getBoundingClientRect().width);
    }
    if (add && add.parentElement && add.parentElement.getBoundingClientRect) {
      width = Math.max(
        width,
        add.parentElement.getBoundingClientRect().width,
      );
    }
    return width;
  }

  function repairSquashed(root, buyBox, form, add, insertAfter) {
    if (!root || !root.getBoundingClientRect) return;
    var rect = root.getBoundingClientRect();
    if (!rect.width || rect.height <= 0) return;
    var reference = placementReferenceWidth(root, form, add);
    if (reference < 220 || rect.width >= reference * 0.65) return;
    var node = root;
    var parent = root.parentElement;
    while (
      parent &&
      parent !== document.body &&
      parent !== document.documentElement
    ) {
      var pr = parent.getBoundingClientRect();
      var horizontal = isHorizontalContainer(parent);
      if (
        (pr.width >= reference * 0.65 && !horizontal) ||
        (parent === buyBox && !horizontal)
      ) {
        break;
      }
      node = parent;
      parent = parent.parentElement;
    }
    if (
      !parent ||
      parent === document.body ||
      parent === document.documentElement
    ) {
      return;
    }
    if (node === root && parent === root.parentElement) return;
    if (insertAfter) {
      parent.insertBefore(root, node.nextSibling);
    } else {
      parent.insertBefore(root, node);
    }
  }

  function placeWidget(root, placement) {
    if (!root || !placement || placement === "theme") return;
    var form = findCartForm(root);
    var add = findAddButton(root, form);
    var ctx = productScope(root, form, add);
    var buyBox = findBuyBox(ctx, form, add);
    if (placement === "after_price") {
      var price = findPriceIn(ctx, add);
      if (price) {
        var node = priceAnchor(price, buyBox, add);
        if (node && node !== root && node.parentNode) {
          if (node.nextSibling !== root) {
            node.parentNode.insertBefore(root, node.nextSibling);
          }
          repairSquashed(root, buyBox, form, add, true);
          return;
        }
      }
    }
    if (add && add.parentNode) {
      var anchor = actionAnchor(add, buyBox);
      if (anchor && anchor !== root && anchor.parentNode) {
        if (anchor.previousSibling !== root) {
          anchor.parentNode.insertBefore(root, anchor);
        }
        repairSquashed(root, buyBox, form, add, false);
      }
    }
  }

  function applySampledTheme(root, fallbackLook) {
    if (!root) return;
    var theme = sampleThemeColors(root);
    if (!theme) return;
    var fallback = fallbackLook || {};
    var text = theme.text || fallback.textColor;
    var surface = theme.surface || fallback.background;
    var accent = theme.accent || fallback.accent;
    var soft = theme.soft || fallback.selectedBackground;
    if (text) root.style.setProperty("--bs-navy", text);
    if (surface) root.style.setProperty("--bs-surface", surface);
    if (accent) {
      root.style.setProperty("--bs-emerald", accent);
      root.style.setProperty("--bs-emerald-border", accent);
    }
    if (soft) root.style.setProperty("--bs-emerald-soft", soft);
    if (theme.onAccent) root.style.setProperty("--bs-on-accent", theme.onAccent);
    if (theme.panel) root.style.setProperty("--bs-panel", theme.panel);
    if (theme.border) root.style.setProperty("--bs-border", theme.border);
    if (theme.muted) root.style.setProperty("--bs-text-muted", theme.muted);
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
      applySampledTheme(root, look);
      return;
    }

    if (look.textColor) root.style.setProperty("--bs-navy", look.textColor);
    if (look.background) root.style.setProperty("--bs-surface", look.background);
    if (look.accent) {
      root.style.setProperty("--bs-emerald", look.accent);
      root.style.setProperty("--bs-emerald-border", look.accent);
      root.style.setProperty(
        "--bs-on-accent",
        isLightAccent(look.accent) ? "#0f172a" : "#ffffff",
      );
    }
    if (look.selectedBackground) {
      root.style.setProperty("--bs-emerald-soft", look.selectedBackground);
    }
  };

  function isLightAccent(color) {
    var match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(color || "").trim());
    if (!match) return false;
    var hex = match[1];
    if (hex.length === 3) {
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    function channel(value) {
      var n = parseInt(value, 16) / 255;
      return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
    }
    var luminance =
      0.2126 * channel(hex.slice(0, 2)) +
      0.7152 * channel(hex.slice(2, 4)) +
      0.0722 * channel(hex.slice(4, 6));
    return luminance > 0.42;
  }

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
      progressiveGifts: "Unlock free gifts",
      subscribeSave: "Subscribe & save {value}%",
      subscribeHint: "Delivered automatically. Cancel anytime.",
      subscribeInterval: "Delivery frequency",
      subscribeBadge: "Subscribe & Save",
      intervalWeek: "Every week",
      intervalTwoWeeks: "Every 2 weeks",
      intervalMonth: "Every month",
      intervalTwoMonths: "Every 2 months",
      intervalThreeMonths: "Every 3 months",
      intervalDay: "Every day",
      badgeMostPopular: "Most Popular",
      badgeBestSeller: "Best Seller",
      badgeTrending: "Trending",
      badgeBestValue: "Best value",
      badgeBundleDeal: "Bundle Deal",
      badgeFreeGift: "Free gift",
      badgeProgressiveGifts: "Progressive Gifts",
      freeGiftUnlocked: "Free gift unlocked",
      spendUnlock: "Spend {amount} — Unlock {gift}",
      cartTitle: "Frequently bought together",
      cartAdd: "Add",
      loading: "Loading discounts...",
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

  function preplacePendingWidget(root) {
    if (!root) return;
    var form = findCartForm(root);
    var add = findAddButton(root, form);
    if (!form && !add) return;
    var ctx = productScope(root, form, add);
    var buyBox = findBuyBox(ctx, form, add);
    if (!buyBox || buyBox === document.body || buyBox.contains(root)) return;
    // App blocks placed in their own theme section (for example at the bottom
    // of the product page) sit outside the buy box until the offer look moves
    // them. Place the hidden loader in the buy box now so it only becomes
    // visible once the probe confirms discounts exist.
    placeWidget(root, "after_price");
  }

  function ensureLoaderMarkup(root) {
    if (root.querySelector(".bundlestack-widget__loading")) return;
    var loading = document.createElement("div");
    loading.className = "bundlestack-widget__loading";
    loading.setAttribute("role", "status");
    var label = global.__bsT
      ? global.__bsT("loading")
      : "Loading discounts...";
    var loader = document.createElement("span");
    loader.className = "bundlestack-widget__loader";
    loader.setAttribute("aria-hidden", "true");
    var loaderText = document.createElement("span");
    loaderText.className = "bundlestack-widget__loader-text";
    loaderText.textContent = label;
    loader.appendChild(loaderText);
    var sr = document.createElement("span");
    sr.className = "bundlestack-widget__sr";
    sr.textContent = label;
    loading.appendChild(loader);
    loading.appendChild(sr);
    root.insertBefore(loading, root.firstChild);
  }

  function preparePendingWidget(root) {
    if (!root) return;
    // Match the loader outline/spinner to the live theme before offers arrive
    // so the pending state never flashes the app's default accent.
    applySampledTheme(root, null);
    preplacePendingWidget(root);
    ensureLoaderMarkup(root);
    if (!root.dataset.bsWidgetState) root.dataset.bsWidgetState = "pending";
  }

  function revealPendingLoader(root) {
    if (!root) return false;
    if (
      root.dataset.bsWidgetState === "shown" ||
      root.dataset.bsWidgetState === "hidden"
    ) {
      return false;
    }
    preparePendingWidget(root);
    root.dataset.bsWidgetState = "loading";
    root.classList.remove("bundlestack-widget--hidden");
    root.classList.add("bundlestack-widget--pending", "bundlestack-widget--loading");
    root.hidden = false;
    root.removeAttribute("hidden");
    root.style.removeProperty("display");
    return true;
  }

  function hidePendingWidget(root) {
    if (!root || root.dataset.bsWidgetState === "shown") return;
    root.dataset.bsWidgetState = "hidden";
    root.classList.remove(
      "bundlestack-widget--pending",
      "bundlestack-widget--loading",
    );
    root.classList.add("bundlestack-widget--hidden");
    root.hidden = true;
    root.setAttribute("hidden", "");
    root.style.setProperty("display", "none", "important");
  }

  function probeWidget(root) {
    if (!root) return Promise.resolve(false);
    if (root.__bsProbePromise) return root.__bsProbePromise;
    var productId = root.dataset.productId;
    var proxyPath = root.dataset.proxyPath;
    if (!productId || !proxyPath) {
      root.__bsProbePromise = Promise.resolve(true);
      return root.__bsProbePromise;
    }
    var url = proxyPath + "?probe=1&product_id=" + encodeURIComponent(productId);
    if (root.hasAttribute("data-collection-ids")) {
      url +=
        "&collection_ids=" +
        encodeURIComponent(root.dataset.collectionIds || "");
    }
    root.__bsProbePromise = global
      .__bundlestackFetchJson(url)
      .then(function (data) {
        if (root.dataset.bsWidgetState === "shown") return true;
        if (data && data.hasDiscounts === true) {
          revealPendingLoader(root);
          return true;
        }
        if (data && data.hasDiscounts === false) {
          hidePendingWidget(root);
          return false;
        }
        // Unexpected probe response: fall back to the normal request hidden.
        return true;
      })
      .catch(function () {
        // Probe failure: still let the normal request try, but keep the widget
        // hidden until content is ready so a no-discount page never flashes.
        return true;
      });
    return root.__bsProbePromise;
  }

  global.__bundlestackEnsureWidget = function (root) {
    if (!root) return Promise.resolve(false);
    return probeWidget(root);
  };

  function initPendingWidgets() {
    document
      .querySelectorAll(".bundlestack-widget--pending")
      .forEach(function (root) {
        preparePendingWidget(root);
        probeWidget(root);
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPendingWidgets);
  } else {
    initPendingWidgets();
  }
})(typeof window !== "undefined" ? window : this);
