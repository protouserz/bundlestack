import { useState, type ReactNode } from "react";
import { SButton } from "../polaris";
import { useI18n } from "../../i18n/I18nProvider";
import styles from "../offer-form/offer-form.module.css";

type CouponFormProps = {
  mode: "create" | "edit";
  defaultTitle?: string;
  defaultCode?: string;
  defaultStatus?: string;
  defaultDiscountType?: "percentage" | "fixed";
  defaultDiscountValue?: number;
  defaultAppliesOncePerCustomer?: boolean;
  defaultUsageLimit?: number | null;
  defaultStartsAt?: string | null;
  defaultEndsAt?: string | null;
  error?: string;
  isSaving?: boolean;
  deleteButton?: ReactNode;
};

function toDateInputValue(value?: string | null) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 16);
}

export function CouponForm({
  mode,
  defaultTitle = "",
  defaultCode = "",
  defaultStatus = "active",
  defaultDiscountType = "percentage",
  defaultDiscountValue = 10,
  defaultAppliesOncePerCustomer = true,
  defaultUsageLimit = null,
  defaultStartsAt = null,
  defaultEndsAt = null,
  error,
  isSaving = false,
  deleteButton,
}: CouponFormProps) {
  const { t } = useI18n();
  const statusOptions = [
    {
      value: "active",
      label: t("status.active"),
      help: t("status.activeHelpCoupon"),
    },
    {
      value: "draft",
      label: t("status.draft"),
      help: t("status.draftHelpCoupon"),
    },
    {
      value: "paused",
      label: t("status.paused"),
      help: t("status.pausedHelpCoupon"),
    },
  ] as const;
  const [title, setTitle] = useState(defaultTitle);
  const [code, setCode] = useState(defaultCode);
  const [status, setStatus] = useState(defaultStatus);
  const [discountType, setDiscountType] = useState(defaultDiscountType);
  const [discountValue, setDiscountValue] = useState(defaultDiscountValue);
  const [appliesOncePerCustomer, setAppliesOncePerCustomer] = useState(
    defaultAppliesOncePerCustomer,
  );
  const [usageLimit, setUsageLimit] = useState(
    defaultUsageLimit != null ? String(defaultUsageLimit) : "",
  );
  const [startsAt, setStartsAt] = useState(toDateInputValue(defaultStartsAt));
  const [endsAt, setEndsAt] = useState(toDateInputValue(defaultEndsAt));

  const statusHelp =
    statusOptions.find((option) => option.value === status)?.help ?? "";

  return (
    <>
      <div className={styles.pageHeader}>
        <SButton variant="tertiary" href="/app/coupons">
          {t("coupons.back")}
        </SButton>
        <div className={styles.formActions}>
          <SButton variant="secondary" href="/app/coupons">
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
                ? t("coupons.create")
                : t("common.save")}
          </button>
        </div>
      </div>

      {error ? (
        <div className={styles.errorBanner}>
          <s-banner tone="critical">{error}</s-banner>
        </div>
      ) : null}

      <div className={styles.layout}>
        <div className={styles.main}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("coupons.details")}</h2>
            <div className={styles.fieldGrid}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>{t("coupons.name")}</span>
                <input
                  className={styles.input}
                  name="title"
                  required
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder={t("coupons.namePlaceholder")}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>{t("coupons.code")}</span>
                <input
                  className={styles.input}
                  name="code"
                  required
                  value={code}
                  onChange={(event) =>
                    setCode(event.target.value.toUpperCase())
                  }
                  placeholder="SAVE10"
                />
              </label>
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("coupons.discount")}</h2>
            <p className={styles.cardDescription}>{t("coupons.discountHelp")}</p>
            <div className={styles.fieldGrid}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>{t("coupons.type")}</span>
                <select
                  className={styles.select}
                  name="discountType"
                  value={discountType}
                  onChange={(event) =>
                    setDiscountType(
                      event.target.value === "fixed" ? "fixed" : "percentage",
                    )
                  }
                >
                  <option value="percentage">{t("coupons.pctOff")}</option>
                  <option value="fixed">{t("coupons.fixedOff")}</option>
                </select>
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {discountType === "percentage"
                    ? t("coupons.percent")
                    : t("coupons.amountUsd")}
                </span>
                <input
                  className={styles.input}
                  name="discountValue"
                  type="number"
                  min={discountType === "percentage" ? 1 : 0.01}
                  max={discountType === "percentage" ? 100 : undefined}
                  step={discountType === "percentage" ? 1 : 0.01}
                  required
                  value={discountValue}
                  onChange={(event) =>
                    setDiscountValue(Number(event.target.value) || 0)
                  }
                />
              </label>
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("coupons.limits")}</h2>
            <div className={styles.fieldGrid}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>{t("coupons.usageLimit")}</span>
                <input
                  className={styles.input}
                  name="usageLimit"
                  type="number"
                  min={1}
                  value={usageLimit}
                  onChange={(event) => setUsageLimit(event.target.value)}
                  placeholder={t("coupons.unlimited")}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>{t("coupons.oncePer")}</span>
                <select
                  className={styles.select}
                  name="appliesOncePerCustomer"
                  value={appliesOncePerCustomer ? "true" : "false"}
                  onChange={(event) =>
                    setAppliesOncePerCustomer(event.target.value === "true")
                  }
                >
                  <option value="true">{t("common.yes")}</option>
                  <option value="false">{t("common.no")}</option>
                </select>
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>{t("coupons.starts")}</span>
                <input
                  className={styles.input}
                  name="startsAt"
                  type="datetime-local"
                  value={startsAt}
                  onChange={(event) => setStartsAt(event.target.value)}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>{t("coupons.ends")}</span>
                <input
                  className={styles.input}
                  name="endsAt"
                  type="datetime-local"
                  value={endsAt}
                  onChange={(event) => setEndsAt(event.target.value)}
                />
              </label>
            </div>
          </section>
        </div>

        <aside className={styles.sidebar}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("coupons.summary")}</h2>
            <ul className={styles.summaryList}>
              <li className={styles.summaryItem}>
                <span className={styles.summaryLabel}>{t("coupons.code")}</span>
                <span className={styles.summaryValue}>{code || "—"}</span>
              </li>
              <li className={styles.summaryItem}>
                <span className={styles.summaryLabel}>{t("coupons.discount")}</span>
                <span className={styles.summaryValue}>
                  {discountType === "percentage"
                    ? t("offers.pctOff", { value: discountValue })
                    : t("offers.amtOff", { value: Number(discountValue).toFixed(2) })}
                </span>
              </li>
              <li className={styles.summaryItem}>
                <span className={styles.summaryLabel}>{t("coupons.usage")}</span>
                <span className={styles.summaryValue}>
                  {usageLimit
                    ? t("coupons.usageTotal", { count: usageLimit })
                    : t("coupons.unlimited")}
                  {appliesOncePerCustomer ? t("coupons.oncePerSuffix") : ""}
                </span>
              </li>
            </ul>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("coupons.status")}</h2>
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
              <h2 className={styles.cardTitle}>{t("coupons.danger")}</h2>
              <p className={styles.dangerText}>{t("coupons.dangerBody")}</p>
              {deleteButton}
            </section>
          ) : null}
        </aside>
      </div>
    </>
  );
}
