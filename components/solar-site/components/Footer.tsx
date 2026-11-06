import { Sun, ArrowUp, MapPin } from "lucide-react";
import { Reveal } from "./Shared";
import { useLocale } from "../LocaleProvider";

const TOOLS = [
  "ArcGIS Pro",
  "ModelBuilder",
  "Weighted Overlay",
  "Euclidean Distance",
  "Reclassify",
  "Buffer",
  "Extract by Mask",
  "AHP",
];

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-night-900/60">
      <div className="absolute -top-40 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-solar-500/[0.07] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <Reveal>
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
            {/* about */}
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-solar-400/30 bg-solar-400/10">
                  <Sun className="h-5.5 w-5.5 text-solar-400" />
                </span>
                <div className="leading-none">
                  <p className="font-display text-lg font-extrabold text-sand-100">{t("شمس الصحراء")}</p>
                  <p className="mt-1.5 text-[9.5px] font-medium tracking-[0.22em] text-sand-500">
                    WESTERN DESERT GIS
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-md text-[13px] leading-8 text-sand-400">
                {t("مشروع أكاديمي في التحليل المكاني باستخدام نظم المعلومات الجغرافية، يحدّد أفضل مواقع محطات الطاقة الشمسية في الصحراء الغربية المصرية عبر نموذج تراكب موزون مبني على سبع طبقات جغرافية ومعايير استبعاد بيئية وهندسية.")}
              </p>
              <p className="mt-4 flex items-center gap-2 text-[12px] font-semibold text-sand-500">
                <MapPin className="h-3.5 w-3.5 text-solar-400" />
                {t("نطاق الدراسة: الصحراء الغربية  — مصر")}
              </p>
            </div>

            {/* tools */}
            <div>
              <h4 className="mb-5 font-display text-[15px] font-extrabold text-sand-100">
                {t("الأدوات الجيومكانية")}
              </h4>
              <div className="flex flex-wrap gap-2">
                {TOOLS.map((t) => (
                  <span
                    key={t}
                    dir="ltr"
                    className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] font-semibold text-sand-300 transition-colors hover:border-solar-400/40 hover:text-solar-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* links */}
            <div>
              <h4 className="mb-5 font-display text-[15px] font-extrabold text-sand-100">
                {t("أقسام الموقع")}
              </h4>
              <ul className="space-y-3">
                {[
                  ["#concept",     "الفكرة العامة"],
                  ["#datasources", "مصادر البيانات"],
                  ["#criteria",    "معايير التحليل"],
                  ["#maps-gallery", "خرائط المشروع"],
                  ["#map",         "الخريطة التفاعلية"],
                  ["#compare",     "قبل وبعد"],
                  ["#model",       "نموذج ModelBuilder"],
                  ["#team",        "فريق العمل"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="group inline-flex items-center gap-2 text-[13px] font-semibold text-sand-400 transition-colors hover:text-solar-300"
                    >
                      <span className="h-px w-4 bg-sand-500/40 transition-all group-hover:w-6 group-hover:bg-solar-400" />
                      {t(label)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.14} className="mt-12">
          <div className="grid gap-6 rounded-3xl border border-solar-400/15 bg-night-950/55 p-6 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr] lg:items-center lg:p-8">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex shrink-0 items-center gap-1.5">
                <img
                  src="/images/faculty-arts-logo.svg"
                  alt={t("شعار كلية الآداب")}
                  className="h-11 w-11 rounded-xl border border-white/10 bg-white p-1.5 object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src="/images/geomatics-department-logo.jpg"
                  alt={t("شعار قسم الجيوماتكس")}
                  className="h-11 w-11 rounded-xl border border-white/10 bg-white p-1 object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src="/images/menoufia-university-logo.jpg"
                  alt={t("شعار جامعة المنوفية")}
                  className="h-11 w-11 rounded-xl border border-white/10 bg-white p-1 object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-wide text-solar-300">{t("قسم الجيوماتكس")}</p>
                <p className="mt-1 font-display text-[15px] font-extrabold text-sand-100">{t("كلية الآداب")}</p>
                <p className="mt-1 text-[12px] font-semibold text-sand-400">{t("جامعة المنوفية")}</p>
              </div>
            </div>

            <div className="border-t border-white/10 pt-5 sm:border-t-0 sm:pt-0 lg:border-s lg:ps-6">
              <p className="mb-2 text-[10px] font-bold tracking-wide text-solar-300">{t("فريق العمل")}</p>
              <p className="text-[13px] font-bold text-sand-100">{t("طلاب قسم الجيوماتكس")}</p>
              <p className="mt-1 text-[12px] leading-6 text-sand-400">{t("كلية الآداب · جامعة المنوفية")}</p>
            </div>

            <div className="border-t border-white/10 pt-5 sm:col-span-2 sm:border-t-0 sm:pt-0 lg:col-span-1 lg:border-s lg:ps-6">
              <p className="mb-2 text-[10px] font-bold tracking-wide text-solar-300">{t("تحت إشراف")}</p>
              <p className="text-[13px] font-bold text-sand-100">{t("المعيدة ياسمين فكري")}</p>
              <p className="mt-1 text-[14px] font-bold leading-6 text-[#fffdf9]">{t("الأستاذ الدكتور إسماعيل يوسف إسماعيل")}</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/[0.06] pt-7 sm:flex-row">
          <p className="text-[12px] text-sand-500">
            {t("مشروع أكاديمي — الجغرافيا ونظم المعلومات الجغرافية · صور الأساس: Esri World Imagery")}
          </p>
          <div className="flex items-center gap-4">
            <span className="tabular text-[12px] text-sand-500">2025 — 2026</span>
            <a
              href="#top"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-sand-300 transition-all hover:border-solar-400/40 hover:text-solar-300"
              aria-label={t("العودة للأعلى")}
            >
              <ArrowUp className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
