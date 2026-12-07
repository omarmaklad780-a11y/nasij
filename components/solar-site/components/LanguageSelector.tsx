"use client";

import { Globe2 } from "lucide-react";
import { LOCALE_OPTIONS } from "../lib/translations";
import { useLocale } from "../LocaleProvider";

export default function LanguageSelector() {
  const { locale, setLocale, t } = useLocale();

  return (
    <label className="relative inline-flex h-10 items-center gap-2 rounded-xl border border-solar-400/50 bg-solar-400/10 px-2.5 text-sand-100 shadow-[0_0_18px_rgba(251,191,36,0.08)] transition-colors hover:border-solar-300 focus-within:ring-2 focus-within:ring-solar-300/70">
      <Globe2 aria-hidden="true" className="hidden h-4 w-4 shrink-0 text-solar-300 min-[380px]:block" />
      <span className="sr-only">{t("لغة الموقع")}</span>
      <span aria-hidden="true" className="hidden text-[11px] font-semibold text-sand-200 sm:inline">
        {t("لغة الموقع")}
      </span>
      <select
        aria-label={t("لغة الموقع")}
        value={locale}
        onChange={(event) => setLocale(event.target.value as (typeof LOCALE_OPTIONS)[number]["code"])}
        className="h-9 w-[4.5rem] appearance-none border-0 bg-transparent ps-1 pe-4 text-xs font-bold text-sand-50 outline-none sm:w-[5.9rem]"
      >
        {LOCALE_OPTIONS.map((option) => (
          <option key={option.code} value={option.code} className="bg-night-900">
            {option.label}
          </option>
        ))}
      </select>
      <span aria-hidden="true" className="pointer-events-none absolute end-2 text-[9px] text-solar-300">
        ▾
      </span>
    </label>
  );
}
