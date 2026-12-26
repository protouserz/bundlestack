import { useEffect, useRef, useState, type ReactNode } from "react";
import { SButton } from "../polaris";
import {
  ProductPickerField,
  type SelectedProduct,
} from "../ProductPickerField";
import styles from "../offer-form/offer-form.module.css";
import type {
  PromotionType,
  PromotionConfigMap,
} from "../../models/promotion.types";
import { defaultConfigForType } from "../../models/promotion.types";
import { useI18n } from "../../i18n/I18nProvider";
import type { MessageKey } from "../../i18n";

const TYPE_LABEL: Record<PromotionType, MessageKey> = {
  bogo: "promotions.bogo",
  free_gift: "promotions.gifts",
  mix_match: "promotions.mix",
  bundle_builder: "promotions.builder",
  fbt: "promotions.fbt",
};

const TYPE_SHORT: Record<PromotionType, MessageKey> = {
  bogo: "promotions.bogoShort",
  free_gift: "promotions.giftsShort",
  mix_match: "promotions.mixShort",
  bundle_builder: "promotions.builderShort",
  fbt: "promotions.fbtShort",
};

const TYPE_DESC: Record<PromotionType, MessageKey> = {
  bogo: "promotions.bogoDesc",
  free_gift: "promotions.giftsDesc",
  mix_match: "promotions.mixDesc",
  bundle_builder: "promotions.builderDesc",
  fbt: "promotions.fbtDesc",
};

type PromotionFormProps = {
  mode: "create" | "edit";
  promotionType: PromotionType;
  listHref: string;
  defaultTitle?: string;
  defaultStatus?: string;
  defaultConfig?: PromotionConfigMap[PromotionType];
  defaultProductIds?: string[];
  defaultProducts?: SelectedProduct[];
  defaultGetProducts?: SelectedProduct[];
  defaultGiftProducts?: SelectedProduct[];
  defaultRecommendedProducts?: SelectedProduct[];
  defaultCollections?: SelectedProduct[];
  error?: string;
  isSaving?: boolean;
  deleteButton?: ReactNode;
  children?: ReactNode;
};

