"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  getLocaleDirection,
  LOCALE_COOKIE,
  normalizeLocale,
  translate,
  translateTree,
  type Locale,
} from "./lib/translations";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (source: string) => string;
  localize: <T,>(value: T) => T;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

/* The tab title and the meta description are dictionary entries; the provider
   keeps them in step with the active locale, and the server renders the same
   values for the locale in the cookie. */
const SITE_TITLE = "الملاءمة المكانية لمواقع الطاقة الشمسية";
const SITE_DESCRIPTION =
  "تحليل جغرافي تفاعلي لاختيار المواقع الأنسب لمحطات الطاقة الشمسية في الصحراء الغربية بمصر.";
const OG_LOCALES: Record<Locale, string> = {
  ar: "ar_EG",
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
  zh: "zh_CN",
};

export function LocaleProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale: Locale;
}) {
  const [locale, setLocaleState] = useState(initialLocale);

  const setLocale = useCallback((nextLocale: Locale) => {
    const safeLocale = normalizeLocale(nextLocale);
    document.documentElement.lang = safeLocale;
    document.documentElement.dir = getLocaleDirection(safeLocale);
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${LOCALE_COOKIE}=${safeLocale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", safeLocale);
      window.history.replaceState(window.history.state, "", url.toString());
    } catch {
      /* history is unavailable (older browsers, sandboxed frames) */
    }
    setLocaleState(safeLocale);
  }, []);

  useEffect(() => {
    const title = translate(locale, SITE_TITLE);
    const description = translate(locale, SITE_DESCRIPTION);
    const setMeta = (selector: string, content: string) => {
      document.querySelector(selector)?.setAttribute("content", content);
    };

    document.documentElement.lang = locale;
    document.documentElement.dir = getLocaleDirection(locale);
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:locale"]', OG_LOCALES[locale]);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
  }, [locale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: (source) => translate(locale, source),
      localize: (source) => translateTree(locale, source),
    }),
    [locale, setLocale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}
