// BundleStack Pro cart drawer: slide-over cart with progress bar and upsells.
(function () {
  if (window.__bundlestackDrawerInit) return;
  window.__bundlestackDrawerInit = true;
  var S = window.__bsStorefront;
  if (!S) return;
  var state = S.state;
  var rootPath = S.rootPath;
  var PROXY = S.PROXY;
  var esc = S.esc;
  var money = S.money;
  var track = S.track;
  var trackOnce = S.trackOnce;
  var featureAllowed = S.featureAllowed;

  function themeDrawer() {
    return (
      document.querySelector("cart-drawer") ||
      document.querySelector("#CartDrawer") ||
      document.querySelector(".cart-drawer")
    );
  }

  function darkOpenThemeDrawer() {
    var drawer = themeDrawer();
    if (!drawer) return false;
    if (typeof drawer.open === "function") {
      drawer.open();
      return true;
    }
    return false;
  }

  function ensureDrawer() {
    var config = state.config;
    if (!config || !config.cartDrawer || !config.cartDrawer.enabled) return null;
    if (!featureAllowed("cartDrawer")) return null;
    var overlay = document.getElementById("bundlestack-drawer-overlay");
    if (overlay) return overlay;
    overlay = document.createElement("div");
    overlay.id = "bundlestack-drawer-overlay";
    overlay.className = "bundlestack-drawer-overlay";
    overlay.hidden = true;
    overlay.innerHTML =
      '<aside class="bundlestack-drawer" role="dialog" aria-modal="true" aria-label="' +
      esc(config.cartDrawer.title || "Cart") +
      '"><div class="bundlestack-drawer__head"><div><h2 class="bundlestack-drawer__title">' +
      esc(config.cartDrawer.title || "Your cart") +
      "</h2>" +
      (config.cartDrawer.subtitle
        ? '<p class="bundlestack-drawer__subtitle">' + esc(config.cartDrawer.subtitle) + "</p>"
        : "") +
      '</div><button type="button" class="bundlestack-drawer__close" aria-label="Close" data-bs-drawer-close>&times;</button></div><div class="bundlestack-drawer__body"></div><div class="bundlestack-drawer__foot"></div></aside>';
    document.body.appendChild(overlay);
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay || event.target.closest("[data-bs-drawer-close]")) closeDrawer();
    });
    return overlay;
  }

  function closeDrawer() {
    var overlay = document.getElementById("bundlestack-drawer-overlay");
    if (overlay) overlay.hidden = true;
    state.drawerOpen = false;
    document.documentElement.classList.remove("bundlestack-drawer-open");
  }

  function openDrawer() {
    var config = state.config;
    if (!config || !config.cartDrawer || !config.cartDrawer.enabled) {
      window.location.href = rootPath + "cart";
      return;
    }
    if (themeDrawer() && darkOpenThemeDrawer()) {
      track("widget:cart_drawer", "cart_drawer", "click");
      return;
    }
    if (!featureAllowed("cartDrawer")) {
      window.location.href = rootPath + "cart";
      return;
    }
    var overlay = ensureDrawer();
    if (!overlay) {
      window.location.href = rootPath + "cart";
      return;
    }
    overlay.hidden = false;
    state.drawerOpen = true;
    document.documentElement.classList.add("bundlestack-drawer-open");
    trackOnce("widget:cart_drawer", "cart_drawer");
    renderDrawer();
  }
  window.__bsOpenCart = openDrawer;

  function drawerProgress(config, cart) {
    if (featureAllowed("progressBar") && config.progressBar && config.progressBar.enabled) {
      return S.progressMarkup(config, cart);
    }
    var cfg = config.cartDrawer;
    if (!cfg.showProgress) return "";
    var threshold = Math.max(1, Number(cfg.progressThreshold) || 1);
    var total = Number(cart.total_price || 0) / 100;
    var pct = Math.max(0, Math.min(100, Math.round((total / threshold) * 100)));
    var message =
      pct >= 100
        ? (config.progressBar && config.progressBar.achievedMessage) || "Unlocked"
        : String((config.progressBar && config.progressBar.message) || "Spend {amount} more")
            .replace("{amount}", money(Math.max(0, threshold - total) * 100))
            .replace("{gift}", "Free shipping");
    return (
      '<div class="bundlestack-progress"><div class="bundlestack-progress__label"><span>' +
      esc(message) +
      '</span></div><div class="bundlestack-progress__track"><div class="bundlestack-progress__bar" style="width:' +
      pct +
      '%"></div></div></div>'
    );
  }

  function renderDrawer() {
    var overlay = document.getElementById("bundlestack-drawer-overlay");
    if (!overlay || !state.config) return;
    var config = state.config;
    var body = overlay.querySelector(".bundlestack-drawer__body");
    var foot = overlay.querySelector(".bundlestack-drawer__foot");
    if (!body || !foot) return;
    S.getCart(true).then(function (cart) {
      var items = cart.items || [];
      var html = drawerProgress(config, cart);
      if (items.length === 0) {
        body.innerHTML = html + '<p class="bundlestack-drawer__empty">' + esc(config.cartDrawer.emptyText || "Your cart is empty.") + "</p>";
        foot.innerHTML = "";
        return;
      }
      html += '<div class="bundlestack-drawer__lines">';
      items.forEach(function (item) {
        html +=
          '<div class="bundlestack-drawer__line">' +
          (item.image ? '<img src="' + esc(item.image) + '" alt="" width="56" height="56">' : "") +
          '<div class="bundlestack-drawer__line-meta"><p>' + esc(item.product_title || item.title) +
          "</p><span>" + esc(item.quantity) + " × " + esc(money(item.final_price != null ? item.final_price : item.price)) + "</span></div></div>";
      });
      html += '</div><div class="bundlestack-drawer__upsells" id="bs-drawer-upsells"></div>';
      body.innerHTML = html;
      foot.innerHTML =
        '<div class="bundlestack-drawer__subtotal"><span>Subtotal</span><strong>' + esc(money(cart.total_price)) +
        '</strong></div><a class="bundlestack-drawer__checkout" href="' + rootPath + 'checkout">Checkout</a><a class="bundlestack-drawer__view-cart" href="' + rootPath + 'cart">View cart</a>';
      var ids = [];
      items.forEach(function (item) {
        if (item.product_id && ids.indexOf(item.product_id) < 0) ids.push(item.product_id);
      });
      if (!ids.length) return;
      fetch(PROXY + "?cart=1&product_ids=" + encodeURIComponent(ids.join(",")), { credentials: "same-origin" })
        .then(function (response) { return response.json(); })
        .then(function (data) {
          var upsells = document.getElementById("bs-drawer-upsells");
          if (!upsells) return;
          var seen = {};
          var out = "";
          (data.promotions || []).forEach(function (promo) {
            (promo.recommended || []).forEach(function (item) {
              if (!item || item.available === false || !item.variantId) return;
              if (seen[item.variantId]) return;
              var id = String(item.productId || "").replace(/\D/g, "");
              var inCart = items.some(function (line) { return String(line.product_id) === id; });
              if (inCart) return;
              seen[item.variantId] = true;
              out +=
                '<div class="bundlestack-drawer__upsell"><img src="' + esc(item.imageUrl || "") + '" alt="" width="48" height="48"><div class="bundlestack-drawer__upsell-meta"><p>' +
                esc(item.title) + "</p><span>" + esc(money(item.priceCents)) +
                (promo.summary ? " · " + esc(promo.summary) : "") +
                '</span></div><button type="button" data-bs-upsell-variant="' + esc(item.variantId) + '" data-bs-upsell-id="' + esc(promo.id || "") + '">Add</button></div>';
            });
          });
          if (!out) return;
          upsells.innerHTML = '<p class="bundlestack-drawer__upsell-title">' + esc(config.cartDrawer.upsellTitle || "Frequently bought together") + "</p>" + out;
          trackOnce("widget:cart_drawer_upsells", "cart_drawer");
        })
        .catch(function () {});
    });
  }

  document.addEventListener("click", function (event) {
    var btn = event.target.closest && event.target.closest("[data-bs-upsell-variant]");
    if (!btn) return;
    event.preventDefault();
    btn.disabled = true;
    fetch(rootPath + "cart/add.js", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ items: [{ id: Number(btn.getAttribute("data-bs-upsell-variant")), quantity: 1 }] }),
    })
      .then(function (response) {
        if (!response.ok) throw new Error("cart");
        track(btn.getAttribute("data-bs-upsell-id") || "widget:cart_drawer_upsells", "cart_drawer", "add_to_cart");
        return S.getCart(true);
      })
      .then(function () { renderDrawer(); })
      .catch(function () { btn.disabled = false; });
  });

  var originalFetch = window.fetch;
  if (originalFetch) {
    window.fetch = function () {
      var args = arguments;
      var url = String((args[0] && args[0].url) || args[0] || "");
      return originalFetch.apply(this, args).then(function (response) {
        if (/\/cart\/(add|change|update)/.test(url)) {
          window.setTimeout(function () {
            S.getCart(true).then(function () {
              var config = state.config;
              if (
                config && config.cartDrawer && config.cartDrawer.enabled &&
                config.cartDrawer.openOnAdd && !themeDrawer() && featureAllowed("cartDrawer")
              ) {
                openDrawer();
              }
              if (state.drawerOpen) renderDrawer();
            });
          }, 150);
        }
        return response;
      });
    };
  }

  if (state.config) renderDrawerIfOpen();
  window.addEventListener("bs:storefront-ready", function () {
    S.getCart();
  });
  document.addEventListener("cart:updated", function () {
    if (state.drawerOpen) renderDrawer();
  });
  function renderDrawerIfOpen() {
    if (state.drawerOpen) renderDrawer();
  }
})();
