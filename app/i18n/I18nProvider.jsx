import { createContext, useContext, useMemo } from "react";
import {
  messagesFor,
  negotiateLocale,
  t as translate,
  plural as pluralize,
} from "./index";

const I18nContext = createContext(null);

export function I18nProvider({ locale, children }) {
  const value = useMemo(() => {
    const resolved = negotiateLocale(locale);
    const messages = messagesFor(resolved);

    return {
      locale: resolved,
      messages,
      t: (key, vars) => translate(messages, key, vars),
      plural: (key, count, vars) => pluralize(messages, key, count, vars),
    };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);

  if (!value) {
    const messages = messagesFor("en");

    return {
      locale: "en",
      messages,
      t: (key, vars) => translate(messages, key, vars),
      plural: (key, count, vars) => pluralize(messages, key, count, vars),
    };
  }

  return value;
}
