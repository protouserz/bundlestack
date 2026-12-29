/* global Shopify */
(function () {
  if (window.__bundlestackGiftsInit) return;
  window.__bundlestackGiftsInit = true;

  var busy = false;
  var wrapped = false;
  var MARK = "_bs_gift";

  function root() {
    return (window.Shopify && Shopify.routes && Shopify.routes.root) || "/";
  }

  function num(v) {
    var m = String(v || "").match(/(\d+)$/);
    return m ? Number(m[1]) : Number(v) || 0;
  }

  function marked(item) {
    return item && item.properties && item.properties[MARK];
  }

  function qualifies(p, cart) {
    var c = p.config || {};
    if (!c.autoAdd) return false;
    var gifts = {};
    var ids = p.productIds || [];
    var qty = 0;
    var sub = 0;
    (p.giftProductIds || c.giftProductIds || []).forEach(function (id) {
      gifts[id] = 1;
      gifts[num(id)] = 1;
    });
    (cart.items || []).forEach(function (item) {
      var pid = "gid://shopify/Product/" + item.product_id;
      if (marked(item) || gifts[pid] || gifts[item.product_id]) return;
      if (ids.length && ids.indexOf(pid) < 0 && ids.indexOf(String(item.product_id)) < 0) {
        return;
      }
      qty += item.quantity;
      sub += (item.final_line_price || item.line_price || 0) / 100;
    });
    if (c.minQuantity != null && qty < Number(c.minQuantity)) return false;
    if (c.minSubtotal != null && sub < Number(c.minSubtotal)) return false;
    if (c.minQuantity == null && c.minSubtotal == null && qty < 1) return false;
    return true;
  }

  function have(cart, id) {
    var n = 0;
    (cart.items || []).forEach(function (item) {
      if (Number(item.variant_id) === Number(id)) n += item.quantity;
    });
    return n;
  }

  function progressiveSubtotal(promo, cart) {
    var c = promo.config || {};
    var giftIds = {};
    (promo.giftProductIds || c.giftProductIds || []).forEach(function (id) {
      giftIds[id] = 1;
      giftIds[num(id)] = 1;
    });
    (c.milestones || []).forEach(function (milestone) {
      if (milestone && milestone.giftProductId) {
        giftIds[milestone.giftProductId] = 1;
        giftIds[num(milestone.giftProductId)] = 1;
      }
    });
    var ids = promo.productIds || [];
    var subtotal = 0;
    (cart.items || []).forEach(function (item) {
      var pid = "gid://shopify/Product/" + item.product_id;
      if (marked(item) || giftIds[pid] || giftIds[item.product_id]) return;
      if (
        ids.length &&
        ids.indexOf(pid) < 0 &&
        ids.indexOf(String(item.product_id)) < 0
      ) {
        return;
      }
      subtotal += (item.final_line_price || item.line_price || 0) / 100;
    });
    return subtotal;
  }

  function paintProgress(progressByPromo) {
    document
      .querySelectorAll(".bundlestack-widget__gift--progressive")
      .forEach(function (box) {
        var promoId = box.getAttribute("data-promo-id") || "";
        if (!(promoId in progressByPromo)) return;
        var subtotal = progressByPromo[promoId];
        box.classList.toggle("bundlestack-widget__gift--unlocked", subtotal > 0);
        box.querySelectorAll(".bundlestack-widget__gift-milestone").forEach(
          function (row) {
            var threshold = Number(row.getAttribute("data-threshold")) || 0;
            var unlocked = threshold > 0 && subtotal >= threshold;
            row.classList.toggle(
              "bundlestack-widget__gift-milestone--unlocked",
              unlocked,
            );
            row.setAttribute("aria-current", unlocked ? "true" : "false");
            if (unlocked && threshold > 0) {
              box.classList.add("bundlestack-widget__gift--unlocked");
            }
          },
        );
      });
  }

  function ping() {
    try {
      document.dispatchEvent(new CustomEvent("cart:updated"));
    } catch (e) {
      /* noop */
    }
  }

  function widgetTargets() {
    var seen = {};
    var targets = [];
    document.querySelectorAll(".bundlestack-widget").forEach(function (w) {
      var productId = w.dataset.productId;
      var proxy = w.dataset.proxyPath;
      if (!productId || !proxy) return;
      var key = productId + "|" + proxy;
      if (seen[key]) return;
      seen[key] = 1;
      targets.push({ productId: productId, proxy: proxy });
    });
    return targets;
  }

  function run() {
    if (busy) return;
    var targets = widgetTargets();
    if (!targets.length) return;
    busy = true;
    var get =
      window.__bundlestackFetchJson ||
      function (u) {
        return fetch(u).then(function (r) {
          if (!r.ok) throw new Error("HTTP");
          return r.json();
        });
      };
    var requests = targets.map(function (t) {
      return get(t.proxy + "?product_id=" + encodeURIComponent(t.productId)).catch(function () {
        return { promotions: [] };
      });
    });
    Promise.all(
      requests.concat([
        fetch(root() + "cart.js").then(function (r) {
          return r.json();
        }),
      ]),
    )
      .then(function (results) {
        var adds = [];
        var updates = {};
        var cart = results[results.length - 1] || {};
        var keep = {};
        var seenPromos = {};
        var progressByPromo = {};
        results.slice(0, results.length - 1).forEach(function (data) {
          ((data && data.promotions) || []).forEach(function (p) {
            if (!p) return;
            var promoKey = p.id || p.title || "";
            if (promoKey && seenPromos[promoKey]) return;
            if (promoKey) seenPromos[promoKey] = 1;

            if (p.promotionType === "progressive_gifts") {
              var config = p.config || {};
              var milestones = (config.milestones || []).slice().sort(function (a, b) {
                return (Number(a.threshold) || 0) - (Number(b.threshold) || 0);
              });
              var subtotal = progressiveSubtotal(p, cart);
              if (p.id) progressByPromo[p.id] = subtotal;
              var variantByProduct = {};
              (p.giftVariants || []).forEach(function (v) {
                if (v && v.productId) variantByProduct[v.productId] = v;
              });
              var eligible = {};
              var giftProducts = {};
              (p.giftProductIds || config.giftProductIds || []).forEach(function (id) {
                giftProducts[id] = 1;
              });
              milestones.forEach(function (milestone, index) {
                var giftId = milestone && milestone.giftProductId;
                if (!giftId) return;
                giftProducts[giftId] = 1;
                var threshold = Number(milestone.threshold) || 0;
                if (threshold <= 0 || subtotal < threshold) return;
                var qty = Math.max(
                  1,
                  Math.floor(Number(milestone.giftQuantity) || 1),
                );
                var variant =
                  variantByProduct[giftId] ||
                  (p.giftVariants || [])[
                    milestone.giftIndex != null ? milestone.giftIndex : index
                  ];
                if (!variant || variant.available === false) return;
                eligible[variant.id] = (eligible[variant.id] || 0) + qty;
              });
              Object.keys(eligible).forEach(function (variantId) {
                keep[variantId] = 1;
                var miss = eligible[variantId] - have(cart, variantId);
                if (miss > 0) {
                  var giftRow = { id: Number(variantId), quantity: miss };
                  giftRow.properties = {};
                  giftRow.properties[MARK] = "1";
                  adds.push(giftRow);
                }
              });
              return;
            }

            if (p.promotionType !== "free_gift") return;
            var ok = qualifies(p, cart);
            var need = Math.max(1, Number(p.config && p.config.giftQuantity) || 1);
            (p.giftVariants || []).forEach(function (v) {
              if (!v || v.available === false) return;
              if (ok) {
                keep[v.id] = 1;
                var miss = need - have(cart, v.id);
                if (miss > 0) {
                  var row = { id: Number(v.id), quantity: miss };
                  row.properties = {};
                  row.properties[MARK] = "1";
                  adds.push(row);
                }
              }
            });
          });
        });
        window.__bundlestackGiftProgress = progressByPromo;
        paintProgress(progressByPromo);
        try {
          document.dispatchEvent(new CustomEvent("bundlestack:gift-progress"));
        } catch (e) {
          /* noop */
        }
        (cart.items || []).forEach(function (item) {
          if (marked(item) && !keep[item.variant_id]) updates[item.key] = 0;
        });
        var job = Promise.resolve();
        if (adds.length) {
          job = job.then(function () {
            return fetch(root() + "cart/add.js", {
              method: "POST",
              headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify({ items: adds }),
            });
          });
        }
        if (Object.keys(updates).length) {
          job = job.then(function () {
            return fetch(root() + "cart/update.js", {
              method: "POST",
              headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify({ updates: updates }),
            });
          });
        }
        return job.then(function (res) {
          if (adds.length || Object.keys(updates).length) ping();
          return res;
        });
      })
      .catch(function () {})
      .then(function () {
        busy = false;
      });
  }

  function wrap() {
    if (wrapped || !window.fetch) return;
    wrapped = true;
    var orig = window.fetch;
    window.fetch = function () {
      var args = arguments;
      var url = String((args[0] && args[0].url) || args[0] || "");
      return orig.apply(this, args).then(function (res) {
        if (/\/cart\/(add|change|update)/.test(url)) window.setTimeout(run, 80);
        return res;
      });
    };
  }

  document.addEventListener("bundlestack:gift-progress", function () {
    if (window.__bundlestackGiftProgress) {
      paintProgress(window.__bundlestackGiftProgress);
    }
  });

  wrap();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
