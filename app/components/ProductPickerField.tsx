import { useCallback, useEffect, useRef, useState } from "react";
import { useAppBridge } from "@shopify/app-bridge-react";
import { SButton } from "./polaris";
import { useI18n } from "../i18n/I18nProvider";
import styles from "./offer-form/offer-form.module.css";

export type SelectedProduct = {
  id: string;
  title: string;
  imageUrl?: string;
  imageAlt?: string;
};

type ProductPickerFieldProps = {
  name?: string;
  initialProducts?: SelectedProduct[];
  required?: boolean;
  browseLabel?: string;
  resourceType?: "product" | "collection";
  onProductsChange?: (count: number) => void;
  onSelectionChange?: (products: SelectedProduct[]) => void;
};

export function ProductPickerField({
  name = "productIds",
  initialProducts = [],
  required = true,
  browseLabel,
  resourceType = "product",
  onProductsChange,
  onSelectionChange,
}: ProductPickerFieldProps) {
  const { t } = useI18n();
  const shopify = useAppBridge();
  const resolvedBrowseLabel =
    browseLabel ??
    (resourceType === "collection"
      ? t("offers.browseCollections")
      : t("offers.browse"));
  const [products, setProducts] = useState<SelectedProduct[]>(initialProducts);
  const onProductsChangeRef = useRef(onProductsChange);
  const hiddenInputRef = useRef<HTMLInputElement>(null);
  const onSelectionChangeRef = useRef(onSelectionChange);

  useEffect(() => {
    onProductsChangeRef.current = onProductsChange;
  }, [onProductsChange]);

  useEffect(() => {
    onProductsChangeRef.current?.(products.length);
  }, [products.length]);

  useEffect(() => {
    onSelectionChangeRef.current = onSelectionChange;
  }, [onSelectionChange]);

  useEffect(() => {
    onSelectionChangeRef.current?.(products);
  }, [products]);

  const hiddenValue = products.map((product) => product.id).join("\n");

  useEffect(() => {
    const input = hiddenInputRef.current;
    if (!input) return;

    if (input.value !== hiddenValue) {
      input.value = hiddenValue;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }, [hiddenValue]);

  const openPicker = useCallback(async () => {
    const selected = await shopify.resourcePicker({
      type: resourceType,
      multiple: true,
      selectionIds: products.map((product) => ({ id: product.id })),
    });

    if (!selected || selected.length === 0) return;

    setProducts(
      selected.map((item) => {
        const title =
          "title" in item && item.title ? String(item.title) : item.id;
        const images =
          "images" in item && Array.isArray(item.images) ? item.images : [];
        const firstImage = images[0] as
          | { originalSrc?: string; altText?: string }
          | undefined;
        const collectionImage =
          "image" in item && item.image && typeof item.image === "object"
            ? (item.image as { originalSrc?: string; altText?: string })
            : undefined;
        const imageUrl = firstImage?.originalSrc ?? collectionImage?.originalSrc;
        const imageAlt = firstImage?.altText ?? collectionImage?.altText;

        return {
          id: item.id,
          title,
          ...(imageUrl
            ? {
                imageUrl,
                ...(imageAlt ? { imageAlt } : {}),
              }
            : {}),
        };
      }),
    );
  }, [shopify, products, resourceType]);

  const removeProduct = (id: string) => {
    setProducts((current) => current.filter((product) => product.id !== id));
  };

  return (
    <div>
      <input
        ref={hiddenInputRef}
        type="hidden"
        name={name}
        defaultValue={hiddenValue}
        required={required && products.length === 0}
      />

      <div className={styles.productToolbar}>
        <input
          className={styles.searchInput}
          type="text"
          placeholder={
            resourceType === "collection"
              ? t("picker.searchCollections")
              : t("picker.search")
          }
          readOnly
          onFocus={openPicker}
          aria-label={
            resourceType === "collection"
              ? t("picker.searchCollections")
              : t("picker.search")
          }
        />
        <SButton type="button" variant="secondary" onClick={openPicker}>
          {resolvedBrowseLabel}
        </SButton>
      </div>

      {products.length === 0 ? (
        <p className={styles.emptyProducts}>
          {resourceType === "collection"
            ? t("picker.emptyCollections")
            : t("picker.empty")}
        </p>
      ) : (
        <ul className={styles.productList}>
          {products.map((product) => (
            <li key={product.id} className={styles.productRow}>
              <div className={styles.productThumb} aria-hidden="true">
                {product.imageUrl ? (
                  <img
                    className={styles.productThumbImage}
                    src={product.imageUrl}
                    alt={product.imageAlt || ""}
                    width={40}
                    height={40}
                    loading="lazy"
                  />
                ) : null}
              </div>
              <div className={styles.productMeta}>
                <p className={styles.productName}>{product.title}</p>
                <p className={styles.productSubtext}>{t("picker.included")}</p>
              </div>
              <button
                type="button"
                className={styles.removeButton}
                onClick={() => removeProduct(product.id)}
                aria-label={t("picker.remove", { title: product.title })}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
