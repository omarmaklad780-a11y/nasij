import { Sun, ArrowUp, MapPin } from "lucide-react";
import { Reveal } from "./Shared";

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
                  <p className="font-display text-lg font-extrabold text-sand-100">شمس الصحراء</p>
                  <p className="mt-1.5 text-[9.5px] font-medium tracking-[0.22em] text-sand-500">
                    WESTERN DESERT GIS
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-md text-[13px] leading-8 text-sand-400">
                مشروع أكاديمي في التحليل المكاني باستخدام نظم المعلومات الجغرافية، يحدّد أفضل
                مواقع محطات الطاقة الشمسية في الصحراء الغربية المصرية عبر نموذج تراكب موزون
                مبني على سبع طبقات جغرافية ومعايير استبعاد بيئية وهندسية.
              </p>
              <p className="mt-4 flex items-center gap-2 text-[12px] font-semibold text-sand-500">
                <MapPin className="h-3.5 w-3.5 text-solar-400" />
                نطاق الدراسة: محافظة الوادي الجديد والواحات — مصر
              </p>
            </div>

            {/* tools */}
            <div>
              <h4 className="mb-5 font-display text-[15px] font-extrabold text-sand-100">
                الأدوات الجيومكانية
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
                أقسام الموقع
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
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/[0.06] pt-7 sm:flex-row">
          <p className="text-[12px] text-sand-500">
            مشروع أكاديمي — الجغرافيا ونظم المعلومات الجغرافية · صور الأساس: Esri World Imagery
          </p>
          <div className="flex items-center gap-4">
            <span className="tabular text-[12px] text-sand-500">2025 — 2026</span>
            <a
              href="#top"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-sand-300 transition-all hover:border-solar-400/40 hover:text-solar-300"
              aria-label="العودة للأعلى"
            >
              <ArrowUp className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
