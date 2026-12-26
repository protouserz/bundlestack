// Promotion summaries and the mix & match piece picker.
// Separate from the quantity-break widget so that file stays under 10KB.
(function () {
  function t(key, vars) {
    return window.__bsT ? window.__bsT(key, vars) : "";
  }

  function escapeHtml(value) {
    const el = document.createElement("div");
    el.textContent = value == null ? "" : String(value);
    return el.innerHTML;
  }

  function money(amount, currency) {
    const value = Number(amount);
    if (!isFinite(value)) return "";
    try {
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: currency || "USD",
      }).format(value);
    } catch {
      return "$" + value.toFixed(2);
    }
  }

  function cartRoot() {
    const root = window.Shopify && window.Shopify.routes && window.Shopify.routes.root;
    return root || "/";
  }

  function renderTextPromo(promo) {
    return (
      '<div class="bundlestack-widget__promo">' +
      '<p class="bundlestack-widget__promo-title">' +
      escapeHtml(promo.title || "Offer") +
      "</p>" +
      '<p class="bundlestack-widget__promo-summary">' +
      escapeHtml(promo.summary || "") +
      "</p></div>"
    );
  }

  function selectedCount(root, minItems) {
    const selected = root.querySelector(".bundlestack-widget__tier--selected");
    const qty = Number(selected && selected.getAttribute("data-min-qty")) || 0;
    return Math.max(minItems, Math.min(6, qty || minItems));
  }

  function markTiers(root, minItems) {
    root.querySelectorAll(".bundlestack-widget__tier").forEach(function (tier) {
      const qty = Number(tier.getAttribute("data-min-qty")) || 0;
      let badge = tier.querySelector(".bundlestack-widget__mix-badge");
      if (qty < minItems) {
        if (badge) badge.remove();
        return;
      }
      if (badge) return;
      badge = document.createElement("span");
      badge.className = "bundlestack-widget__mix-badge";
      badge.textContent = t("mixMatch") || "Mix & match";
      const meta = tier.querySelector(".bundlestack-widget__tier-meta") || tier;
      meta.appendChild(badge);
    });
  }

  function paintSlots(host, pieces, count, currency) {
    const slots = host.querySelector(".bundlestack-widget__mix-slots");
    if (!slots) return;
    const previous = [];
    slots.querySelectorAll(".bundlestack-widget__mix-piece").forEach(function (row) {
      previous.push({
        product: row.querySelector("[data-piece-product]")?.value,
        variant: row.querySelector("[data-piece-variant]")?.value,
      });
    });
    let html = "";
    for (let index = 0; index < count; index += 1) {
      const saved = previous[index];
      const productIndex = saved
        ? Number(saved.product)
        : index % pieces.length;
      const piece = pieces[productIndex] || pieces[0];
      const options = pieces
        .map(function (item, itemIndex) {
          return (
            '<option value="' +
            itemIndex +
            '"' +
            (itemIndex === productIndex ? " selected" : "") +
            ">" +
            escapeHtml(item.title) +
            "</option>"
          );
        })
        .join("");
      html +=
        '<div class="bundlestack-widget__mix-piece">' +
        '<img alt="" src="' +
        escapeHtml(piece.imageUrl || "") +
        '"' +
        (piece.imageUrl ? "" : " hidden") +
        ">" +
        "<div>" +
        '<p class="bundlestack-widget__mix-piece-label">' +
        escapeHtml(t("piece", { n: index + 1 }) || "Piece " + (index + 1)) +
        "</p>" +
        '<select data-piece-product aria-label="' +
        escapeHtml(t("piece", { n: index + 1 }) || "Piece") +
        '">' +
        options +
        "</select>" +
        '<select data-piece-variant></select>' +
        "</div>" +
        '<span class="bundlestack-widget__mix-price"></span>' +
        "</div>";
    }
    slots.innerHTML = html;
    slots.querySelectorAll(".bundlestack-widget__mix-piece").forEach(function (row, index) {
      const saved = previous[index];
      fillVariants(row, pieces, currency, saved && saved.variant);
    });
  }

  function fillVariants(row, pieces, currency, preferred) {
    const productSelect = row.querySelector("[data-piece-product]");
    const variantSelect = row.querySelector("[data-piece-variant]");
    const price = row.querySelector(".bundlestack-widget__mix-price");
    const image = row.querySelector("img");
    const piece = pieces[Number(productSelect.value)] || pieces[0];
    if (!piece) return;
    if (image) {
      if (piece.imageUrl) {
        image.src = piece.imageUrl;
        image.hidden = false;
      } else {
        image.hidden = true;
      }
    }
    const variants = piece.variants || [];
    variantSelect.innerHTML = variants
      .map(function (variant, index) {
        const label =
          !variant.title || variant.title === "Default Title"
            ? piece.title
            : variant.title;
        return (
          '<option value="' +
          index +
          '"' +
          (String(index) === String(preferred) ? " selected" : "") +
          ">" +
          escapeHtml(label) +
          "</option>"
        );
      })
      .join("");
    variantSelect.hidden = variants.length < 2;
    const chosen = variants[Number(variantSelect.value)] || variants[0];
    if (price) price.textContent = chosen ? money(chosen.price, currency) : "";
  }

  function isVertical(root) {
    return (
      !root.classList.contains("bundlestack-widget--row") &&
      !root.classList.contains("bundlestack-widget--wrap")
    );
  }

  function placeMix(root, host) {
    const selected = root.querySelector(".bundlestack-widget__tier--selected");
    const nest = isVertical(root) && selected;
    host.classList.toggle("bundlestack-widget__mix--in-tier", Boolean(nest));
    if (nest) {
      if (host.previousElementSibling !== selected) {
        selected.insertAdjacentElement("afterend", host);
      }
      return;
    }
    const promos = root.querySelector(".bundlestack-widget__promos");
    if (promos && host.parentElement !== promos) promos.appendChild(host);
  }

  function setVariantPickerHidden(root, hidden) {
    const scope =
      root.closest("product-info") ||
      root.closest(".product") ||
      root.parentElement;
    if (scope) scope.classList.toggle("bundlestack-mix-active", hidden);
  }

  function renderMix(root, promo) {
    const pieces = promo.pieces || [];
    const minItems = Math.max(
      2,
      Number(promo.config && promo.config.minItems) || 2,
    );
    const currency = root.dataset.currency || "USD";
    const host = document.createElement("div");
    host.className = "bundlestack-widget__mix";
    host.innerHTML =
      '<p class="bundlestack-widget__mix-title">' +
      escapeHtml(t("mixMatch") || "Mix & match") +
      "</p>" +
      '<p class="bundlestack-widget__mix-hint">' +
      escapeHtml(
        t("mixHint", { count: minItems }) ||
          "Mix and match any " + minItems + " items. Choose a product for each piece.",
      ) +
      "</p>" +
      '<div class="bundlestack-widget__mix-slots"></div>' +
      '<button type="button" class="bundlestack-widget__mix-add">' +
      escapeHtml(t("addMix") || "Add mix to cart") +
      "</button>" +
      '<p class="bundlestack-widget__mix-status" hidden></p>';
    host.addEventListener("change", function (event) {
      const row = event.target.closest(".bundlestack-widget__mix-piece");
      if (!row) return;
      if (event.target.hasAttribute("data-piece-product")) {
        fillVariants(row, pieces, currency);
      } else {
        fillVariants(row, pieces, currency, event.target.value);
      }
    });
    host.querySelector(".bundlestack-widget__mix-add").addEventListener("click", function () {
      addMix(host, pieces);
    });
    function syncMixCount() {
      const count = selectedCount(root, minItems);
      const hint = host.querySelector(".bundlestack-widget__mix-hint");
      if (hint) {
        hint.textContent =
          t("mixHint", { count: count }) ||
          "Mix and match any " + count + " items. Choose a product for each piece.";
      }
      markTiers(root, minItems);
      paintSlots(host, pieces, count, currency);
      placeMix(root, host);
    }
    root.addEventListener("click", function (event) {
      if (!event.target.closest(".bundlestack-widget__tier")) return;
      window.setTimeout(syncMixCount, 0);
    });
    const tiers = root.querySelector(".bundlestack-widget__tiers");
    if (tiers) {
      new MutationObserver(function () {
        markTiers(root, minItems);
        placeMix(root, host);
      }).observe(tiers, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class"],
      });
    }
    setVariantPickerHidden(root, true);
    syncMixCount();
    return host;
  }

  function addMix(host, pieces) {
    const status = host.querySelector(".bundlestack-widget__mix-status");
    const items = [];
    host.querySelectorAll(".bundlestack-widget__mix-piece").forEach(function (row) {
      const piece = pieces[Number(row.querySelector("[data-piece-product]").value)];
      const variant = piece && piece.variants[Number(row.querySelector("[data-piece-variant]").value)];
      if (!variant || variant.available === false) return;
      const existing = items.find(function (item) {
        return item.id === variant.id;
      });
      if (existing) existing.quantity += 1;
      else items.push({ id: Number(variant.id), quantity: 1 });
    });
    if (items.length === 0) {
      status.hidden = false;
      status.textContent = t("mixEmpty") || "Choose an available product for each piece.";
      return;
    }
    status.hidden = true;
    fetch(cartRoot() + "cart/add.js", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ items: items }),
    })
      .then(function (res) {
        if (!res.ok) throw new Error("cart");
        window.location.href = cartRoot() + "cart";
      })
      .catch(function () {
        status.hidden = false;
        status.textContent = t("mixError") || "Could not add this mix. Try again.";
      });
  }

  function collectionMixPromo(offer) {
    if (!offer || offer.offerType === "bogo") return null;
    if (!(offer.collectionIds && offer.collectionIds.length)) return null;
    if (!(offer.pieces && offer.pieces.length > 1)) return null;
    const minItems = (offer.tiers || []).reduce(function (min, tier) {
      const qty = Math.max(1, Math.floor(Number(tier.minQty)) || 1);
      return min === 0 || qty < min ? qty : min;
    }, 0);
    if (minItems < 2) return null;
    return {
      promotionType: "mix_match",
      pieces: offer.pieces,
      config: { minItems: minItems },
    };
  }

  function renderPromos(root, promotions, offer) {
    let host = root.querySelector(".bundlestack-widget__promos");
    if (!host) {
      host = document.createElement("div");
      host.className = "bundlestack-widget__promos";
      root.appendChild(host);
    }
    host.innerHTML = "";
    const collectionMix = collectionMixPromo(offer);
    if (collectionMix) {
      const mix = renderMix(root, collectionMix);
      if (!mix.parentNode) host.appendChild(mix);
    }
    promotions.forEach(function (promo) {
      if (promo.promotionType === "mix_match" && promo.pieces && promo.pieces.length) {
        const mix = renderMix(root, promo);
        if (!mix.parentNode) host.appendChild(mix);
        return;
      }
      host.insertAdjacentHTML("beforeend", renderTextPromo(promo));
    });
  }

  function show(root) {
    root.classList.remove(
      "bundlestack-widget--pending",
      "bundlestack-widget--hidden",
    );
    root.removeAttribute("hidden");
    root.style.removeProperty("display");
  }

  function load(root) {
    const productId = root.dataset.productId;
    const proxyPath = root.dataset.proxyPath;
    if (!productId || !proxyPath) return;
    const url = proxyPath + "?product_id=" + encodeURIComponent(productId);
    const fetchJson =
      window.__bundlestackFetchJson ||
      function (path) {
        return fetch(path).then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json();
        });
      };
    fetchJson(url)
      .then(function (data) {
        const promotions = data.promotions || [];
        const offer = (data.offers || [])[0];
        if (promotions.length === 0 && !collectionMixPromo(offer)) return;
        renderPromos(root, promotions, offer);
        show(root);
      })
      .catch(function () {});
  }

  function init() {
    document.querySelectorAll(".bundlestack-widget").forEach(load);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
