(function () {
  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function formatMoney(cents, currency) {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: currency || "USD",
    }).format(cents / 100);
  }

  function t(key, vars) {
    return window.__bsT?.(key, vars) || "";
  }

  const AB_VISITOR_KEY = "_bs_ab_visitor";

  function visitorId() {
    try {
      let id = window.localStorage.getItem(AB_VISITOR_KEY);
      if (!id) {
        id =
          window.crypto?.randomUUID?.() ||
          `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
        window.localStorage.setItem(AB_VISITOR_KEY, id);
      }
      return id;
    } catch {
      return "";
    }
  }

  function hashString(value) {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i += 1) {
      hash ^= value.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function pickVariant(offer) {
    if (
      !offer?.experimentEnabled ||
      !Array.isArray(offer.variantBTiers) ||
      offer.variantBTiers.length === 0
    ) {
      return "A";
    }
    const splitNumber = Math.round(Number(offer.experimentSplit));
    const split = Number.isFinite(splitNumber)
      ? Math.max(0, Math.min(100, splitNumber))
      : 50;
    const id = visitorId() || "anonymous";
    return hashString(`${id}:${offer.id}`) % 100 < split ? "B" : "A";
  }

  const pendingOfferEvents = [];
  let offerFlushTimer = null;

  function flushOfferEvents(useBeacon) {
    if (offerFlushTimer) {
      clearTimeout(offerFlushTimer);
      offerFlushTimer = null;
    }
    if (!pendingOfferEvents.length) return;
    const queued = pendingOfferEvents.splice(0, 25);
    const byPath = new Map();
    for (const item of queued) {
      const list = byPath.get(item.proxyPath) || [];
      list.push({
        offerId: item.offerId,
        variant: item.variant,
        event: item.event,
      });
      byPath.set(item.proxyPath, list);
    }
    for (const [proxyPath, events] of byPath) {
      const payload = JSON.stringify({
        intent: "track_batch",
        visitorId: visitorId(),
        events,
      });
      try {
        if (useBeacon && navigator.sendBeacon) {
          const blob = new Blob([payload], { type: "application/json" });
          if (navigator.sendBeacon(proxyPath, blob)) continue;
        }
      } catch {
        // fall through to fetch
      }
      try {
        fetch(proxyPath, {
          method: "POST",
          keepalive: true,
          credentials: "same-origin",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: payload,
        }).catch(() => {});
      } catch {
        // ignore tracking failures
      }
    }
  }

  function scheduleOfferFlush() {
    if (offerFlushTimer) return;
    offerFlushTimer = setTimeout(() => {
      offerFlushTimer = null;
      flushOfferEvents(false);
    }, 1200);
  }

  window.addEventListener("pagehide", () => flushOfferEvents(true));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushOfferEvents(true);
  });

  function trackOfferEvent(root, event) {
    const offerId = root.dataset.bsOfferId;
    const proxyPath = root.dataset.proxyPath;
    if (!offerId || !proxyPath) return;
    if (event === "view") {
      if (root.dataset.bsViewTracked === "1") return;
      root.dataset.bsViewTracked = "1";
    }
    try {
      pendingOfferEvents.push({
        proxyPath,
        offerId,
        variant: root.dataset.bsVariant || "A",
        event,
      });
      if (pendingOfferEvents.length >= 25) flushOfferEvents(false);
      else scheduleOfferFlush();
    } catch {
      // ignore tracking failures
    }
  }

  async function tagCartWithVariant(root) {
    if (root.dataset.bsVariant !== "B") return;
    const offerId = root.dataset.bsOfferId;
    if (!offerId) return;
    const marker = `${offerId}:B`;
    try {
      const existing = [];
      try {
        const res = await fetch(`${cartRoot()}cart.js`, {
          credentials: "same-origin",
          headers: { Accept: "application/json" },
        });
        if (res.ok) {
          const cart = await res.json().catch(() => null);
          const value = cart?.attributes?._bundlestack_variant;
          if (typeof value === "string") {
            value
              .split(",")
              .map((part) => part.trim())
              .filter(Boolean)
              .forEach((part) => existing.push(part));
          }
        }
      } catch {
        // Fall back to writing this offer's marker.
      }
      if (!existing.includes(marker)) existing.push(marker);
      await fetch(`${cartRoot()}cart/update.js`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          attributes: { _bundlestack_variant: existing.join(",") },
        }),
      });
    } catch {
      // ignore cart attribute failures
    }
  }

  // Translate the seeded/standard badge presets while leaving custom merchant
  // copy untouched. Keeps trailing emoji such as 🔥 or ✨.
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

  function intervalLabel(interval) {
    const raw = String(interval ?? "").trim();
    if (!raw) return raw;
    const keyMap = {
      "every week": "intervalWeek",
      weekly: "intervalWeek",
      "every 2 weeks": "intervalTwoWeeks",
      "every two weeks": "intervalTwoWeeks",
      biweekly: "intervalTwoWeeks",
      "every month": "intervalMonth",
      monthly: "intervalMonth",
      "every 2 months": "intervalTwoMonths",
      "every two months": "intervalTwoMonths",
      "every 3 months": "intervalThreeMonths",
      quarterly: "intervalThreeMonths",
      "every day": "intervalDay",
      daily: "intervalDay",
    };
    return t(keyMap[raw.toLowerCase()]) || raw;
  }

  function formatBadge(tier) {
    return tier.discountType === "percentage"
      ? t("savePercent", { value: tier.discountValue })
      : t("saveAmount", { value: `$${tier.discountValue}` });
  }

  function unitPriceCents(baseCents, tier) {
    if (!baseCents) return null;
    if (tier.discountType === "percentage") {
      return Math.round(baseCents * (1 - tier.discountValue / 100));
    }
    return Math.max(
      0,
      baseCents - Math.round((tier.discountValue * 100) / tier.minQty)
    );
  }

  function renderPrice(baseCents, tier, currency) {
    if (!baseCents) return "";

    const unitCents = unitPriceCents(baseCents, tier);
    return `<span class="bundlestack-widget__tier-price">${escapeHtml(formatMoney(unitCents, currency))} <span class="bundlestack-widget__tier-price-each">${t("each")}</span></span>`;
  }

  function findProductContext(widgetRoot) {
    const productInfo = widgetRoot.closest("product-info");
    if (productInfo) return productInfo;

    const product = widgetRoot.closest(".product");
    if (product) return product;

    // App blocks often live in their own section — walk up to a
    // container that actually owns the product form / buy box.
    let el = widgetRoot.parentElement;
    while (el && el !== document.body) {
      if (
        el.querySelector?.(
          'form[action*="/cart/add"], product-form form, product-form'
        )
      ) {
        return el;
      }
      el = el.parentElement;
    }

    return document;
  }

  function findProductForm(widgetRoot) {
    const ctx = findProductContext(widgetRoot);
    return (
      ctx.querySelector("product-form form") ||
      ctx.querySelector('form[action*="/cart/add"]') ||
      document.querySelector("product-form form") ||
      document.querySelector('form[action*="/cart/add"]')
    );
  }

  function quantityInputCandidates(widgetRoot) {
    const form = findProductForm(widgetRoot);
    const formId = form?.id;
    const candidates = [];

    if (form) {
      form
        .querySelectorAll('input[name="quantity"], .quantity__input')
        .forEach((el) => candidates.push(el));
    }

    if (formId) {
      document
        .querySelectorAll(
          `input[name="quantity"][form="${formId}"], .quantity__input[form="${formId}"]`
        )
        .forEach((el) => candidates.push(el));
    }

    const ctx = findProductContext(widgetRoot);
    ctx
      .querySelectorAll('input[name="quantity"], .quantity__input')
      .forEach((el) => candidates.push(el));

    return [...new Set(candidates)];
  }

  function findQuantityInput(widgetRoot) {
    const candidates = quantityInputCandidates(widgetRoot);
    return (
      candidates.find((el) => el.matches?.(".quantity__input")) ||
      candidates[0] ||
      null
    );
  }

  function ensureQuantityInput(widgetRoot) {
    let input = findQuantityInput(widgetRoot);
    if (input) return input;

    const form = findProductForm(widgetRoot);
    if (!form) return null;

    input = document.createElement("input");
    input.type = "hidden";
    input.name = "quantity";
    input.value = "1";
    input.setAttribute("data-bundlestack-quantity", "true");
    form.appendChild(input);
    return input;
  }

  function getSelectedQty(widgetRoot) {
    const selected = widgetRoot.querySelector(
      ".bundlestack-widget__tier--selected"
    );
    return selected?.dataset.minQty || widgetRoot.dataset.selectedQty || null;
  }

  function setProductQuantity(widgetRoot, qty) {
    const quantity = String(qty);
    widgetRoot.dataset.selectedQty = quantity;

    const inputs = quantityInputCandidates(widgetRoot);
    if (inputs.length === 0) {
      const injected = ensureQuantityInput(widgetRoot);
      if (!injected) return false;
      inputs.push(injected);
    }

    inputs.forEach((input) => {
      input.value = quantity;
      input.setAttribute("value", quantity);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });

    return true;
  }

  function getDefaultQuantity(widgetRoot) {
    const input = findQuantityInput(widgetRoot);
    if (!input) return "1";
    const min = parseInt(input.min, 10);
    return String(!Number.isNaN(min) && min > 0 ? min : 1);
  }

  function updateClearButton(widgetRoot) {
    const clearBtn = widgetRoot.querySelector(".bundlestack-widget__clear");
    if (!clearBtn) return;
    const hasSelection = Boolean(
      widgetRoot.querySelector(".bundlestack-widget__tier--selected")
    );
    clearBtn.classList.toggle("bundlestack-widget__clear--visible", hasSelection);
    clearBtn.hidden = !hasSelection;
  }

  function clearSelection(widgetRoot) {
    widgetRoot.querySelectorAll(".bundlestack-widget__tier").forEach((el) => {
      el.classList.remove("bundlestack-widget__tier--selected");
      el.setAttribute("aria-pressed", "false");
    });
    delete widgetRoot.dataset.selectedQty;
    setProductQuantity(widgetRoot, getDefaultQuantity(widgetRoot));
    updateClearButton(widgetRoot);
  }

  function syncQuantityFromSelection(widgetRoot) {
    const qty = getSelectedQty(widgetRoot);
    if (qty) setProductQuantity(widgetRoot, qty);
  }

  function getVariantId(widgetRoot) {
    const form = findProductForm(widgetRoot);
    if (!form) {
      return (
        document.querySelector(
          'form[action*="/cart/add"] [name="id"], product-form [name="id"]'
        )?.value || null
      );
    }

    const inside = form.querySelector('[name="id"]');
    if (inside?.value) return inside.value;

    if (form.id) {
      const associated = document.querySelector(
        `input[name="id"][form="${CSS.escape(form.id)}"], select[name="id"][form="${CSS.escape(form.id)}"]`
      );
      if (associated?.value) return associated.value;
    }

    return null;
  }

  function cartRoot() {
    return window.Shopify?.routes?.root || "/";
  }

  function cartAddUrl() {
    return window.Shopify?.routes?.root
      ? `${window.Shopify.routes.root}cart/add.js`
      : "/cart/add.js";
  }

  function findCartUi() {
    return (
      document.querySelector("cart-drawer") ||
      document.querySelector("cart-notification") ||
      document.querySelector("theme-drawer#cart-drawer") ||
      document.querySelector("#cart-drawer") ||
      null
    );
  }

  function dispatchStandardCartAdd(cartData) {
    if (!cartData) return false;
    try {
      const detail = {
        items: cartData.items || [],
        itemCount: cartData.item_count || 0,
        didError: false,
        source: "bundlestack",
      };
      const promise = Promise.resolve({ detail });
      const event = new CustomEvent("shopify:cart:lines-update", {
        detail: { action: "add", context: "cart", lines: [], promise },
      });
      // Standard events expose these fields directly on the event object.
      event.action = "add";
      event.context = "cart";
      event.lines = [];
      event.promise = promise;
      document.dispatchEvent(event);
      return true;
    } catch {
      return false;
    }
  }

  function isDynamicCheckoutButton(target) {
    return Boolean(
      target.closest(
        ".shopify-payment-button button, .shopify-payment-button__button, .shopify-payment-button__more-options, [data-shopify='payment-button'] button"
      )
    );
  }

  function isAddToCartControl(target) {
    if (isDynamicCheckoutButton(target)) return false;
    return Boolean(
      target.closest(
        'button[name="add"], button[type="submit"][name="add"], form[action*="/cart/add"] button[type="submit"], product-form button[type="submit"]'
      )
    );
  }

  function syncSubscriptionInputs(widgetRoot) {
    const form = findProductForm(widgetRoot);
    if (!form) return;
    form
      .querySelectorAll("[data-bundlestack-subscription-prop]")
      .forEach((input) => input.remove());
    const active = widgetRoot.querySelector(
      ".bundlestack-widget__subscribe--active"
    );
    if (!active) return;
    const select = active.querySelector(".bundlestack-widget__subscribe-interval");
    const interval = select?.value || select?.options?.[0]?.value || "";
    const props = [["_bundlestack_subscription", "1"]];
    if (interval) props.push(["_bundlestack_interval", interval]);
    props.forEach(([key, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = `properties[${key}]`;
      input.value = value;
      input.setAttribute("data-bundlestack-subscription-prop", "true");
      form.appendChild(input);
    });
  }

  function renderSubscription(widgetRoot, offer, tiersEl) {
    widgetRoot
      .querySelectorAll(".bundlestack-widget__subscribe")
      .forEach((node) => node.remove());
    const sub = offer?.widgetLook?.subscription;
    if (!sub || sub.enabled !== true) {
      widgetRoot.classList.remove("bundlestack-widget--subscribed");
      syncSubscriptionInputs(widgetRoot);
      return;
    }
    const discount = Math.max(0, Math.round(Number(sub.discountValue) || 0));
    const intervals =
      Array.isArray(sub.intervals) && sub.intervals.length > 0
        ? sub.intervals
        : ["Every month"];
    const box = document.createElement("div");
    box.className = "bundlestack-widget__subscribe";
    const badgeText = sub.badge
      ? `<span class="bundlestack-widget__subscribe-badge">${escapeHtml(localizeBadge(sub.badge))}</span>`
      : "";
    const title = t("subscribeSave", { value: discount }) || `Subscribe & save ${discount}%`;
    const options = intervals
      .map((interval) => {
        const label = escapeHtml(intervalLabel(interval));
        return `<option value="${escapeHtml(interval)}">${label}</option>`;
      })
      .join("");
    box.innerHTML =
      `<label class="bundlestack-widget__subscribe-toggle">` +
      `<input type="checkbox" class="bundlestack-widget__subscribe-check" aria-label="${escapeHtml(title)}">` +
      `<span class="bundlestack-widget__subscribe-copy">` +
      `<span class="bundlestack-widget__subscribe-title">${escapeHtml(title)} ${badgeText}</span>` +
      `<span class="bundlestack-widget__subscribe-hint">${escapeHtml(t("subscribeHint") || "Delivered automatically. Cancel anytime.")}</span>` +
      `</span></label>` +
      `<select class="bundlestack-widget__subscribe-interval" aria-label="${escapeHtml(t("subscribeInterval") || "Delivery frequency")}">${options}</select>`;
    const checkbox = box.querySelector(".bundlestack-widget__subscribe-check");
    const select = box.querySelector(".bundlestack-widget__subscribe-interval");
    checkbox?.addEventListener("change", () => {
      box.classList.toggle("bundlestack-widget__subscribe--active", checkbox.checked);
      widgetRoot.classList.toggle("bundlestack-widget--subscribed", checkbox.checked);
      syncSubscriptionInputs(widgetRoot);
    });
    select?.addEventListener("change", () => syncSubscriptionInputs(widgetRoot));
    tiersEl.insertAdjacentElement("afterend", box);
    syncSubscriptionInputs(widgetRoot);
  }

  async function postCartAdd(widgetRoot, quantity, { clearCart = false } = {}) {
    const variantId = getVariantId(widgetRoot);
    if (!variantId) return null;

    const qty = parseInt(quantity, 10);
    if (!qty || qty < 1) return null;
    syncSubscriptionInputs(widgetRoot);

    try {
      if (clearCart) {
        await fetch(`${cartRoot()}cart/clear.js`, {
          method: "POST",
          credentials: "same-origin",
        });
      }

      const form = findProductForm(widgetRoot);
      const formData = form ? new FormData(form) : new FormData();
      formData.set("id", String(variantId));
      formData.set("quantity", String(qty));
      formData.delete("items");
      formData.delete("sections");
      formData.delete("sections_url");

      const response = await fetch(cartAddUrl(), {
        method: "POST",
        credentials: "same-origin",
        headers: { Accept: "application/json" },
        body: formData,
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok || payload?.status) return null;
      await tagCartWithVariant(widgetRoot);
      trackOfferEvent(widgetRoot, "add_to_cart");
      return payload;
    } catch {
      return null;
    }
  }

  async function checkoutWithQuantity(widgetRoot, quantity) {
    const payload = await postCartAdd(widgetRoot, quantity, { clearCart: true });
    if (!payload) return false;
    window.location.href = `${cartRoot()}checkout`;
    return true;
  }

  async function fetchCartSections(cartUi) {
    if (!cartUi?.getSectionsToRender) return null;
    try {
      const ids = cartUi
        .getSectionsToRender()
        .map((section) => section.id)
        .filter(Boolean);
      if (!ids.length) return null;

      const response = await fetch(
        `${window.location.pathname}?sections=${encodeURIComponent(ids.join(","))}`,
        { credentials: "same-origin" }
      );
      if (!response.ok) return null;
      return await response.json();
    } catch {
      return null;
    }
  }

  async function addToCartWithQuantity(widgetRoot, quantity) {
    const payload = await postCartAdd(widgetRoot, quantity);
    if (!payload) return false;

    const cartUi = findCartUi();
    // Always refetch section HTML after add. cart/add.js sections can be
    // incomplete and Dawn's renderContents will blank the drawer line items.
    const sections = await fetchCartSections(cartUi);

    if (
      cartUi &&
      typeof cartUi.renderContents === "function" &&
      sections &&
      Object.keys(sections).length > 0
    ) {
      cartUi.classList?.remove?.("is-empty");
      cartUi
        .querySelector?.(".drawer__inner.is-empty")
        ?.classList?.remove("is-empty");
      cartUi.renderContents({ ...payload, sections });
      cartUi.classList?.remove?.("is-empty");
      return true;
    }

    // Horizon and other themes built on standard cart events (theme-drawer +
    // cart-items-component) re-render and auto-open from this event.
    const horizonDrawer = document.querySelector("theme-drawer#cart-drawer");
    const horizonItems = document.querySelector("cart-items-component");
    if (horizonDrawer || horizonItems) {
      try {
        const cartData = await fetch(`${cartRoot()}cart.js`, {
          credentials: "same-origin",
          headers: { Accept: "application/json" },
        }).then((res) => (res.ok ? res.json() : null));
        if (dispatchStandardCartAdd(cartData)) {
          document.dispatchEvent(
            new CustomEvent("cart:updated", { detail: { cart: cartData } })
          );
          window.setTimeout(() => {
            if (
              horizonDrawer &&
              typeof horizonDrawer.open === "function" &&
              !horizonDrawer.isOpen
            ) {
              horizonDrawer.open();
            }
          }, 150);
          return true;
        }
      } catch {
        // fall through to the generic cart refresh path
      }
    }

    document.dispatchEvent(
      new CustomEvent("cart:updated", { detail: { cart: payload } })
    );
    document.documentElement.dispatchEvent(
      new CustomEvent("cart:refresh", { bubbles: true })
    );

    if (cartUi && typeof cartUi.open === "function") {
      cartUi.classList?.remove?.("is-empty");
      cartUi.open();
    } else {
      window.location.href = `${cartRoot()}cart`;
    }

    return true;
  }

  function installCheckoutGuards(widgetRoot) {
    ensureQuantityInput(widgetRoot);

    // Capture on document so we still intercept ATC when the app block
    // lives in a separate section from the buy box.
    document.addEventListener(
      "click",
      async (event) => {
        const selectedQty = getSelectedQty(widgetRoot);
        if (!selectedQty) {
          syncSubscriptionInputs(widgetRoot);
          return;
        }

        const minTierQty = parseInt(selectedQty, 10);
        if (!minTierQty || minTierQty < 2) return;

        const form = findProductForm(widgetRoot);
        const inProductForm =
          form &&
          (form.contains(event.target) ||
            event.target.closest?.(`button[form="${form.id}"]`) ||
            event.target.getAttribute?.("form") === form.id);
        if (!inProductForm && !isAddToCartControl(event.target)) return;

        if (isDynamicCheckoutButton(event.target)) {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();

          const ok = await checkoutWithQuantity(widgetRoot, selectedQty);
          if (!ok) syncQuantityFromSelection(widgetRoot);
          return;
        }

        if (!isAddToCartControl(event.target)) return;

        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        syncQuantityFromSelection(widgetRoot);
        const ok = await addToCartWithQuantity(widgetRoot, selectedQty);
        if (!ok) {
          // Fall back to letting the theme handle ATC with synced qty.
          syncQuantityFromSelection(widgetRoot);
          form?.requestSubmit?.();
        }
      },
      true
    );

    const form = findProductForm(widgetRoot);
    if (form) {
      form.addEventListener(
        "submit",
        () => {
          const selectedQty = getSelectedQty(widgetRoot);
          if (!selectedQty) {
            syncSubscriptionInputs(widgetRoot);
            return;
          }
          // ProductForm themes often preventDefault and immediately read
          // FormData, so update associated quantity inputs during capture.
          syncQuantityFromSelection(widgetRoot);
          syncSubscriptionInputs(widgetRoot);
        },
        true
      );
    }
  }

  function selectTier(root, tierEl, qty) {
    const isAlreadySelected = tierEl.classList.contains(
      "bundlestack-widget__tier--selected"
    );

    if (isAlreadySelected) {
      clearSelection(root);
      return;
    }

    root.querySelectorAll(".bundlestack-widget__tier").forEach((el) => {
      el.classList.remove("bundlestack-widget__tier--selected");
      el.setAttribute("aria-pressed", "false");
    });
    tierEl.classList.add("bundlestack-widget__tier--selected");
    tierEl.setAttribute("aria-pressed", "true");
    root.dataset.selectedQty = String(qty);
    setProductQuantity(root, qty);
    updateClearButton(root);
  }

  function syncSelectedFromQuantity(root) {
    const qtyInput = findQuantityInput(root);
    if (!qtyInput) return;

    const qty = parseInt(qtyInput.value, 10);
    if (!qty) return;

    const tiers = Array.from(
      root.querySelectorAll(".bundlestack-widget__tier")
    ).sort(
      (a, b) =>
        parseInt(b.dataset.minQty, 10) - parseInt(a.dataset.minQty, 10)
    );

    const match = tiers.find((el) => qty >= parseInt(el.dataset.minQty, 10));
    root.querySelectorAll(".bundlestack-widget__tier").forEach((el) => {
      el.classList.remove("bundlestack-widget__tier--selected");
      el.setAttribute("aria-pressed", "false");
    });

    if (match) {
      match.classList.add("bundlestack-widget__tier--selected");
      match.setAttribute("aria-pressed", "true");
      root.dataset.selectedQty = match.dataset.minQty;
    } else {
      delete root.dataset.selectedQty;
    }
    updateClearButton(root);
  }

  function ensureClearButton(root, tiersEl) {
    let clearBtn = root.querySelector(".bundlestack-widget__clear");
    if (!clearBtn) {
      clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "bundlestack-widget__clear";
      clearBtn.textContent = t("clear");
      clearBtn.hidden = true;
      clearBtn.addEventListener("click", () => clearSelection(root));
      tiersEl.insertAdjacentElement("afterend", clearBtn);
    }
    return clearBtn;
  }

  function showWidget(root) {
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

  function hideWidget(root) {
    if (
      root.dataset.bsPromosReady === "1" ||
      root.querySelector(
        ".bundlestack-widget__promos .bundlestack-widget__promo, .bundlestack-widget__promos .bundlestack-widget__mix, .bundlestack-widget__promos .bundlestack-widget__gift",
      )
    ) {
      showWidget(root);
      return;
    }
    root.dataset.bsWidgetState = "hidden";
    root.classList.add("bundlestack-widget--hidden");
    root.classList.remove(
      "bundlestack-widget--pending",
      "bundlestack-widget--loading",
    );
    root.hidden = true;
    root.setAttribute("hidden", "");
    root.style.setProperty("display", "none", "important");
  }

  function whenIdle(callback) {
    if (typeof requestIdleCallback === "function") {
      requestIdleCallback(() => callback(), { timeout: 1200 });
      return;
    }
    setTimeout(callback, 1);
  }

  function loadOffers(root) {
    const productId = root.dataset.productId;
    const proxyPath = root.dataset.proxyPath;
    const priceCents = parseInt(root.dataset.priceCents, 10) || 0;
    const currency = root.dataset.currency || "USD";
    const tiersEl = root.querySelector(".bundlestack-widget__tiers");

    if (!productId || !proxyPath || !tiersEl) {
      if (tiersEl && !productId) {
        tiersEl.innerHTML =
          `<p class="bundlestack-widget__empty">${t("preview")}</p>`;
      }
      hideWidget(root);
      return;
    }

    const url = `${proxyPath}?product_id=${encodeURIComponent(productId)}`;
    const fetchJson =
      window.__bundlestackFetchJson ||
      ((path) =>
        fetch(path).then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        }));

    fetchJson(url).then((data) => {
        const offers = data.offers || [];
        const offer = offers[0];
        const variant = offer ? pickVariant(offer) : "A";
        const activeTiers =
          offer && variant === "B" && Array.isArray(offer.variantBTiers) && offer.variantBTiers.length > 0
            ? offer.variantBTiers
            : offer?.tiers || [];

        if (offers.length === 0 || !offer || activeTiers.length === 0) {
          hideWidget(root);
          return;
        }

        root.dataset.bsOfferId = offer.id || "";
        root.dataset.bsVariant = variant;
        window.__bundlestackApplyLook?.(root, offer.widgetLook);
        showWidget(root);
        tiersEl.innerHTML = activeTiers
          .map((tier) => {
            const minQty = Math.max(1, Math.floor(Number(tier.minQty)) || 1);
            const getQty = Math.max(1, Math.floor(Number(tier.getQty)) || 1);
            const isBogo = offer.offerType === "bogo" || Number(tier.getQty) > 0;
            const cartQty = isBogo ? minQty + getQty : minQty;
            const display = {
              ...tier,
              minQty,
              ...(isBogo
                ? {
                    discountType: "percentage",
                    discountValue: (100 * getQty) / cartQty,
                  }
                : {}),
            };
            const label = isBogo
              ? t("buyGetFree", { buy: minQty, get: getQty })
              : t("buy", { qty: minQty });
            const badge = isBogo ? t("free") : formatBadge(display);
            const price = renderPrice(priceCents, display, currency);
            const ribbon = tier.badge?.trim()
              ? `<span class="bundlestack-widget__tier-ribbon">${escapeHtml(localizeBadge(tier.badge.trim()))}</span>`
              : "";

            return `<button type="button" class="bundlestack-widget__tier" data-min-qty="${cartQty}">${ribbon}<span class="bundlestack-widget__tier-radio" aria-hidden="true"></span><span class="bundlestack-widget__tier-label">${escapeHtml(label)}</span><span class="bundlestack-widget__tier-meta"><span class="bundlestack-widget__tier-badge">${escapeHtml(badge)}</span>${price}</span></button>`;
          })
          .join("");

        tiersEl.querySelectorAll(".bundlestack-widget__tier").forEach((tierEl) => {
          tierEl.addEventListener("click", () => {
            const wasSelected = tierEl.classList.contains(
              "bundlestack-widget__tier--selected"
            );
            selectTier(root, tierEl, tierEl.dataset.minQty);
            if (!wasSelected) trackOfferEvent(root, "click");
          });
        });

        renderSubscription(root, offer, tiersEl);
        ensureClearButton(root, tiersEl);
        updateClearButton(root);
        installCheckoutGuards(root);

        const qtyInput = findQuantityInput(root);
        if (qtyInput) {
          qtyInput.addEventListener("change", () =>
            syncSelectedFromQuantity(root)
          );
          qtyInput.addEventListener("input", () =>
            syncSelectedFromQuantity(root)
          );
        }

        const firstTier = tiersEl.querySelector(".bundlestack-widget__tier");
        const isBogo =
          offer.offerType === "bogo" || Number(activeTiers[0]?.getQty) > 0;
        if (isBogo && firstTier) {
          selectTier(root, firstTier, firstTier.dataset.minQty);
        } else if (qtyInput) {
          syncSelectedFromQuantity(root);
        }
        if (!root.dataset.bsViewTracked) trackOfferEvent(root, "view");
      })
      .catch(() => {
        hideWidget(root);
      });
  }

  function initWidget(root) {
    // Fetch right away on idle rather than waiting for the app block's
    // placeholder to enter the viewport. Merchants can place the block in a
    // section far down the page while the offer's placement moves the widget
    // into the buy box, so waiting for the placeholder would leave the widget
    // invisible on the product page until the shopper scrolled to the bottom.
    whenIdle(() => {
      const ready = window.__bundlestackEnsureWidget
        ? window.__bundlestackEnsureWidget(root)
        : Promise.resolve(true);
      Promise.resolve(ready).then((hasDiscounts) => {
        if (hasDiscounts) loadOffers(root);
      });
    });
  }

  if (!window.__bundlestackWidgetInit) {
    window.__bundlestackWidgetInit = true;
    document.querySelectorAll(".bundlestack-widget").forEach(initWidget);
  }
})();
