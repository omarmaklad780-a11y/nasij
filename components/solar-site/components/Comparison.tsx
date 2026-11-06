import { useCallback, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { Reveal, SectionHeader, ShapefileWatermark } from "./Shared";
import { useLocale } from "../LocaleProvider";

const MAP_IMAGE_BASE = "https://github.com/maklad01141874656-sudo/images/blob/main/";
const IRRADIANCE_MAP =
  MAP_IMAGE_BASE + encodeURIComponent("(GHI) لإشعاع الشمسي الأفقي الكلي للصحراء الغربية.jpg") + "?raw=true";
const FINAL_SUITABILITY_MAP =
  MAP_IMAGE_BASE + encodeURIComponent("افضل المواقع لإنشاء محطات الطاقة الشمسية.jpg") + "?raw=true";

const DATA_SOURCES = [
  { label: "Global Solar Atlas", detail: "الإشعاع الشمسي GHI", color: "#fbbf24" },
  { label: "SRTM", detail: "الارتفاعات · 30م", color: "#fb923c" },
  { label: "ESA WorldCover", detail: "الغطاء الأرضي · 10م", color: "#34d399" },
  { label: "OpenStreetMap", detail: "الطرق وشبكة الكهرباء", color: "#60a5fa" },
  { label: "Weighted_RC_A1", detail: "خريطة الملاءمة النهائية", color: "#a3e635" },
];

export default function Comparison() {
  const { t, localize } = useLocale();
  const sources = localize(DATA_SOURCES);
  const [pos, setPos] = useState(56);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(92, Math.max(8, p)));
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    update(event.clientX);
  };
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragging.current) update(event.clientX);
  };
  const stop = () => {
    dragging.current = false;
  };

  return (
    <section id="compare" className="relative overflow-hidden py-24 md:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          index="٠٦"
          eyebrow="المقارنة التفاعلية"
          title="من الإشعاع إلى القرار:"
          accent="مقارنة خرائط فعلية"
          desc="اسحب المقبض لمقارنة خريطة الإشعاع الشمسي السنوي (GHI) من Global Solar Atlas بخريطة الملاءمة النهائية Weighted_RC_A1. تعتمد النتيجة على بيانات SRTM وESA WorldCover وشبكات OpenStreetMap، بعد دمج الأوزان وتطبيق معايير الاستبعاد."
        />

        <Reveal>
          <div
            ref={trackRef}
            role="group"
            aria-label={t("مقارنة خريطة الإشعاع الشمسي بخريطة الملاءمة النهائية للصحراء الغربية")}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={stop}
            onPointerCancel={stop}
            className="relative aspect-[3/2] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#f3f0e6] shadow-[0_40px_100px_rgba(0,0,0,0.55)]"
          >
            <img
              src={IRRADIANCE_MAP}
              alt={t("خريطة الإشعاع الشمسي السنوي GHI للصحراء الغربية من Global Solar Atlas")}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain p-2 md:p-3"
              draggable={false}
              loading="lazy"
              decoding="async"
            />

            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <img
                src={FINAL_SUITABILITY_MAP}
                alt={t("الخريطة النهائية لمواقع الملاءمة الشمسية في الصحراء الغربية، Weighted_RC_A1")}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain p-2 md:p-3"
                draggable={false}
                loading="lazy"
                decoding="async"
              />
            </div>

            <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-white/20 bg-night-950/85 px-3.5 py-2 text-[11px] font-bold text-sand-100 shadow-lg backdrop-blur-md md:right-5 md:top-5 md:px-4 md:text-[12px]">
              {t("مدخل — الإشعاع الشمسي · GHI")}
            </span>
            <span
              className="pointer-events-none absolute left-4 top-4 rounded-full border border-solar-300/50 bg-solar-400/95 px-3.5 py-2 text-[11px] font-black text-night-950 shadow-lg backdrop-blur-md md:left-5 md:top-5 md:px-4 md:text-[12px]"
              style={{ opacity: pos > 18 ? 1 : 0 }}
            >
              {t("الناتج — الملاءمة النهائية")}
            </span>

            <ShapefileWatermark />

            <div
              className="absolute inset-y-0 z-20"
              style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
            >
              <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-gradient-to-b from-solar-200 via-solar-400 to-solar-600 shadow-[0_0_24px_rgba(251,191,36,0.65)]" />
              <button
                type="button"
                role="slider"
                aria-label={t("نسبة ظهور خريطة الملاءمة النهائية")}
                aria-valuemin={8}
                aria-valuemax={92}
                aria-valuenow={Math.round(pos)}
                aria-valuetext={t("خريطة الملاءمة ظاهرة بنسبة {percent} بالمئة").replace("{percent}", String(Math.round(pos)))}
                aria-orientation="horizontal"
                onKeyDown={(event) => {
                  if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    setPos((current) => Math.max(8, current - 3));
                  }
                  if (event.key === "ArrowRight") {
                    event.preventDefault();
                    setPos((current) => Math.min(92, current + 3));
                  }
                }}
                className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-solar-300 bg-night-950/90 text-solar-300 shadow-[0_0_36px_rgba(251,191,36,0.5)] backdrop-blur-md transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-solar-300"
              >
                <ChevronsLeftRight className="h-6 w-6" />
              </button>
              <span className="tabular absolute left-1/2 top-8 -translate-x-1/2 rounded-full bg-night-950/85 px-3 py-1 text-[10.5px] font-bold text-solar-300 backdrop-blur-md">
                {Math.round(pos)}%
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3.5 rounded-3xl border border-white/[0.07] bg-night-900/70 px-7 py-5">
            {sources.map((source) => (
              <span
                key={source.label}
                className="flex items-center gap-2.5 text-[12px] font-bold text-sand-300"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: source.color, boxShadow: `0 0 8px ${source.color}70` }}
                />
                <span>
                  <span className="block">{source.label}</span>
                  <span className="block text-[10px] font-medium text-sand-500">
                    {source.detail}
                  </span>
                </span>
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
