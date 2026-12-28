// Cart-drawer and cart-page FBT offers. Separate so widget JS stays under 10KB.
(function () {
  if (window.__bundlestackCartInit) return;
  window.__bundlestackCartInit = true;

  var busy = false;
  var queued = false;

  function t(key, fallback) {
    return (window.__bsT && window.__bsT(key)) || fallback;
  }

  function root() {
    return (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || "/";
  }

  function escapeHtml(value) {
    var el = document.createElement("div");
    el.textContent = value == null ? "" : String(value);
    return el.innerHTML;
  }

  function money(cents, currency) {
    var value = Number(cents) / 100;
    if (!isFinite(value)) return "";
    try {
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: currency || "USD",
      }).format(value);
    } catch (e) {
      return "$" + value.toFixed(2);
    }
  }

  function numericId(value) {
    var match = String(value || "").match(/(\d+)$/);
    return match ? match[1] : "";
  }

  function host() {
    return (
      document.querySelector("cart-drawer .drawer__inner") ||
      document.querySelector("cart-drawer") ||
      document.querySelector("#CartDrawer") ||
      document.querySelector(".cart-drawer") ||
      document.querySelector("#main-cart-items") ||
      document.querySelector('form[action$="/cart"]') ||
      document.querySelector('form[action*="/cart"]')
    );
  }

  function inCart(cart, productId) {
    var id = numericId(productId);
    return (cart.items || []).some(function (item) {
      return String(item.product_id) === id;
    });
  }

  function proxyUrl(ids) {
    return (
      root() +
      "apps/bundlestack/offers?cart=1&product_ids=" +
      encodeURIComponent(ids.join(","))
    );
  }

  function render(cart, promotions) {
    var mount = host();
    var box = document.getElementById("bundlestack-cart-offers");
    if (!mount) {
      if (box) box.remove();
      return;
    }
    var html = "";
    var seen = {};
    (promotions || []).forEach(function (promo) {
      (promo.recommended || []).forEach(function (item) {
        if (!item || item.available === false || !item.variantId) return;
        if (inCart(cart, item.productId)) return;
        if (seen[item.variantId]) return;
        seen[item.variantId] = true;
        html +=
          '<div class="bundlestack-cart-offers__item">' +
          (item.imageUrl
            ? '<img src="' +
              escapeHtml(item.imageUrl) +
              '" alt="" width="56" height="56">'
            : "") +
          '<div class="bundlestack-cart-offers__meta"><p class="bundlestack-cart-offers__name">' +
          escapeHtml(item.title) +
          '</p><p class="bundlestack-cart-offers__price">' +
          escapeHtml(money(item.priceCents, cart.currency)) +
          (promo.summary ? " · " + escapeHtml(promo.summary) : "") +
          '</p></div><button type="button" data-variant="' +
          escapeHtml(item.variantId) +
          '">' +
          escapeHtml(t("cartAdd", "Add")) +
          "</button></div>";
      });
    });
    if (!html) {
      if (box) box.remove();
      return;
    }
    if (!box) {
      box = document.createElement("div");
      box.id = "bundlestack-cart-offers";
      box.className = "bundlestack-cart-offers";
    }
    box.innerHTML =
      '<p class="bundlestack-cart-offers__title">' +
      escapeHtml(t("cartTitle", "Frequently bought together")) +
      "</p>" +
      html;
    if (!box.parentNode) {
      var footer =
        mount.querySelector(".drawer__footer") ||
        mount.querySelector(".cart__footer") ||
        mount.querySelector('[name="checkout"]');
      if (footer && footer.parentNode) footer.parentNode.insertBefore(box, footer);
      else mount.appendChild(box);
    }
  }

  function refreshDrawer() {
    var drawer = document.querySelector("cart-drawer");
    if (!drawer || typeof drawer.getSectionsToRender !== "function") {
      document.dispatchEvent(new CustomEvent("cart:updated"));
      return Promise.resolve();
    }
    var ids = drawer
      .getSectionsToRender()
      .map(function (section) {
        return section.id;
      })
      .filter(Boolean);
    if (!ids.length) return Promise.resolve();
    return fetch(
      window.location.pathname + "?sections=" + encodeURIComponent(ids.join(",")),
      { credentials: "same-origin" },
    )
      .then(function (response) {
        return response.json();
      })
      .then(function (sections) {
        if (typeof drawer.renderContents === "function") {
          drawer.renderContents({ sections: sections });
        }
      })
      .catch(function () {});
  }

  function run() {
    if (busy) {
      queued = true;
      return;
    }
    busy = true;
    fetch(root() + "cart.js", { credentials: "same-origin" })
      .then(function (response) {
        return response.json();
      })
      .then(function (cart) {
        var ids = [];
        (cart.items || []).forEach(function (item) {
          if (item.product_id && ids.indexOf(item.product_id) < 0) {
            ids.push(item.product_id);
          }
        });
        if (!ids.length) {
          render(cart, []);
          return null;
        }
        return fetch(proxyUrl(ids), { credentials: "same-origin" })
          .then(function (response) {
            return response.json();
          })
          .then(function (data) {
            render(cart, data.promotions || []);
          });
      })
      .catch(function () {})
      .then(function () {
        busy = false;
        if (queued) {
          queued = false;
          run();
        }
      });
  }

  document.addEventListener("click", function (event) {
    var btn =
      event.target.closest &&
      event.target.closest("#bundlestack-cart-offers button[data-variant]");
    if (!btn) return;
    event.preventDefault();
    btn.disabled = true;
    fetch(root() + "cart/add.js", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        items: [{ id: Number(btn.getAttribute("data-variant")), quantity: 1 }],
      }),
    })
      .then(function (response) {
        if (!response.ok) throw new Error("cart");
        return refreshDrawer();
      })
      .then(function () {
        if (!document.querySelector("cart-drawer")) {
          window.location.href = root() + "cart";
          return;
        }
        run();
      })
      .catch(function () {
        btn.disabled = false;
      });
  });

  if (window.fetch) {
    var originalFetch = window.fetch;
    window.fetch = function () {
      var args = arguments;
      var url = String((args[0] && args[0].url) || args[0] || "");
      return originalFetch.apply(this, args).then(function (response) {
        if (/\/cart\/(add|change|update)/.test(url)) window.setTimeout(run, 120);
        return response;
      });
    };
  }

  document.addEventListener("cart:updated", function () {
    window.setTimeout(run, 80);
  });

  var drawer = document.querySelector("cart-drawer, #CartDrawer, .cart-drawer");
  if (drawer && window.MutationObserver) {
    new MutationObserver(function () {
      if (!document.getElementById("bundlestack-cart-offers") && host()) {
        window.setTimeout(run, 60);
      }
    }).observe(drawer, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