export function PromotionFormShell({
  mode,
  promotionType,
  listHref,
  defaultTitle = "",
  defaultStatus = "draft",
  defaultConfig,
  defaultProductIds = [],
  defaultProducts,
  defaultGetProducts = [],
  defaultGiftProducts = [],
  defaultRecommendedProducts = [],
  defaultCollections = [],
  error,
  isSaving = false,
  deleteButton,
  children,
}: PromotionFormProps) {
  const { t } = useI18n();
  const label = t(TYPE_LABEL[promotionType]);
  const shortLabel = t(TYPE_SHORT[promotionType]);
  const description = t(TYPE_DESC[promotionType]);
  const statusOptions = [
    {
      value: "active",
      label: t("status.active"),
      help: t("status.activeHelpPromo"),
    },
    {
      value: "draft",
      label: t("status.draft"),
      help: t("status.draftHelpPromo"),
    },
    {
      value: "paused",
      label: t("status.paused"),
      help: t("status.pausedHelpPromo"),
    },
  ] as const;
  const [title, setTitle] = useState(
    defaultTitle || t("promotions.newName", { label }),
  );
  const [status, setStatus] = useState(defaultStatus);
  const [config, setConfig] = useState<PromotionConfigMap[PromotionType]>(
    defaultConfig ?? defaultConfigForType(promotionType),
  );
  const mixConfig =
    promotionType === "mix_match"
      ? ((defaultConfig ?? defaultConfigForType("mix_match")) as PromotionConfigMap["mix_match"])
      : null;
  const [mixTargeting, setMixTargeting] = useState<
    "products" | "any" | "collections"
  >(() => {
    if (promotionType !== "mix_match") return "products";
    if (defaultCollections.length > 0) return "collections";
    if (
      mode === "edit" &&
      mixConfig?.allowCollections &&
      (defaultProducts?.length ?? defaultProductIds.length) === 0
    ) {
      return "any";
    }
    return "products";
  });
  const configInputRef = useRef<HTMLInputElement>(null);

  const initialProducts =
    defaultProducts ??
    defaultProductIds.map((id) => ({ id, title: id }));

  useEffect(() => {
    const input = configInputRef.current;
    if (!input) return;
    const value = JSON.stringify(config);
    if (input.value !== value) {
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }, [config]);

  const statusHelp =
    statusOptions.find((option) => option.value === status)?.help ?? "";

  return (
    <>
      <div className={styles.pageHeader}>
        <SButton variant="tertiary" href={listHref}>
          {t("promotions.backTo", { label })}
        </SButton>
        <div className={styles.formActions}>
          <SButton variant="secondary" href={listHref}>
            {t("common.cancel")}
          </SButton>
          <button
            type="submit"
            className={styles.saveButton}
            disabled={isSaving}
          >
            {isSaving
              ? t("common.saving")
              : mode === "create"
                ? t("promotions.createTitle", { label: shortLabel })
                : t("common.save")}
          </button>
        </div>
      </div>

      {error ? (
        <div className={styles.errorBanner}>
          <s-banner tone="critical">{error}</s-banner>
        </div>
      ) : null}

      <s-banner tone="info">
        <s-text>
          {t("promotions.syncHelp", { label, description })}
        </s-text>
      </s-banner>

      <input
        ref={configInputRef}
        type="hidden"
        name="config"
        defaultValue={JSON.stringify(config)}
      />
      {promotionType === "mix_match" ? (
        <>
          <input type="hidden" name="mixTargeting" value={mixTargeting} />
          {mixTargeting !== "collections" ? (
            <input type="hidden" name="collectionIds" value="[]" />
          ) : null}
          {mixTargeting !== "products" ? (
            <input type="hidden" name="productIds" value="" />
          ) : null}
        </>
      ) : (
        <input type="hidden" name="collectionIds" value="[]" />
      )}

      <div className={styles.layout}>
        <div className={styles.main}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("promotions.details")}</h2>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>{t("promotions.name")}</span>
              <input
                className={styles.input}
                name="title"
                required
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder={label}
              />
            </label>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>
              {promotionType === "fbt"
                ? t("promotions.anchorProducts")
                : promotionType === "mix_match"
                  ? t("promotions.mixTargeting")
                  : t("offers.products")}
            </h2>
            {promotionType === "mix_match" ? (
              <>
                <p className={styles.cardDescription}>
                  {t("promotions.mixTargetingHelp")}
                </p>
                <div className={styles.choiceList}>
                  <label className={styles.checkboxRow}>
                    <input
                      type="radio"
                      name="mixTargetingChoice"
                      checked={mixTargeting === "products"}
                      onChange={() => {
                        setMixTargeting("products");
                        setConfig((current) => ({
                          ...(current as PromotionConfigMap["mix_match"]),
                          allowCollections: false,
                        }));
                      }}
                    />
                    <span>{t("offers.specificProducts")}</span>
                  </label>
                  <label className={styles.checkboxRow}>
                    <input
                      type="radio"
                      name="mixTargetingChoice"
                      checked={mixTargeting === "any"}
                      onChange={() => {
                        setMixTargeting("any");
                        setConfig((current) => ({
                          ...(current as PromotionConfigMap["mix_match"]),
                          allowCollections: true,
                        }));
                      }}
                    />
                    <span>{t("promotions.anyCollection")}</span>
                  </label>
                  <label className={styles.checkboxRow}>
                    <input
                      type="radio"
                      name="mixTargetingChoice"
                      checked={mixTargeting === "collections"}
                      onChange={() => {
                        setMixTargeting("collections");
                        setConfig((current) => ({
                          ...(current as PromotionConfigMap["mix_match"]),
                          allowCollections: true,
                        }));
                      }}
                    />
                    <span>{t("offers.collections")}</span>
                  </label>
                </div>
                {mixTargeting === "products" ? (
                  <ProductPickerField
                    name="productIds"
                    initialProducts={initialProducts}
                    required
                    browseLabel={t("offers.browse")}
                  />
                ) : mixTargeting === "collections" ? (
                  <ProductPickerField
                    name="collectionIds"
                    resourceType="collection"
                    initialProducts={defaultCollections}
                    required
                    browseLabel={t("offers.browseCollections")}
                  />
                ) : (
                  <p className={styles.cardDescription}>
                    {t("promotions.anyCollectionHelp")}
                  </p>
                )}
              </>
            ) : (
              <>
                <p className={styles.cardDescription}>
                  {promotionType === "free_gift"
                    ? t("promotions.productsHelpGift")
                    : promotionType === "fbt"
                      ? t("promotions.productsHelpFbt")
                      : t("promotions.productsHelp")}
                </p>
                <ProductPickerField
                  name="productIds"
                  initialProducts={initialProducts}
                  required={
                    promotionType === "bogo" || promotionType === "fbt"
                  }
                  browseLabel={t("offers.browse")}
                />
              </>
            )}
          </section>

          {promotionType === "bogo" &&
          !(config as PromotionConfigMap["bogo"]).sameProduct ? (
            <section className={styles.card}>
              <h2 className={styles.cardTitle}>{t("promotions.getProducts")}</h2>
              <p className={styles.cardDescription}>
                {t("promotions.getProductsHelp")}
              </p>
              <ProductPickerField
                name="getProductIds"
                initialProducts={defaultGetProducts}
                required
                browseLabel={t("promotions.browseGet")}
              />
            </section>
          ) : null}

          {promotionType === "free_gift" ? (
            <section className={styles.card}>
              <h2 className={styles.cardTitle}>{t("promotions.giftProducts")}</h2>
              <p className={styles.cardDescription}>
                {t("promotions.giftProductsHelp")}
              </p>
              <ProductPickerField
                name="giftProductIds"
                initialProducts={defaultGiftProducts}
                required={false}
                browseLabel={t("promotions.browseGift")}
              />
            </section>
          ) : null}

          {promotionType === "fbt" ? (
            <section className={styles.card}>
              <h2 className={styles.cardTitle}>{t("promotions.recommended")}</h2>
              <p className={styles.cardDescription}>
                {t("promotions.recommendedHelp")}
              </p>
              <ProductPickerField
                name="recommendedProductIds"
                initialProducts={defaultRecommendedProducts}
                required
                browseLabel={t("promotions.browseRecommended")}
              />
            </section>
          ) : null}

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("promotions.rules")}</h2>
            <p className={styles.cardDescription}>{description}</p>
            {children ?? (
              <ConfigEditor
                promotionType={promotionType}
                config={config}
                onChange={setConfig}
              />
            )}
          </section>
        </div>

        <aside className={styles.sidebar}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("offers.status")}</h2>
            <label className={styles.field}>
              <select
                className={styles.select}
                name="status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <p className={styles.statusHelp}>{statusHelp}</p>
          </section>

          {deleteButton ? (
            <section className={`${styles.card} ${styles.dangerCard}`}>
              <h2 className={styles.cardTitle}>{t("offers.danger")}</h2>
              <p className={styles.dangerText}>
                {t("promotions.dangerBody", { label })}
              </p>
              {deleteButton}
            </section>
          ) : null}
        </aside>
      </div>
    </>
  );
}

