"use client";

import { LOCALE_OPTIONS } from "../lib/translations";
import { useLocale } from "../LocaleProvider";

export default function LanguageSelector() {
  const { locale, setLocale, t } = useLocale();

  return (
    <label className="relative inline-flex h-10 items-center">
      <span className="sr-only">{t("لغة الموقع")}</span>
      <select
        aria-label={t("لغة الموقع")}
        value={locale}
        onChange={(event) => setLocale(event.target.value as (typeof LOCALE_OPTIONS)[number]["code"])}
        className="h-10 max-w-[8.25rem] appearance-none rounded-xl border border-white/10 bg-night-950/75 ps-3 pe-8 text-xs font-semibold text-sand-100 outline-none transition-colors hover:border-solar-400/35 focus-visible:ring-2 focus-visible:ring-solar-400"
      >
        {LOCALE_OPTIONS.map((option) => (
          <option key={option.code} value={option.code} className="bg-night-900">
            {option.label}
          </option>
        ))}
      </select>
      <span aria-hidden="true" className="pointer-events-none absolute end-3 text-[9px] text-sand-400">
        ▾
      </span>
    </label>
  );
}
