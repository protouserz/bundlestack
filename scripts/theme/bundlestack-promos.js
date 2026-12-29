// Promotion summaries and the mix & match piece picker.
// Separate from the quantity-break widget so that file stays under 10KB.
(function () {
  function t(key, vars) {
    return window.__bsT ? window.__bsT(key, vars) : "";
  }

  function localizeBadge(text) {
    const raw = String(text ?? "").trim();
    if (!raw) return "";
    const keyMap = {
      "most popular": "badgeMostPopular",
      "best seller": "badgeBestSeller",
      "bestseller": "badgeBestSeller",
      "trending": "badgeTrending",
      "best value": "badgeBestValue",
      "subscribe & save": "badgeSubscribeSave",
      "subscribe and save": "badgeSubscribeSave",
      "bundle deal": "badgeBundleDeal",
      "free gift": "badgeFreeGift",
      "progressive gifts": "badgeProgressiveGifts",
    };
    const emojiMatch = raw.match(
      /([\u2600-\u27BF]|[\uD83C-\uDBFF][\uDC00-\uDFFF])+$/
    );
    const emoji = emojiMatch ? emojiMatch[0] : "";
    const core = raw
      .slice(0, raw.length - emoji.length)
      .trim()
      .toLowerCase();
    const key = keyMap[core];
    const translated = key ? t(key) : "";
    if (!translated) return raw;
    return emoji ? `${translated} ${emoji}` : translated;
  }

  function localizeMilestoneLabel(label) {
    const raw = String(label ?? "").trim();
    if (!raw) return "";
    if (/^free gift unlocked$/i.test(raw)) {
      return t("freeGiftUnlocked") || raw;
    }
    const match = /^spend\s+(.+?)\s+[—–-]\s+unlock\s+(.+)$/i.exec(raw);
    if (match) {
      const translated = t("spendUnlock", {
        amount: match[1],
        gift: match[2],
      });
      if (translated) return translated;
    }
    return raw;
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
    const badge = promo.config && promo.config.badge;
    return (
      '<div class="bundlestack-widget__promo">' +
      (badge
        ? '<span class="bundlestack-widget__promo-badge">' +
          escapeHtml(localizeBadge(badge)) +
          "</span>"
        : "") +
      '<p class="bundlestack-widget__promo-title">' +
      escapeHtml(promo.title || "Offer") +
      "</p>" +
      '<p class="bundlestack-widget__promo-summary">' +
      escapeHtml(promo.summary || "") +
      "</p></div>"
    );
  }

  function selectedQty(root) {
    const selected = root.querySelector(".bundlestack-widget__tier--selected");
    return Number(selected && selected.getAttribute("data-min-qty")) || 0;
  }

  function selectedCount(root, minItems) {
    const qty = selectedQty(root);
    return Math.max(minItems, Math.min(6, qty || minItems));
  }

  function mixShouldShow(root, minItems) {
    const tiers = root.querySelector(".bundlestack-widget__tiers");
    if (!tiers || !tiers.querySelector(".bundlestack-widget__tier")) return true;
    return selectedQty(root) >= minItems;
  }

  function nextMixMotion(host) {
    const next = String((Number(host.dataset.mixMotion) || 0) + 1);
    host.dataset.mixMotion = next;
    return next;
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

  function pieceCollections(piece) {
    if (piece.collectionIds && piece.collectionIds.length) return piece.collectionIds;
    if (piece.collectionId) return [piece.collectionId];
    return [];
  }

  function collectionsFor(promo, pieces) {
    const listed = [];
    const seen = {};
    function add(id, title) {
      if (!id || seen[id]) return;
      seen[id] = true;
      listed.push({ id: id, title: title || id });
    }
    (promo.collections || []).forEach(function (collection) {
      add(collection.id, collection.title);
    });
    pieces.forEach(function (piece) {
      pieceCollections(piece).forEach(function (id) {
        add(id, piece.collectionTitle);
      });
    });
    return listed.filter(function (collection) {
      return pieces.some(function (piece) {
        const ids = pieceCollections(piece);
        return ids.length === 0 || ids.indexOf(collection.id) !== -1;
      });
    });
  }

  function piecesInCollection(pieces, collectionId) {
    if (!collectionId) return pieces;
    const matched = pieces.filter(function (piece) {
      const ids = pieceCollections(piece);
      return ids.length === 0 || ids.indexOf(collectionId) !== -1;
    });
    return matched.length ? matched : pieces;
  }

  function productOptions(pieces, selectedIndex) {
    return pieces
      .map(function (item) {
        const itemIndex = item._index;
        return (
          '<option value="' +
          itemIndex +
          '"' +
          (itemIndex === selectedIndex ? " selected" : "") +
          ">" +
          escapeHtml(item.title) +
          "</option>"
        );
      })
      .join("");
  }

  function indexedPieces(pieces) {
    return pieces.map(function (piece, index) {
      return {
        id: piece.id,
        title: piece.title,
        imageUrl: piece.imageUrl,
        variants: piece.variants,
        collectionIds: piece.collectionIds,
        collectionId: piece.collectionId,
        collectionTitle: piece.collectionTitle,
        _index: index,
      };
    });
  }

  function detailedMix(root) {
    return root.classList.contains("bundlestack-widget--mix-detailed");
  }

  function applyMixStyle(root, look) {
    root.classList.toggle(
      "bundlestack-widget--mix-detailed",
      Boolean(look && look.mixStyle === "detailed"),
    );
  }

  function reduceMotion() {
    return Boolean(
      window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }

  function afterMixMotion(host, done) {
    if (reduceMotion()) {
      done();
      return;
    }
    let finished = false;
    function finish(event) {
      if (event && event.target !== host) return;
      if (finished) return;
      finished = true;
      host.removeEventListener("transitionend", finish);
      done();
    }
    host.addEventListener("transitionend", finish);
    window.setTimeout(finish, 340);
  }

  function openMix(host) {
    const token = nextMixMotion(host);
    host.hidden = false;
    host.removeAttribute("hidden");
    if (
      reduceMotion() ||
      host.classList.contains("bundlestack-widget__mix--open")
    ) {
      host.classList.add("bundlestack-widget__mix--open");
      return;
    }
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (host.dataset.mixMotion !== token || host.hidden) return;
        host.classList.add("bundlestack-widget__mix--open");
      });
    });
  }

  function animateMixHeight(host, fromHeight) {
    if (reduceMotion() || !fromHeight) return;
    const toHeight = host.getBoundingClientRect().height;
    if (Math.abs(toHeight - fromHeight) < 1) return;
    host.style.height = fromHeight + "px";
    host.style.overflow = "hidden";
    window.requestAnimationFrame(function () {
      host.style.height = toHeight + "px";
    });
    afterMixMotion(host, function () {
      host.style.removeProperty("height");
      host.style.removeProperty("overflow");
    });
  }

  function closeMix(host, done) {
    nextMixMotion(host);
    host.classList.remove("bundlestack-widget__mix--open");
    afterMixMotion(host, function () {
      if (!host.classList.contains("bundlestack-widget__mix--open")) {
        host.hidden = true;
      }
      if (done) done();
    });
  }

  function paintSlots(host, pieces, collections, groupByCollection, count, currency, detailed) {
    const slots = host.querySelector(".bundlestack-widget__mix-slots");
    if (!slots) return;
    const previousCount = slots.querySelectorAll(".bundlestack-widget__mix-piece").length;
    const indexed = indexedPieces(pieces);
    const previous = [];
    slots.querySelectorAll(".bundlestack-widget__mix-piece").forEach(function (row) {
      previous.push({
        collection: row.querySelector("[data-piece-collection]")?.value,
        product: row.querySelector("[data-piece-product]")?.value,
        variant: row.querySelector("[data-piece-variant]")?.value,
      });
    });
    let html = "";
    for (let index = 0; index < count; index += 1) {
      const saved = previous[index];
      const fallbackPiece = indexed[index % indexed.length] || indexed[0];
      const productIndex = saved && saved.product != null && saved.product !== ""
        ? Number(saved.product)
        : fallbackPiece
          ? fallbackPiece._index
          : 0;
      const piece = indexed[productIndex] || fallbackPiece;
      const collectionId =
        (saved && saved.collection) ||
        (piece && pieceCollections(piece)[0]) ||
        (collections[0] && collections[0].id) ||
        "";
      const visible = groupByCollection
        ? piecesInCollection(indexed, collectionId)
        : indexed;
      const collectionSelect = groupByCollection
        ? '<select data-piece-collection aria-label="' +
          escapeHtml(t("collection") || "Collection") +
          '">' +
          collections
            .map(function (collection) {
              return (
                '<option value="' +
                escapeHtml(collection.id) +
                '"' +
                (collection.id === collectionId ? " selected" : "") +
                ">" +
                escapeHtml(collection.title) +
                "</option>"
              );
            })
            .join("") +
          "</select>"
        : "";
      const pickers =
        collectionSelect +
        '<select data-piece-product aria-label="' +
        escapeHtml(t("piece", { n: index + 1 }) || "Piece") +
        '">' +
        productOptions(visible, piece ? piece._index : 0) +
        "</select>" +
        '<select data-piece-variant></select>';
      html +=
        '<div class="bundlestack-widget__mix-piece">' +
        '<img alt="" src="' +
        escapeHtml((piece && piece.imageUrl) || "") +
        '"' +
        (piece && piece.imageUrl ? "" : " hidden") +
        ">" +
        "<div>" +
        '<p class="bundlestack-widget__mix-piece-label">' +
        escapeHtml(t("piece", { n: index + 1 }) || "Piece " + (index + 1)) +
        "</p>" +
        (detailed
          ? '<p class="bundlestack-widget__mix-piece-title">' +
            escapeHtml((piece && piece.title) || "") +
            "</p>" +
            '<div class="bundlestack-widget__mix-pickers">' +
            pickers +
            "</div>"
          : pickers) +
        "</div>" +
        '<span class="bundlestack-widget__mix-price"></span>' +
        "</div>";
    }
    slots.innerHTML = html;
    slots.querySelectorAll(".bundlestack-widget__mix-piece").forEach(function (row, index) {
      const saved = previous[index];
      fillVariants(row, pieces, currency, saved && saved.variant);
      if (!reduceMotion() && index >= previousCount) {
        row.classList.add("bundlestack-widget__mix-piece--enter");
      }
    });
  }

  function fillProductOptions(row, pieces, collections, groupByCollection) {
    if (!groupByCollection) return;
    const collectionSelect = row.querySelector("[data-piece-collection]");
    const productSelect = row.querySelector("[data-piece-product]");
    if (!collectionSelect || !productSelect) return;
    const indexed = indexedPieces(pieces);
    const visible = piecesInCollection(indexed, collectionSelect.value);
    const current = Number(productSelect.value);
    const stillVisible = visible.some(function (piece) {
      return piece._index === current;
    });
    const nextIndex = stillVisible ? current : visible[0] ? visible[0]._index : 0;
    productSelect.innerHTML = productOptions(visible, nextIndex);
    productSelect.value = String(nextIndex);
  }

  function fillVariants(row, pieces, currency, preferred) {
    const productSelect = row.querySelector("[data-piece-product]");
    const variantSelect = row.querySelector("[data-piece-variant]");
    const price = row.querySelector(".bundlestack-widget__mix-price");
    const image = row.querySelector("img");
    const title = row.querySelector(".bundlestack-widget__mix-piece-title");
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
    if (title) title.textContent = piece.title || "";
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
    if (host.hidden) {
      host.classList.remove("bundlestack-widget__mix--in-tier");
      const promos = root.querySelector(".bundlestack-widget__promos");
      if (promos && host.parentElement !== promos) promos.appendChild(host);
      return;
    }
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

  function selectedTier(root, offer) {
    const qty = selectedQty(root);
    const tiers = (offer && offer.tiers) || [];
    return (
      tiers.find(function (tier) {
        const minQty = Math.max(1, Math.floor(Number(tier.minQty)) || 1);
        const getQty = Math.max(0, Math.floor(Number(tier.getQty)) || 0);
        const cartQty =
          offer && (offer.offerType === "bogo" || getQty > 0)
            ? minQty + getQty
            : minQty;
        return cartQty === qty || minQty === qty;
      }) || null
    );
  }

  function updateMixTotals(host, pieces, offer, promo, currency, root) {
    const saveEl = host.querySelector(".bundlestack-widget__mix-save");
    const totalEl = host.querySelector(".bundlestack-widget__mix-total strong");
    if (!saveEl || !totalEl) return;
    let subtotal = 0;
    host.querySelectorAll(".bundlestack-widget__mix-piece").forEach(function (row) {
      const piece = pieces[Number(row.querySelector("[data-piece-product]").value)];
      const variant =
        piece && piece.variants[Number(row.querySelector("[data-piece-variant]").value)];
      subtotal += Number(variant && variant.price) || 0;
    });
    const tier = selectedTier(root, offer);
    const config = (promo && promo.config) || {};
    let save = 0;
    if (tier) {
      save =
        tier.discountType === "percentage"
          ? subtotal * (Number(tier.discountValue) || 0) / 100
          : Math.min(subtotal, Number(tier.discountValue) || 0);
    } else if (config.discountType === "percentage") {
      save = subtotal * (Number(config.discountValue) || 0) / 100;
    } else if (config.discountValue) {
      save = Math.min(subtotal, Number(config.discountValue) || 0);
    }
    const total = Math.max(0, subtotal - save);
    saveEl.textContent =
      t("youSave", { amount: money(save, currency) }) ||
      "You save " + money(save, currency);
    totalEl.textContent = money(total, currency);
  }

  function giftPromo(promotions) {
    return (promotions || []).find(function (promo) {
      return promo && promo.promotionType === "free_gift";
    });
  }

  function giftMarkup(promo) {
    const gift = (promo && promo.giftVariants && promo.giftVariants[0]) || {};
    const title = gift.title || (promo && promo.title) || t("freeGift") || "Free gift";
    return (
      '<div class="bundlestack-widget__gift">' +
      '<img alt="" src="' +
      escapeHtml(gift.imageUrl || "") +
      '"' +
      (gift.imageUrl ? "" : " hidden") +
      ">" +
      "<div>" +
      '<p class="bundlestack-widget__gift-kicker">' +
      escapeHtml(t("freeGift") || "Free gift") +
      "</p>" +
      '<p class="bundlestack-widget__gift-title">' +
      escapeHtml(title) +
      "</p></div>" +
      '<span class="bundlestack-widget__gift-free">' +
      escapeHtml(t("free") || "Free") +
      "</span></div>"
    );
  }

  function progressiveMarkup(promo, currency) {
    const config = (promo && promo.config) || {};
    const milestones = (config.milestones || []).slice().sort(function (a, b) {
      return (Number(a.threshold) || 0) - (Number(b.threshold) || 0);
    });
    const variants = (promo && promo.giftVariants) || [];
    const rows = milestones
      .map(function (milestone, index) {
        const variant =
          variants.find(function (item) {
            return item.productId === milestone.giftProductId;
          }) || variants[milestone.giftIndex != null ? milestone.giftIndex : index];
        return (
          '<li class="bundlestack-widget__gift-milestone" data-threshold="' +
          (Number(milestone.threshold) || 0) +
          '">' +
          '<span class="bundlestack-widget__gift-milestone-dot" aria-hidden="true"></span>' +
          '<span class="bundlestack-widget__gift-milestone-threshold">' +
          escapeHtml(money(Number(milestone.threshold) || 0, currency)) +
          "</span>" +
          '<span class="bundlestack-widget__gift-milestone-title">' +
          escapeHtml(
            localizeMilestoneLabel(milestone.label) ||
              t("freeGift") ||
              "Free gift"
          ) +
          "</span>" +
          (variant && variant.title
            ? '<span class="bundlestack-widget__gift-milestone-gift">' +
              escapeHtml(variant.title) +
              "</span>"
            : "") +
          "</li>"
        );
      })
      .join("");
    const badge = config.badge
      ? localizeBadge(config.badge)
      : t("progressiveGifts") || "Unlock free gifts";
    return (
      '<div class="bundlestack-widget__gift bundlestack-widget__gift--progressive" data-promo-id="' +
      escapeHtml(promo.id || "") +
      '">' +
      '<span class="bundlestack-widget__gift-badge">' +
      escapeHtml(badge) +
      "</span>" +
      '<p class="bundlestack-widget__gift-title">' +
      escapeHtml(promo.title || t("freeGift") || "Free gift") +
      "</p>" +
      '<ul class="bundlestack-widget__gift-milestones">' +
      rows +
      "</ul></div>"
    );
  }

  function placeGift(root, promotions) {
    root.querySelectorAll(".bundlestack-widget__gift").forEach(function (node) {
      if (
        !node.closest(".bundlestack-widget__mix") &&
        !node.classList.contains("bundlestack-widget__gift--progressive")
      ) {
        node.remove();
      }
    });
    if (!detailedMix(root)) return;
    const promo = giftPromo(promotions);
    if (!promo) return;
    const mix = root.querySelector(".bundlestack-widget__mix:not([hidden])");
    if (mix) {
      let gift = mix.querySelector(".bundlestack-widget__gift");
      if (!gift) {
        const totals = mix.querySelector(".bundlestack-widget__mix-totals");
        if (totals) totals.insertAdjacentHTML("beforebegin", giftMarkup(promo));
        else mix.insertAdjacentHTML("beforeend", giftMarkup(promo));
      }
      return;
    }
    const selected = root.querySelector(".bundlestack-widget__tier--selected");
    if (!selected) return;
    selected.insertAdjacentHTML("afterend", giftMarkup(promo));
  }

  function renderMix(root, promo, offer, promotions) {
    const pieces = promo.pieces || [];
    const collections = collectionsFor(promo, pieces);
    const groupByCollection = Boolean(
      promo.groupByCollection || collections.length > 1,
    ) && collections.length > 0;
    const minItems = Math.max(
      2,
      Number(promo.config && promo.config.minItems) || 2,
    );
    const currency = root.dataset.currency || "USD";
    const mixBadge =
      promo && promo.config && typeof promo.config.badge === "string"
        ? promo.config.badge.trim()
        : "";
    const host = document.createElement("div");
    host.className = "bundlestack-widget__mix bundlestack-widget__mix--motion";
    host.hidden = true;
    host.innerHTML =
      '<div class="bundlestack-widget__mix-body">' +
      (mixBadge
        ? '<span class="bundlestack-widget__promo-badge">' +
          escapeHtml(localizeBadge(mixBadge)) +
          "</span>"
        : "") +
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
      '<div class="bundlestack-widget__mix-totals">' +
      '<p class="bundlestack-widget__mix-save"></p>' +
      '<p class="bundlestack-widget__mix-total">' +
      escapeHtml(t("bundleTotal") || "Bundle total") +
      "<strong></strong></p></div>" +
      '<button type="button" class="bundlestack-widget__mix-add">' +
      escapeHtml(t("addMix") || "Add mix to cart") +
      "</button>" +
      '<p class="bundlestack-widget__mix-status" hidden></p>' +
      "</div>";
    host.addEventListener("change", function (event) {
      const row = event.target.closest(".bundlestack-widget__mix-piece");
      if (!row) return;
      if (event.target.hasAttribute("data-piece-collection")) {
        fillProductOptions(row, pieces, collections, groupByCollection);
        fillVariants(row, pieces, currency);
        updateMixTotals(host, pieces, offer, promo, currency, root);
        return;
      }
      if (event.target.hasAttribute("data-piece-product")) {
        fillVariants(row, pieces, currency);
      } else {
        fillVariants(row, pieces, currency, event.target.value);
      }
      updateMixTotals(host, pieces, offer, promo, currency, root);
    });
    host.querySelector(".bundlestack-widget__mix-add").addEventListener("click", function () {
      addMix(host, pieces);
    });
    let placed = false;
    let lastShow = null;
    let lastCount = -1;
    let motionId = 0;
    function finishShow(count) {
      lastShow = true;
      lastCount = count;
      host.hidden = false;
      host.removeAttribute("hidden");
      const hint = host.querySelector(".bundlestack-widget__mix-hint");
      if (hint) {
        hint.textContent =
          t("mixHint", { count: count }) ||
          "Mix and match any " + count + " items. Choose a product for each piece.";
      }
      paintSlots(
        host,
        pieces,
        collections,
        groupByCollection,
        count,
        currency,
        detailedMix(root),
      );
      updateMixTotals(host, pieces, offer, promo, currency, root);
      placeMix(root, host);
      setVariantPickerHidden(root, true);
      placeGift(root, promotions);
      if (!host.classList.contains("bundlestack-widget__mix--open")) {
        openMix(host);
      }
    }
    function syncMixCount() {
      if (placed && !host.isConnected) return;
      const show = mixShouldShow(root, minItems);
      const count = show ? selectedCount(root, minItems) : 0;
      if (
        !show &&
        lastShow === false &&
        host.hidden &&
        !host.classList.contains("bundlestack-widget__mix--open")
      ) {
        setVariantPickerHidden(root, false);
        return;
      }
      const id = ++motionId;
      markTiers(root, minItems);
      if (!show) {
        const wasOpen =
          lastShow === true ||
          host.classList.contains("bundlestack-widget__mix--open");
        lastShow = false;
        lastCount = 0;
        setVariantPickerHidden(root, false);
        if (wasOpen) {
          closeMix(host, function () {
            if (id !== motionId) return;
            placeMix(root, host);
            placeGift(root, promotions);
          });
        } else {
          nextMixMotion(host);
          host.hidden = true;
          host.classList.remove("bundlestack-widget__mix--open");
          placeMix(root, host);
          placeGift(root, promotions);
        }
        return;
      }
      if (lastShow === true && lastCount === count && host.querySelector(".bundlestack-widget__mix-piece")) {
        placeMix(root, host);
        setVariantPickerHidden(root, true);
        updateMixTotals(host, pieces, offer, promo, currency, root);
        placeGift(root, promotions);
        openMix(host);
        return;
      }
      if (lastShow === true && count !== lastCount && !reduceMotion()) {
        const fromHeight = host.getBoundingClientRect().height;
        if (count < lastCount) {
          const rows = host.querySelectorAll(".bundlestack-widget__mix-piece");
          for (let index = count; index < rows.length; index += 1) {
            rows[index].classList.add("bundlestack-widget__mix-piece--leave");
          }
        }
        window.setTimeout(function () {
          if (id !== motionId) return;
          finishShow(count);
          animateMixHeight(host, fromHeight);
        }, count < lastCount ? 220 : 0);
        return;
      }
      finishShow(count);
    }
    root.addEventListener("click", function (event) {
      if (
        !event.target.closest(".bundlestack-widget__tier") &&
        !event.target.closest(".bundlestack-widget__clear")
      ) {
        return;
      }
      window.setTimeout(syncMixCount, 0);
    });
    const tiers = root.querySelector(".bundlestack-widget__tiers");
    if (tiers) {
      new MutationObserver(function (records) {
        if (!root.contains(host) && !host.parentNode) return;
        const fromMix = records.every(function (record) {
          return host.contains(record.target);
        });
        if (fromMix) return;
        syncMixCount();
      }).observe(tiers, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class"],
      });
    }
    syncMixCount();
    placed = true;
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
    const collections = offer.collections || [];
    return {
      promotionType: "mix_match",
      pieces: offer.pieces,
      collections: collections,
      groupByCollection: collections.length > 1 || offer.collectionIds.length > 1,
      config: { minItems: minItems },
    };
  }

  function mixMatchPromo(promo) {
    if (!(promo.promotionType === "mix_match" && promo.pieces && promo.pieces.length)) {
      return null;
    }
    const collections = promo.collections || [];
    const collectionScoped =
      collections.length > 0 ||
      (promo.collectionIds && promo.collectionIds.length > 0) ||
      (promo.config && promo.config.allowCollections && !(promo.productIds && promo.productIds.length));
    return {
      promotionType: "mix_match",
      pieces: promo.pieces,
      collections: collections,
      collectionIds: promo.collectionIds || [],
      productIds: promo.productIds || [],
      groupByCollection: Boolean(collectionScoped),
      config: promo.config || {},
    };
  }

  function renderPromos(root, promotions, offer) {
    root.querySelectorAll(".bundlestack-widget__mix, .bundlestack-widget__gift").forEach(function (node) {
      node.remove();
    });
    let host = root.querySelector(".bundlestack-widget__promos");
    if (!host) {
      host = document.createElement("div");
      host.className = "bundlestack-widget__promos";
      root.appendChild(host);
    }
    host.innerHTML = "";
    applyMixStyle(root, offer && offer.widgetLook);
    const collectionMix = collectionMixPromo(offer);
    let renderedMix = false;
    if (collectionMix) {
      const mix = renderMix(root, collectionMix, offer, promotions);
      if (!mix.parentNode) host.appendChild(mix);
      renderedMix = true;
    }
    promotions.forEach(function (promo) {
      const mixPromo = mixMatchPromo(promo);
      if (mixPromo) {
        if (renderedMix) {
          host.insertAdjacentHTML("beforeend", renderTextPromo(promo));
          return;
        }
        const mix = renderMix(root, mixPromo, offer, promotions);
        if (!mix.parentNode) host.appendChild(mix);
        renderedMix = true;
        return;
      }
      if (promo.promotionType === "progressive_gifts") {
        host.insertAdjacentHTML(
          "beforeend",
          progressiveMarkup(promo, root.dataset.currency || "USD"),
        );
        return;
      }
      if (promo.promotionType === "free_gift" && detailedMix(root)) return;
      host.insertAdjacentHTML("beforeend", renderTextPromo(promo));
    });
    placeGift(root, promotions);
    try {
      document.dispatchEvent(
        new CustomEvent("bundlestack:gift-progress"),
      );
    } catch {
      /* noop */
    }
    if (root.dataset.bsGiftWatch !== "1") {
      root.dataset.bsGiftWatch = "1";
      root.addEventListener("click", function (event) {
        if (
          !event.target.closest(".bundlestack-widget__tier") &&
          !event.target.closest(".bundlestack-widget__clear")
        ) {
          return;
        }
        window.setTimeout(function () {
          placeGift(root, promotions);
        }, 0);
      });
    }
  }

  function show(root) {
    root.dataset.bsPromosReady = "1";
    root.dataset.bsWidgetState = "shown";
    root.classList.remove(
      "bundlestack-widget--pending",
      "bundlestack-widget--loading",
      "bundlestack-widget--hidden",
    );
    root.hidden = false;
    root.removeAttribute("hidden");
    root.style.removeProperty("display");
  }

  function load(root) {
    if (root.dataset.bsPromos === "1") return;
    root.dataset.bsPromos = "1";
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
      .catch(function () {
        root.dataset.bsPromos = "";
      });
  }

  function init() {
    document.querySelectorAll(".bundlestack-widget").forEach(function (root) {
      const ready = window.__bundlestackEnsureWidget
        ? window.__bundlestackEnsureWidget(root)
        : Promise.resolve(true);
      Promise.resolve(ready).then(function (hasDiscounts) {
        if (hasDiscounts) load(root);
      });
    });
  }

  if (window.__bundlestackPromosInit) return;
  window.__bundlestackPromosInit = true;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