function ConfigEditor({
  promotionType,
  config,
  onChange,
}: {
  promotionType: PromotionType;
  config: PromotionConfigMap[PromotionType];
  onChange: (next: PromotionConfigMap[PromotionType]) => void;
}) {
  const { t } = useI18n();
  if (promotionType === "bogo") {
    const c = config as PromotionConfigMap["bogo"];
    return (
      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.buyQty")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.buyQuantity}
            onChange={(event) =>
              onChange({
                ...c,
                buyQuantity: Number(event.target.value) || 1,
              })
            }
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.getQty")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.getQuantity}
            onChange={(event) =>
              onChange({
                ...c,
                getQuantity: Number(event.target.value) || 1,
              })
            }
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.getDiscount")}</span>
          <select
            className={styles.select}
            value={c.getDiscountType}
            onChange={(event) =>
              onChange({
                ...c,
                getDiscountType: event.target.value as
                  | "percentage"
                  | "fixed"
                  | "free",
              })
            }
          >
            <option value="free">{t("promotions.free")}</option>
            <option value="percentage">{t("promotions.pctOff")}</option>
            <option value="fixed">{t("promotions.fixedOff")}</option>
          </select>
        </label>
        {c.getDiscountType !== "free" ? (
          <label className={styles.field}>
            <span className={styles.fieldLabel}>{t("promotions.discountValue")}</span>
            <input
              className={styles.input}
              type="number"
              min={1}
              value={c.getDiscountValue}
              onChange={(event) =>
                onChange({
                  ...c,
                  getDiscountValue: Number(event.target.value) || 0,
                })
              }
            />
          </label>
        ) : null}
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.sameProduct")}</span>
          <select
            className={styles.select}
            value={c.sameProduct ? "true" : "false"}
            onChange={(event) =>
              onChange({ ...c, sameProduct: event.target.value === "true" })
            }
          >
            <option value="true">{t("promotions.sameYes")}</option>
            <option value="false">{t("promotions.sameNo")}</option>
          </select>
        </label>
      </div>
    );
  }

  if (promotionType === "free_gift") {
    const c = config as PromotionConfigMap["free_gift"];
    return (
      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.minSubtotal")}</span>
          <input
            className={styles.input}
            type="number"
            min={0}
            value={c.minSubtotal ?? ""}
            onChange={(event) =>
              onChange({
                ...c,
                minSubtotal: event.target.value
                  ? Number(event.target.value)
                  : null,
              })
            }
            placeholder="e.g. 50"
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.minQty")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.minQuantity ?? ""}
            onChange={(event) =>
              onChange({
                ...c,
                minQuantity: event.target.value
                  ? Number(event.target.value)
                  : null,
              })
            }
            placeholder="Optional"
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.giftQty")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.giftQuantity}
            onChange={(event) =>
              onChange({
                ...c,
                giftQuantity: Number(event.target.value) || 1,
              })
            }
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.autoAdd")}</span>
          <select
            className={styles.select}
            value={c.autoAdd ? "true" : "false"}
            onChange={(event) =>
              onChange({ ...c, autoAdd: event.target.value === "true" })
            }
          >
            <option value="false">{t("promotions.autoNo")}</option>
            <option value="true">{t("promotions.autoYes")}</option>
          </select>
        </label>
      </div>
    );
  }

  if (promotionType === "mix_match") {
    const c = config as PromotionConfigMap["mix_match"];
    return (
      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.minItems")}</span>
          <input
            className={styles.input}
            type="number"
            min={2}
            value={c.minItems}
            onChange={(event) =>
              onChange({
                ...c,
                minItems: Number(event.target.value) || 2,
              })
            }
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.discountType")}</span>
          <select
            className={styles.select}
            value={c.discountType}
            onChange={(event) =>
              onChange({
                ...c,
                discountType: event.target.value as "percentage" | "fixed",
              })
            }
          >
            <option value="percentage">{t("promotions.percentage")}</option>
            <option value="fixed">{t("promotions.fixedAmount")}</option>
          </select>
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.discountValue")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.discountValue}
            onChange={(event) =>
              onChange({
                ...c,
                discountValue: Number(event.target.value) || 0,
              })
            }
          />
        </label>
      </div>
    );
  }

  if (promotionType === "bundle_builder") {
    const c = config as PromotionConfigMap["bundle_builder"];
    return (
      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.steps")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.steps.length}
            readOnly
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.bundleDiscountType")}</span>
          <select
            className={styles.select}
            value={c.discountType}
            onChange={(event) =>
              onChange({
                ...c,
                discountType: event.target.value as "percentage" | "fixed",
              })
            }
          >
            <option value="percentage">{t("promotions.percentage")}</option>
            <option value="fixed">{t("promotions.fixedAmount")}</option>
          </select>
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.discountValue")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.discountValue}
            onChange={(event) =>
              onChange({
                ...c,
                discountValue: Number(event.target.value) || 0,
              })
            }
          />
        </label>
        <p className={styles.cardDescription}>
          {t("promotions.defaultSteps")}
        </p>
      </div>
    );
  }

  const c = config as PromotionConfigMap["fbt"];
  return (
    <div className={styles.fieldGrid}>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>{t("promotions.headline")}</span>
        <input
          className={styles.input}
          value={c.headline}
          onChange={(event) =>
            onChange({ ...c, headline: event.target.value })
          }
        />
      </label>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>{t("promotions.discountType")}</span>
        <select
          className={styles.select}
          value={c.discountType}
          onChange={(event) =>
            onChange({
              ...c,
              discountType: event.target.value as "percentage" | "fixed",
            })
          }
        >
          <option value="percentage">{t("promotions.percentage")}</option>
          <option value="fixed">{t("promotions.fixedAmount")}</option>
        </select>
      </label>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>{t("promotions.discountValue")}</span>
        <input
          className={styles.input}
          type="number"
          min={1}
          value={c.discountValue}
          onChange={(event) =>
            onChange({
              ...c,
              discountValue: Number(event.target.value) || 0,
            })
          }
        />
      </label>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>{t("promotions.requireAll")}</span>
        <select
          className={styles.select}
          value={c.requireAll ? "true" : "false"}
          onChange={(event) =>
            onChange({ ...c, requireAll: event.target.value === "true" })
          }
        >
          <option value="true">{t("common.yes")}</option>
          <option value="false">{t("common.no")}</option>
        </select>
      </label>
    </div>
  );
}
