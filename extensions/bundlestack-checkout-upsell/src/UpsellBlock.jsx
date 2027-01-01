import '@shopify/ui-extensions/preact';
import { render } from 'preact';
import { useState } from 'preact/hooks';
import {
  useAppMetafields,
  useApplyCartLinesChange,
  useCartLines,
  useTranslate,
} from '@shopify/ui-extensions/checkout/preact';

export function mountUpsell(mode) {
  render(<UpsellBlock mode={mode} />, document.body);
}

function parsePayload(entries) {
  if (!Array.isArray(entries)) return null;
  for (const entry of entries) {
    const raw = entry?.metafield?.value;
    if (raw == null) continue;
    if (typeof raw === 'object') return raw;
    try {
      return JSON.parse(raw);
    } catch {
      // ignore malformed metafield
    }
  }
  return null;
}

function formatPrice(value, currency) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return '';
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currency || 'USD',
    }).format(amount);
  } catch {
    return `$${amount.toFixed(2)}`;
  }
}

function formatDiscount(item, currency) {
  const value = Number(item?.discountValue) || 0;
  if (value <= 0) return '';
  if (item.discountType === 'fixed') {
    const amount = formatPrice(value, currency);
    return amount ? `-${amount}` : '';
  }
  return `-${value}%`;
}

function UpsellBlock({ mode }) {
  const t = useTranslate();
  const entries = useAppMetafields({
    type: 'shop',
    namespace: '$app:bundlestack-storefront',
    key: 'storefront',
  });
  const cartLines = useCartLines();
  const applyCartLinesChange = useApplyCartLinesChange();
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');

  const payload = parsePayload(entries);
  const config = payload?.config?.checkoutUpsell;
  if (!payload || payload.plan !== 'pro' || !config || config.enabled === false) {
    return null;
  }
  if (payload.checkout && payload.checkout.enabled === false) {
    return null;
  }
  if (mode === 'checkout' && config.showInCheckout === false) return null;
  if (mode === 'thankyou' && config.showOnThankYou === false) return null;

  const products = payload.products || {};
  const items = [];
  const seen = new Set();
  const addItem = (productId, extra) => {
    const detail = products[productId];
    if (!detail || !detail.variantId || detail.available === false) return;
    if (seen.has(detail.variantId)) return;
    seen.add(detail.variantId);
    const discount = formatDiscount(extra, detail.currency);
    items.push({
      key: detail.variantId,
      variantId: detail.variantId,
      imageUrl: detail.imageUrl,
      price: detail.price,
      currency: detail.currency,
      ...extra,
      // Never let an absent custom title overwrite the hydrated product title.
      title: extra?.title || detail.title,
      discount,
    });
  };

  if (mode === 'checkout') {
    for (const productId of config.productIds || []) {
      addItem(productId, { kind: 'upsell' });
    }
    for (const rec of payload.checkout?.recommendations || []) {
      for (const productId of rec.recommendedProductIds || []) {
        addItem(productId, {
          kind: 'recommendation',
          description: rec.headline || '',
          badge: rec.badge || '',
          discountType: rec.discountType,
          discountValue: rec.discountValue,
        });
      }
    }
    for (const addOn of payload.checkout?.addOns || []) {
      addItem(addOn.productId, {
        kind: 'addon',
        title: addOn.title || undefined,
        description: addOn.description || '',
        badge: addOn.badge || '',
        discountType: addOn.discountType,
        discountValue: addOn.discountValue,
      });
    }
  } else {
    for (const productId of config.thankYouProductIds || []) {
      addItem(productId, { kind: 'upsell' });
    }
    for (const addOn of payload.checkout?.addOns || []) {
      addItem(addOn.productId, {
        kind: 'addon',
        title: addOn.title || undefined,
        description: addOn.description || '',
        badge: addOn.badge || '',
        discountType: addOn.discountType,
        discountValue: addOn.discountValue,
      });
    }
  }

  if (items.length === 0) return null;

  const heading =
    mode === 'checkout'
      ? config.title || 'Add a little extra'
      : config.thankYouTitle || config.title || 'One more thing';
  const description =
    mode === 'checkout'
      ? config.description || ''
      : config.thankYouDescription || config.description || '';

  const inCart = (variantId) =>
    (cartLines || []).some(
      (line) =>
        line.merchandise?.id === variantId ||
        line.merchandise?.target?.id === variantId,
    );

  const addLine = async (item) => {
    setError('');
    setBusyId(item.key);
    try {
      const result = await applyCartLinesChange({
        type: 'addCartLine',
        merchandiseId: item.variantId,
        quantity: 1,
      });
      if (result?.type === 'error') {
        setError(result.message || t('upsell.error'));
      }
    } catch {
      setError(t('upsell.error'));
    } finally {
      setBusyId('');
    }
  };

  return (
    <s-section heading={heading || undefined}>
      <s-stack direction="block" gap="base">
        {description ? <s-text color="subdued">{description}</s-text> : null}
        {error ? <s-banner tone="critical">{error}</s-banner> : null}
        <s-stack direction="block" gap="small-200">
          {items.map((item) => {
            const added = inCart(item.variantId);
            const busy = busyId === item.key;
            return (
              <s-box
                key={item.key}
                padding="base"
                border="base"
                borderRadius="base"
              >
                <s-stack direction="inline" gap="base" alignItems="center">
                  {item.imageUrl ? (
                    <s-box inlineSize="56px" borderRadius="base" overflow="hidden">
                      <s-image src={item.imageUrl} alt="" inlineSize="fill" />
                    </s-box>
                  ) : null}
                  <s-stack direction="block" gap="small-200">
                    <s-stack direction="inline" gap="small-200" alignItems="center">
                      <s-text type="strong">{item.title}</s-text>
                      {item.badge ? <s-badge>{item.badge}</s-badge> : null}
                      {item.discount ? <s-badge>{item.discount}</s-badge> : null}
                    </s-stack>
                    {item.description ? (
                      <s-text color="subdued">{item.description}</s-text>
                    ) : null}
                    <s-text>
                      {formatPrice(item.price, item.currency)}
                    </s-text>
                  </s-stack>
                  <s-button
                    variant="secondary"
                    disabled={added || busy}
                    loading={busy}
                    onClick={() => addLine(item)}
                  >
                    {added ? t('upsell.added') : busy ? t('upsell.adding') : t('upsell.add')}
                  </s-button>
                </s-stack>
              </s-box>
            );
          })}
        </s-stack>
      </s-stack>
    </s-section>
  );
}
