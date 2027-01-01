import type { OfferReport } from "../../models/offer-reporting.server";
import { useI18n } from "../../i18n/I18nProvider";
import styles from "./offer-form.module.css";

type OfferReportPanelProps = {
  report: OfferReport | null;
};

function formatPercent(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return "0%";
  const percent = value * 100;
  if (percent < 10) return `${percent.toFixed(1)}%`;
  return `${Math.round(percent)}%`;
}

function formatDay(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function OfferReportPanel({ report }: OfferReportPanelProps) {
  const { t } = useI18n();
  if (!report) return null;

  const hasActivity =
    report.views > 0 ||
    report.clicks > 0 ||
    report.addToCarts > 0 ||
    report.checkouts > 0 ||
    report.redemptions > 0;
  const maxViews = Math.max(...report.days.map((day) => day.views), 1);

  return (
    <section className={styles.reportPanel}>
      <div className={styles.reportHeader}>
        <div>
          <h2 className={styles.reportTitle}>{t("report.title")}</h2>
          <p className={styles.reportSubtitle}>
            {t("report.subtitle", { days: report.days.length })}
          </p>
        </div>
        {report.experimentEnabled ? (
          <span className={styles.reportAbBadge}>{t("offers.abTitle")}</span>
        ) : null}
      </div>

      <div className={styles.reportMetrics}>
        <div className={styles.reportMetric}>
          <span className={styles.reportMetricLabel}>{t("report.views")}</span>
          <strong className={styles.reportMetricValue}>{report.views}</strong>
        </div>
        <div className={styles.reportMetric}>
          <span className={styles.reportMetricLabel}>{t("report.clicks")}</span>
          <strong className={styles.reportMetricValue}>{report.clicks}</strong>
          <span className={styles.reportMetricHint}>
            {t("report.clickRate")}: {formatPercent(report.clickRate)}
          </span>
        </div>
        <div className={styles.reportMetric}>
          <span className={styles.reportMetricLabel}>
            {t("report.addToCarts")}
          </span>
          <strong className={styles.reportMetricValue}>
            {report.addToCarts}
          </strong>
          <span className={styles.reportMetricHint}>
            {t("report.atcRate")}: {formatPercent(report.addToCartRate)}
          </span>
        </div>
        <div className={styles.reportMetric}>
          <span className={styles.reportMetricLabel}>
            {t("report.checkouts")}
          </span>
          <strong className={styles.reportMetricValue}>
            {report.checkouts}
          </strong>
          <span className={styles.reportMetricHint}>
            {t("report.checkoutRate")}: {formatPercent(report.checkoutRate)}
          </span>
        </div>
        <div className={styles.reportMetric}>
          <span className={styles.reportMetricLabel}>
            {t("report.redemptions")}
          </span>
          <strong className={styles.reportMetricValue}>
            {report.redemptions}
          </strong>
          <span className={styles.reportMetricHint}>
            {t("report.redemptionsHint")}
          </span>
        </div>
      </div>

      {!hasActivity ? (
        <p className={styles.reportEmpty}>{t("report.empty")}</p>
      ) : (
        <div className={styles.reportChartBlock}>
          <p className={styles.reportChartTitle}>
            {t("report.dailyTitle")}
          </p>
          <div className={styles.reportBars} role="img" aria-label={t("report.dailyTitle")}>
            {report.days.map((day) => (
              <span
                key={day.date}
                className={styles.reportBarCol}
                title={`${formatDay(day.date)} — ${day.views} ${t("report.viewsLower")}`}
              >
                <span
                  className={styles.reportBar}
                  style={{
                    height: `${Math.max(4, Math.round((day.views / maxViews) * 100))}%`,
                  }}
                />
              </span>
            ))}
          </div>
        </div>
      )}

      {report.experimentEnabled ? (
        <div className={styles.reportAb}>
          <h3 className={styles.reportAbTitle}>{t("report.abTitle")}</h3>
          <p className={styles.reportSubtitle}>
            {t("report.abSubtitle", { split: report.experimentSplit })}
          </p>
          <div className={styles.reportTableWrap}>
            <table className={styles.reportTable}>
              <thead>
                <tr>
                  <th>{t("report.variant")}</th>
                  <th>{t("report.traffic")}</th>
                  <th>{t("report.views")}</th>
                  <th>{t("report.clicks")}</th>
                  <th>{t("report.clickRate")}</th>
                  <th>{t("report.addToCarts")}</th>
                  <th>{t("report.atcRate")}</th>
                </tr>
              </thead>
              <tbody>
                {report.variants.map((variant) => {
                  const isWinner = report.winner === variant.variant;
                  const traffic =
                    variant.variant === "A"
                      ? `${100 - report.experimentSplit}%`
                      : `${report.experimentSplit}%`;
                  const label =
                    variant.variant === "A"
                      ? t("report.variantA")
                      : variant.label;
                  return (
                    <tr
                      key={variant.variant}
                      className={isWinner ? styles.reportWinnerRow : undefined}
                    >
                      <td>
                        <span className={styles.reportVariantName}>
                          {label}
                        </span>
                        {isWinner ? (
                          <span className={styles.reportWinnerBadge}>
                            {t("report.winner")}
                            {report.winnerMetric === "addToCarts"
                              ? ` · ${t("report.winnerMetricAtc")}`
                              : report.winnerMetric === "clicks"
                                ? ` · ${t("report.winnerMetricClicks")}`
                                : ""}
                          </span>
                        ) : null}
                      </td>
                      <td>{traffic}</td>
                      <td>{variant.views}</td>
                      <td>{variant.clicks}</td>
                      <td>{formatPercent(variant.clickRate)}</td>
                      <td>{variant.addToCarts}</td>
                      <td>{formatPercent(variant.addToCartRate)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <p className={styles.reportAbHint}>
          {t("report.noExperiment")} · {t("report.enableAb")}
        </p>
      )}
    </section>
  );
}
