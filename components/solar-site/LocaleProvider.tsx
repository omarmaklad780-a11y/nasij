"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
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
    setLocaleState(safeLocale);
  }, []);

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
