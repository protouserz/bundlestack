// BundleStack Pro storefront core: announcement bar, progress bar, pop-ups,
// sticky cart trigger, custom CSS/HTML, multi-currency/language, custom rules.
(function () {
  if (window.__bundlestackStorefrontInit) return;
  window.__bundlestackStorefrontInit = true;

  var rootPath =
    (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) ||
    "/";
  var PROXY = rootPath + "apps/bundlestack/offers";
  var state = {
    plan: "free",
    config: null,
    cart: null,
    drawerOpen: false,
  };

  function esc(value) {
    return (value == null ? "" : String(value))
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function money(cents) {
    var value = Number(cents) / 100;
    if (!isFinite(value)) return "";
    var currency = (state.cart && state.cart.currency) || "USD";
    try {
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: currency,
      }).format(value);
    } catch (e) {
      return "$" + value.toFixed(2);
    }
  }

  var VISITOR_KEY = "_bs_ab_visitor";
  function visitorId() {
    try {
      var id = window.localStorage.getItem(VISITOR_KEY);
      if (!id) {
        id =
          (window.crypto && window.crypto.randomUUID && window.crypto.randomUUID()) ||
          Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
        window.localStorage.setItem(VISITOR_KEY, id);
      }
      return id;
    } catch (e) {
      return "";
    }
  }

  var pendingEvents = [];
  var flushTimer = null;

  function flushEvents(useBeacon) {
    if (flushTimer) {
      clearTimeout(flushTimer);
      flushTimer = null;
    }
    if (!pendingEvents.length) return;
    var batch = pendingEvents.slice(0, 25);
    pendingEvents = pendingEvents.slice(batch.length);
    var body = JSON.stringify({
      intent: "track_promo_batch",
      visitorId: visitorId(),
      events: batch,
    });
    try {
      if (useBeacon && navigator.sendBeacon) {
        if (navigator.sendBeacon(PROXY, new Blob([body], { type: "application/json" }))) {
          return;
        }
      }
      fetch(PROXY, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: body,
        keepalive: true,
      }).catch(function () { /* ignore network errors */ });
    } catch (e) { /* ignore storage errors */ }
  }

  function scheduleFlush() {
    if (flushTimer) return;
    flushTimer = setTimeout(function () {
      flushTimer = null;
      flushEvents(false);
    }, 1200);
  }

  function track(promotionId, promotionType, event, revenue) {
    try {
      pendingEvents.push({
        promotionId: promotionId,
        promotionType: promotionType,
        event: event,
        revenue: revenue || 0,
      });
      if (pendingEvents.length >= 25) flushEvents(false);
      else scheduleFlush();
    } catch (e) { /* ignore storage errors */ }
  }

  window.addEventListener("pagehide", function () { flushEvents(true); });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") flushEvents(true);
  });

  var tracked = {};
  function trackOnce(promotionId, promotionType) {
    if (tracked[promotionId]) return;
    tracked[promotionId] = true;
    track(promotionId, promotionType, "impression");
  }

  function featureRules(feature) {
    var config = state.config;
    if (!config || !config.customRules || !config.customRules.enabled) return [];
    return (config.customRules.rules || []).filter(function (rule) {
      return rule.feature === feature;
    });
  }

  function currentProductId() {
    var meta =
      window.ShopifyAnalytics && window.ShopifyAnalytics.meta && window.ShopifyAnalytics.meta.product;
    if (meta && meta.id) return String(meta.id);
    var el = document.querySelector("[data-product-id]");
    if (el) {
      var match = String(el.getAttribute("data-product-id") || "").match(/(\d+)$/);
      if (match) return match[1];
    }
    return "";
  }

  function matchesRule(rule, cart) {
    var actual = "";
    var expected = String(rule.value || "").trim();
    if (rule.condition === "cart_total") actual = String(((cart && cart.total_price) || 0) / 100);
    else if (rule.condition === "cart_quantity") actual = String((cart && cart.item_count) || 0);
    else if (rule.condition === "url_contains") actual = window.location.href;
    else if (rule.condition === "product_id") actual = currentProductId();
    else if (rule.condition === "locale") actual = document.documentElement.lang || navigator.language || "en";
    else if (rule.condition === "currency") actual = (cart && cart.currency) || "USD";
    if (rule.operator === "gte" || rule.operator === "lte") {
      var a = parseFloat(actual);
      var b = parseFloat(expected);
      if (!isFinite(a) || !isFinite(b)) return false;
      return rule.operator === "gte" ? a >= b : a <= b;
    }
    var left = actual.toLowerCase();
    var right = expected.toLowerCase();
    if (rule.operator === "contains") return left.indexOf(right) !== -1;
    if (rule.condition === "locale" && (rule.operator === "eq" || rule.operator === "neq")) {
      var equal =
        left === right ||
        left.split("-")[0] === right.split("-")[0];
      return rule.operator === "eq" ? equal : !equal;
    }
    if (rule.operator === "neq") return left !== right;
    return left === right;
  }

  function featureAllowed(feature, cart) {
    var rules = featureRules(feature);
    if (!rules.length) return true;
    for (var i = 0; i < rules.length; i += 1) {
      if (!matchesRule(rules[i], cart || state.cart)) return false;
    }
    return true;
  }

  function getCart(force) {
    if (state.cart && !force) return Promise.resolve(state.cart);
    return fetch(rootPath + "cart.js", { credentials: "same-origin" })
      .then(function (response) { return response.json(); })
      .then(function (cart) {
        state.cart = cart;
        updateLiveElements();
        return cart;
      })
      .catch(function () {
        state.cart = state.cart || { items: [], total_price: 0, item_count: 0, currency: "USD" };
        return state.cart;
      });
  }

  function pageType() {
    var path = window.location.pathname || "/";
    if (/\/products\//.test(path)) return "product";
    if (/\/cart/.test(path)) return "cart";
    if (path === "/" || path === rootPath) return "home";
    return "other";
  }

  function localizedText(config) {
    var bar = config.announcementBar;
    if (!config.multiLanguage || !config.multiLanguage.enabled || !bar.translations) return bar.text;
    var lang = (document.documentElement.lang || navigator.language || "en").toLowerCase();
    var keys = Object.keys(bar.translations);
    for (var i = 0; i < keys.length; i += 1) {
      var key = keys[i].toLowerCase();
      if (lang === key || lang.indexOf(key + "-") === 0) return bar.translations[keys[i]];
    }
    var prefix = lang.split("-")[0];
    for (var j = 0; j < keys.length; j += 1) {
      if (keys[j].toLowerCase().split("-")[0] === prefix) return bar.translations[keys[j]];
    }
    return bar.text;
  }

  function injectCss() {
    if (document.getElementById("bundlestack-custom-css")) return;
    var config = state.config;
    if (!config.customCss || !config.customCss.enabled || !config.customCss.css) return;
    var style = document.createElement("style");
    style.id = "bundlestack-custom-css";
    style.textContent = config.customCss.css;
    document.head.appendChild(style);
  }

  function injectHtml() {
    if (document.getElementById("bundlestack-custom-html")) return;
    var config = state.config;
    if (!config.customHtml || !config.customHtml.enabled || !config.customHtml.html) return;
    var box = document.createElement("div");
    box.id = "bundlestack-custom-html";
    box.className = "bundlestack-custom-html";
    box.innerHTML = config.customHtml.html;
    var placement = config.customHtml.placement || "bottom";
    var announcement = document.getElementById("bundlestack-announcement");
    if (placement === "afterAnnouncement" && announcement && announcement.parentNode) {
      announcement.parentNode.insertBefore(box, announcement.nextSibling);
    } else if (placement === "top" || placement === "afterAnnouncement") {
      document.body.insertBefore(box, document.body.firstChild);
    } else {
      document.body.appendChild(box);
    }
  }

  function progressMarkup(config, cart) {
    var p = config.progressBar;
    if (!p || !p.enabled) return "";
    var threshold = Math.max(1, Number(p.threshold) || 1);
    var current =
      p.targetType === "quantity"
        ? Number((cart && cart.item_count) || 0)
        : Number(((cart && cart.total_price) || 0) / 100);
    var pct = Math.max(0, Math.min(100, Math.round((current / threshold) * 100)));
    var achieved = current >= threshold;
    var remaining = p.targetType === "quantity" ? Math.max(0, Math.ceil(threshold - current)) : Math.max(0, threshold - current);
    var message = achieved
      ? p.achievedMessage
      : String(p.message || "")
          .replace("{amount}", p.targetType === "quantity" ? String(remaining) : money(remaining * 100))
          .replace("{gift}", "Free shipping");
    return (
      '<div class="bundlestack-progress" data-bs-progress><div class="bundlestack-progress__label"><span>' +
      esc(message) +
      "</span>" +
      (p.showPercentage ? "<strong>" + pct + "%</strong>" : "") +
      '</div><div class="bundlestack-progress__track"><div class="bundlestack-progress__bar" style="width:' +
      pct +
      "%;background:" +
      esc(p.textColor || "#111827") +
      '"></div></div></div>'
    );
  }

  function updateProgressEls() {
    var config = state.config;
    if (!config || !config.progressBar || !config.progressBar.enabled) return;
    var markup = progressMarkup(config, state.cart);
    Array.prototype.slice.call(document.querySelectorAll("[data-bs-progress]")).forEach(function (el) {
      if (!el.parentNode) return;
      var temp = document.createElement("div");
      temp.innerHTML = markup;
      if (temp.firstChild) el.parentNode.replaceChild(temp.firstChild, el);
    });
  }

  function renderAnnouncement() {
    var config = state.config;
    if (!config) return;
    var bar = config.announcementBar;
    var standaloneProgress = false;
    if (bar && bar.enabled && featureAllowed("announcementBar")) {
      var showOn = bar.showOn || "all";
      var page = pageType();
      if (showOn === "all" || showOn === page) {
        var hiddenKey = "bs_announcement_" + btoa(unescape(encodeURIComponent(bar.text))).slice(0, 24);
        var hidden = false;
        try { if (bar.dismissible && localStorage.getItem(hiddenKey) === "1") hidden = true; } catch (e) { /* ignore storage errors */ }
        if (!hidden) {
          var el = document.getElementById("bundlestack-announcement");
          if (!el) {
            el = document.createElement("div");
            el.id = "bundlestack-announcement";
            el.className = "bundlestack-announcement";
            el.setAttribute("role", "region");
            document.body.insertBefore(el, document.body.firstChild);
          }
          el.removeAttribute("hidden");
          el.style.display = "";
          el.style.background = bar.backgroundColor || "#121212";
          el.style.color = bar.textColor || "#ffffff";
          var text = localizedText(config);
          var link = bar.linkText && bar.linkUrl
            ? '<a class="bundlestack-announcement__link" href="' + esc(bar.linkUrl) + '">' + esc(bar.linkText) + "</a>"
            : "";
          var dismiss = bar.dismissible
            ? '<button type="button" class="bundlestack-announcement__close" aria-label="Dismiss" data-bs-announcement-close>&times;</button>'
            : "";
          var progressAllowed = featureAllowed("progressBar");
          el.innerHTML =
            '<div class="bundlestack-announcement__inner"><span class="bundlestack-announcement__text">' +
            esc(text) + "</span>" + link + dismiss + "</div>" +
            (progressAllowed ? progressMarkup(config, state.cart) : "");
          var closeBtn = el.querySelector("[data-bs-announcement-close]");
          if (closeBtn) {
            closeBtn.addEventListener("click", function () {
              try { localStorage.setItem(hiddenKey, "1"); } catch (e) { /* ignore storage errors */ }
              el.style.display = "none";
            });
          }
          var linkEl = el.querySelector(".bundlestack-announcement__link");
          if (linkEl) {
            linkEl.addEventListener("click", function () {
              track("widget:announcement_bar", "announcement_bar", "click");
            });
          }
          trackOnce("widget:announcement_bar", "announcement_bar");
        }
      }
    }
    if (
      featureAllowed("progressBar") &&
      config.progressBar &&
      config.progressBar.enabled &&
      !document.querySelector("#bundlestack-announcement [data-bs-progress]")
    ) {
      standaloneProgress = true;
      var holder = document.getElementById("bundlestack-progress-standalone");
      if (!holder) {
        holder = document.createElement("div");
        holder.id = "bundlestack-progress-standalone";
        document.body.insertBefore(holder, document.body.firstChild);
      }
      holder.innerHTML = progressMarkup(config, state.cart);
    }
    if (standaloneProgress) trackOnce("widget:progress_bar", "progress_bar");
  }

  function renderPopup() {
    var config = state.config;
    if (!config) return;
    var popup = config.popup;
    if (!popup || !popup.enabled || !featureAllowed("popup")) return;
    var sessionKey = "bs_popup_session";
    var onceKey = "bs_popup_once";
    try {
      if (popup.frequency === "session" && sessionStorage.getItem(sessionKey)) return;
      if (popup.frequency === "once" && localStorage.getItem(onceKey)) return;
    } catch (e) { /* ignore storage errors */ }
    var delay = Math.max(0, Number(popup.delaySeconds) || 0) * 1000;
    window.setTimeout(function () {
      if (document.getElementById("bundlestack-popup") || !featureAllowed("popup")) return;
      var overlay = document.createElement("div");
      overlay.id = "bundlestack-popup";
      overlay.className = "bundlestack-popup";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.innerHTML =
        '<div class="bundlestack-popup__card"><button type="button" class="bundlestack-popup__close" aria-label="Close" data-bs-popup-close>&times;</button><h3>' +
        esc(popup.title) + "</h3><p>" + esc(popup.body) + "</p>" +
        (popup.buttonText
          ? '<a class="bundlestack-popup__cta" href="' + esc(popup.buttonUrl || "/collections/all") + '">' + esc(popup.buttonText) + "</a>"
          : "") + "</div>";
      document.body.appendChild(overlay);
      trackOnce("widget:popup", "popup");
      function close() {
        try {
          sessionStorage.setItem(sessionKey, "1");
          if (popup.frequency === "once") localStorage.setItem(onceKey, "1");
        } catch (e) { /* ignore storage errors */ }
        overlay.remove();
      }
      overlay.addEventListener("click", function (event) {
        if (event.target === overlay || event.target.closest("[data-bs-popup-close]")) close();
      });
      var cta = overlay.querySelector(".bundlestack-popup__cta");
      if (cta) cta.addEventListener("click", function () { track("widget:popup", "popup", "click"); });
    }, delay);
  }

  function renderStickyCart() {
    var config = state.config;
    if (!config || !config.stickyCart || !config.stickyCart.enabled || !featureAllowed("stickyCart")) return;
    var count = (state.cart && state.cart.item_count) || 0;
    var btn = document.getElementById("bundlestack-sticky-cart");
    if (count <= 0) {
      if (btn) btn.style.display = "none";
      return;
    }
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "bundlestack-sticky-cart";
      btn.type = "button";
      btn.className = "bundlestack-sticky-cart";
      document.body.appendChild(btn);
      btn.addEventListener("click", function () {
        track("widget:sticky_cart", "sticky_cart", "click");
        if (window.__bsOpenCart) window.__bsOpenCart();
        else window.location.href = rootPath + "cart";
      });
    }
    btn.style.display = "";
    btn.style.background = config.stickyCart.backgroundColor || "#121212";
    btn.style.color = config.stickyCart.textColor || "#ffffff";
    btn.innerHTML = esc(config.stickyCart.text || "View cart") + ' <span class="bundlestack-sticky-cart__count">' + count + "</span>";
    trackOnce("widget:sticky_cart", "sticky_cart");
  }

  function updateLiveElements() {
    updateProgressEls();
    renderStickyCart();
  }

  function applyConfig(data) {
    if (!data || data.plan !== "pro" || !data.storefront) return;
    state.plan = "pro";
    state.config = data.storefront;
    injectCss();
    var hasCartRule =
      state.config.customRules &&
      state.config.customRules.enabled &&
      (state.config.customRules.rules || []).some(function (rule) {
        return rule.condition === "cart_total" || rule.condition === "cart_quantity";
      });
    (hasCartRule ? getCart() : Promise.resolve()).then(function () {
      renderAnnouncement();
      injectHtml();
      renderPopup();
      renderStickyCart();
      window.dispatchEvent(new CustomEvent("bs:storefront-ready", { detail: state }));
    });
  }

  window.__bsStorefront = {
    rootPath: rootPath,
    PROXY: PROXY,
    state: state,
    esc: esc,
    money: money,
    track: track,
    trackOnce: trackOnce,
    featureAllowed: featureAllowed,
    getCart: getCart,
    progressMarkup: progressMarkup,
    updateLiveElements: updateLiveElements,
  };

  document.addEventListener("cart:updated", function () { getCart(true); });
  window.addEventListener("bs:cart-updated", function () { getCart(true); });

  function start() {
    fetch(PROXY + "?storefront=1", { credentials: "same-origin" })
      .then(function (response) { return response.json(); })
      .then(function (data) { applyConfig(data); })
      .catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
