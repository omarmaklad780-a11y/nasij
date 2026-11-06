import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sigma, Scale, ZoomIn, X } from "lucide-react";
import { WEIGHTS } from "../lib/data";
import { Reveal, SectionHeader, ShapefileWatermark } from "./Shared";
import { useLocale } from "../LocaleProvider";

/** donut chart for weights */
function WeightsDonut() {
  const { t, localize } = useLocale();
  const weights = localize(WEIGHTS);
  let acc = 0;
  return (
    <div className="relative mx-auto h-52 w-52">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r="46" fill="none" stroke="rgba(245,238,221,0.06)" strokeWidth="13" />
        {weights.map((w) => {
          const dashArray = `${w.value} ${100 - w.value}`;
          const dashOffset = 100 - acc + 25;
          acc += w.value;
          return (
            <circle
              key={w.label}
              cx="60"
              cy="60"
              r="46"
              fill="none"
              stroke={w.color}
              strokeWidth="13"
              strokeLinecap="butt"
              pathLength={100}
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              className="transition-all duration-700 hover:stroke-[15]"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <Sigma className="mx-auto mb-1 h-4 w-4 text-solar-400" />
          <div className="tabular font-display text-3xl font-black text-sand-100">100%</div>
          <div className="text-[10px] font-semibold text-sand-500">{t("مجموع الأوزان")}</div>
        </div>
      </div>
    </div>
  );
}

export default function ModelBuilder() {
  const { t, localize } = useLocale();
  const weights = localize(WEIGHTS);
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="model" className="relative overflow-hidden py-24 md:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent" />
      <div className="bg-grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_30%,black,transparent)]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          index="٠٥"
          eyebrow="نموذج التحليل — ModelBuilder"
          title="مخطط العمليات"
          accent="كما صُمّم في ArcGIS Pro"
          desc="صورة النموذج الفعلي من ArcGIS Pro ModelBuilder — يُظهر مسار البيانات من طبقات المدخلات (SRTM · GHI · OSM) عبر أدوات المعالجة (Reclassify · Buffer · Euclidean Distance) وصولاً لخريطة الملاءمة النهائية Weighted_RC_A1."
        />

        {/* ModelBuilder image block — responsive */}
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-white/[0.09] bg-night-900/60 shadow-[0_40px_100px_rgba(0,0,0,0.6)]">

            {/* ── window title bar ── */}
            <div className="flex items-center justify-between border-b border-white/[0.07] bg-night-800/90 px-5 py-3">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-500/80" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                  <span className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <span className="font-mono text-[11px] font-semibold text-sand-400" dir="ltr">
                  ArcGIS Pro — ModelBuilder
                </span>
              </div>
              <button
                onClick={() => setExpanded(true)}
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-bold text-sand-300 transition-all hover:border-solar-400/40 hover:text-solar-300"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                {t("عرض بالحجم الكامل")}
              </button>
            </div>

            {/* ── image — fully responsive ── */}
            <div
              className="relative w-full cursor-zoom-in bg-[#f0f2f5]"
              onClick={() => setExpanded(true)}
            >
              <img
                src="/images/model.jpeg"
                alt={t("مخطط ModelBuilder الفعلي من ArcGIS Pro")}
                className="block h-auto w-full object-contain transition-transform duration-500 hover:scale-[1.015]"
                loading="lazy"
                draggable={false}
              />
              <ShapefileWatermark />
            </div>

            {/* ── caption ── */}
            <div className="border-t border-white/[0.07] bg-night-800/60 px-6 py-5 text-center">
              <h3 className="font-display text-[18px] font-extrabold text-sand-100 sm:text-xl">
                {t("مخطط العمليات — ")}
                <span className="text-gradient-solar">ModelBuilder</span>
              </h3>
              <p className="mx-auto mt-2 max-w-2xl text-[13px] leading-7 text-sand-400 sm:text-sm">
                {t("يُمثّل هذا المخطط سير العمل الكامل للنموذج داخل ArcGIS Pro؛ تبدأ البيانات من طبقات المدخلات")}{" "}
                <span className="font-semibold text-sand-300">(SRTM · GHI · OSM Roads)</span>{" "}
                {t("تمرّ عبر أدوات المعالجة")}{" "}
                <span className="font-semibold text-sand-300">
                  (Clip · Reclassify · Buffer · Euclidean Distance)
                </span>{" "}
                {t("وتنتهي بأداة التراكب الموزون")}{" "}
                <span className="font-semibold text-solar-300">Weighted Overlay</span>{" "}
                {t("لإنتاج خريطة الملاءمة النهائية")}{" "}
                <span className="font-semibold text-solar-300">Weighted_RC_A1</span>.
              </p>

              {/* colour legend */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {[
                  { color: "#3b82f6", label: t("طبقات المدخلات") },
                  { color: "#f59e0b", label: t("أدوات المعالجة") },
                  { color: "#22c55e", label: t("طبقات المخرجات") },
                  { color: "#38bdf8", label: t("متغيّرات وسيطة") },
                ].map((l) => (
                  <span key={l.label} className="flex items-center gap-2 text-[11.5px] font-semibold text-sand-400">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: l.color, boxShadow: `0 0 6px ${l.color}` }}
                    />
                    {l.label}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </Reveal>

        {/* Lightbox for full-screen view */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] flex items-center justify-center bg-night-950/95 p-4 backdrop-blur-2xl"
              onClick={() => setExpanded(false)}
            >
              <motion.div
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.88, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[92vh] w-full max-w-[95vw] overflow-auto rounded-3xl border border-white/[0.1] bg-white shadow-[0_60px_120px_rgba(0,0,0,0.7)]"
              >
                <img
                  src="/images/model.jpeg"
                  alt={t("مخطط ModelBuilder بالحجم الكامل")}
                  className="w-full"
                  draggable={false}
                />
                <ShapefileWatermark />
                <button
                  onClick={() => setExpanded(false)}
                  aria-label={t("إغلاق")}
                  className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-night-950/80 text-sand-200 backdrop-blur-md transition-all hover:bg-night-950 hover:text-solar-300"
                >
                  <X className="h-5 w-5" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* weights panel below */}
        <Reveal delay={0.2}>
          <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1fr]">
            {/* donut */}
            <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-night-900/80">
              <div className="border-b border-white/[0.07] bg-gradient-to-l from-solar-400/[0.1] to-transparent p-6">
                <h3 className="font-display text-lg font-extrabold text-sand-100">
                  {t("أوزان التراكب الموزون")}{" "}
                  <span className="text-solar-400">Weighted Overlay</span>
                </h3>
                <p className="mt-1 text-[12px] text-sand-500">
                  {t("تُطبَّق على الطبقات بعد إعادة تصنيفها جميعاً إلى مقياس 1–5")}
                </p>
              </div>
              <div className="p-6">
                <WeightsDonut />
                <div className="mt-6 space-y-3.5">
                  {weights.map((w) => (
                    <div key={w.label}>
                      <div className="mb-1.5 flex items-center justify-between text-[12px] font-bold">
                        <span className="flex items-center gap-2 text-sand-200">
                          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: w.color }} />
                          {w.label}
                        </span>
                        <span className="tabular text-sand-100">{w.value}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{ width: `${w.value}%`, background: w.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* AHP consistency + reclassify table */}
            <div className="flex flex-col gap-5">
              {/* AHP */}
              <div className="rounded-3xl border border-suit-400/20 bg-suit-400/[0.05] p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl border border-suit-400/25 bg-suit-400/10 text-suit-400">
                    <Scale className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h4 className="font-display text-[15px] font-bold text-sand-100">{t("اتساق الأوزان — AHP")}</h4>
                    <p className="text-[11px] text-sand-500">Analytic Hierarchy Process</p>
                  </div>
                </div>
                <p className="text-[13px] leading-7 text-sand-300">
                  {t("مُعامل الاتساق Consistency Ratio: ")}
                  <b className="tabular text-suit-300">CR = 0.06</b>{" "}
                  {t("وهو أقل من العتبة المقبولة")}{" "}
                  <b className="text-suit-300">0.10</b>{" "}
                  {t("— ما يؤكد اتساق الأوزان وصحّتها للاستخدام في النموذج.")}
                </p>
              </div>

              {/* reclassify scale */}
              <div className="flex-1 overflow-hidden rounded-3xl border border-white/[0.07] bg-night-900/70 p-6">
                <h4 className="mb-4 font-display text-[15px] font-bold text-sand-100">
                  {t("مقياس إعادة التصنيف ")}<span className="text-solar-400">Reclassify 1 → 5</span>
                </h4>
                <div className="grid grid-cols-5 gap-2">
                  {[
                    { v: 1, label: "غير ملائم", color: "#ef4444" },
                    { v: 2, label: "ضعيف", color: "#fb923c" },
                    { v: 3, label: "متوسط", color: "#fbbf24" },
                    { v: 4, label: "جيد", color: "#a3e635" },
                    { v: 5, label: "ممتاز", color: "#34d399" },
                  ].map((s) => (
                    <div
                      key={s.v}
                      className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3 text-center"
                    >
                      <div className="absolute inset-x-0 top-0 h-1" style={{ background: s.color }} />
                      <span className="tabular font-display text-xl font-black" style={{ color: s.color }}>
                        {s.v}
                      </span>
                        <p className="mt-1 text-[10px] font-semibold leading-4 text-sand-300">{t(s.label)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
