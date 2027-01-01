import { useLocation, useNavigate } from "react-router";
import { localeCookie, SUPPORTED_LOCALES, type AppLocale } from "../i18n";
import { LOCALE_NAMES } from "../marketing";
import styles from "./LocaleSwitcher.module.css";

export function LocaleSwitcher({
  locale,
  label,
}: {
  locale: AppLocale;
  label: string;
}) {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <label className={styles.switcher}>
      <span className={styles.label}>{label}</span>
      <select
        className={styles.select}
        value={locale}
        aria-label={label}
        onChange={(event) => {
          const next = event.target.value as AppLocale;
          document.cookie = localeCookie(next);
          const params = new URLSearchParams(location.search);
          if (next === "en") params.delete("locale");
          else params.set("locale", next);
          const search = params.toString();
          navigate({
            pathname: location.pathname,
            search: search ? `?${search}` : "",
            hash: location.hash,
          });
        }}
      >
        {SUPPORTED_LOCALES.map((loc) => (
          <option key={loc} value={loc}>
            {LOCALE_NAMES[loc] ?? loc}
          </option>
        ))}
      </select>
    </label>
  );
}
