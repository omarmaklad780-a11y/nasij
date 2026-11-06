import { useRef, useEffect, useState } from "react";
import {
  Satellite,
  Mountain,
  Route,
  Layers,
  ChevronDown,
  Crosshair,
  BarChart3,
  ShieldCheck,
  Gauge,
  Zap,
} from "lucide-react";
import { SectionHeader, Reveal, ShapefileWatermark } from "./Shared";
import { useLocale } from "../LocaleProvider";

/* ================================================================
   CARD DATA — each represents a GIS / spatial analysis layer
   ================================================================ */
interface StackCard {
  id: number;
  tag: string;
  tagEn: string;
  title: string;
  titleAccent: string;
  desc: string;
  weight?: string;
  stats: { label: string; value: string }[];
  icon: typeof Satellite;
  accentColor: string;    // tailwind-style hex
  bgImage: string;
  tools: string[];
}

const MAP_IMAGE_BASE = "https://github.com/maklad01141874656-sudo/images/blob/main/";

const CARDS: StackCard[] = [
  {
    id: 1,
    tag: "الخريطة ٠١",
    tagEn: "Land Use · ESA WorldCover",
    title: "استعمالات",
    titleAccent: "الأراضي",
    desc: "تصنيف ESA WorldCover لعام 2021 بدقة 10 م يوضح الاستعمالات القائمة، ويساعد على استبعاد الأراضي الزراعية والعمرانية والمناطق غير المناسبة.",
    weight: "10%",
    stats: [
      { label: "المصدر", value: "ESA WorldCover" },
      { label: "الدقة المكانية", value: "10 م" },
      { label: "سنة البيانات", value: "2021" },
      { label: "فئات التصنيف", value: "11 فئة" },
    ],
    icon: Satellite,
    accentColor: "#34d399",
    bgImage: MAP_IMAGE_BASE + encodeURIComponent("(Land Cover) الغطاء الأرضي في الصحراء الغربية.jpg") + "?raw=true",
    tools: ["WorldCover", "Reclassify", "Set Null"],
  },
  {
    id: 2,
    tag: "الخريطة ٠٢",
    tagEn: "Digital Elevation Model",
    title: "نموذج الارتفاع الرقمي",
    titleAccent: "(DEM)",
    desc: "يعرض نموذج SRTM الارتفاعات بدقة 30 م، وتُشتق منه طبقتا الانحدار والتوجّه لتقييم ملاءمة التضاريس.",
    weight: "20%",
    stats: [
      { label: "المصدر", value: "NASA SRTM" },
      { label: "الدقة المكانية", value: "30 م" },
      { label: "الطبقات المشتقة", value: "Slope · Aspect" },
      { label: "وزن التضاريس", value: "20%" },
    ],
    icon: Mountain,
    accentColor: "#fb923c",
    bgImage: MAP_IMAGE_BASE + encodeURIComponent("(DEM) نموذج الارتفاع الرقمي للصحراء الغربية.jpg") + "?raw=true",
    tools: ["DEM", "Slope", "Aspect", "Reclassify"],
  },
  {
    id: 3,
    tag: "المعيار ٠٣",
    tagEn: "Road Network · OSM",
    title: "شبكة الطرق",
    titleAccent: "سهولة الوصول",
    desc: "توضح شبكة الطرق الرئيسية والثانوية من OpenStreetMap، وتُستخدم المسافة الإقليدية لتقدير سهولة الوصول اللوجستي للمواقع.",
    weight: "15%",
    stats: [
      { label: "المصدر", value: "OpenStreetMap" },
      { label: "وزن المعيار", value: "15%" },
      { label: "طريقة التحليل", value: "Euclidean Distance" },
      { label: "نوع المعيار", value: "تفضيلي" },
    ],
    icon: Route,
    accentColor: "#4ade80",
    bgImage: MAP_IMAGE_BASE + encodeURIComponent("شبكة الطرق فى الصحراء الغربية.jpg") + "?raw=true",
    tools: ["Buffer", "Euclidean Distance", "Reclassify"],
  },
  {
    id: 4,
    tag: "المعيار ٠٤",
    tagEn: "Power Grid · OSM",
    title: "شبكة الكهرباء",
    titleAccent: "تكلفة الربط",
    desc: "توضح خطوط الكهرباء عالية الجهد من OpenStreetMap، وتُستخدم المسافات لتقدير تكلفة ربط المحطة بالشبكة القومية.",
    weight: "15%",
    stats: [
      { label: "المصدر", value: "OpenStreetMap" },
      { label: "وزن المعيار", value: "15%" },
      { label: "الطبقة", value: "خطوط عالية الجهد" },
      { label: "نوع المعيار", value: "تفضيلي" },
    ],
    icon: Zap,
    accentColor: "#facc15",
    bgImage: MAP_IMAGE_BASE + encodeURIComponent("شبكة الكهرباء في الصحراء الغربية.jpg") + "?raw=true",
    tools: ["Power Grid", "Buffer", "Euclidean Distance", "Reclassify"],
  },
  {
    id: 5,
    tag: "النتيجة ٠٥",
    tagEn: "Final Weighted Overlay",
    title: "الملاءمة النهائية",
    titleAccent: "المواقع المرشحة",
    desc: "تجمع خريطة Weighted_RC_A1 المعايير بعد إعادة تصنيفها ودمجها بالتراكب الموزون، لتعرض درجات الملاءمة من 1 إلى 5 والمواقع الـ18 المرشحة للمحطات.",
    stats: [
      { label: "الناتج", value: "Weighted_RC_A1" },
      { label: "طريقة الدمج", value: "Weighted Overlay" },
      { label: "مقياس الملاءمة", value: "1–5" },
      { label: "المواقع المرشحة", value: "18 موقعًا" },
    ],
    icon: Crosshair,
    accentColor: "#34d399",
    bgImage: MAP_IMAGE_BASE + encodeURIComponent("افضل المواقع لإنشاء محطات الطاقة الشمسية.jpg") + "?raw=true",
    tools: ["Weighted Overlay", "Reclassify", "Extract by Mask"],
  },
];

/* ================================================================
   PROGRESS SIDEBAR — vertical step dots
   ================================================================ */
function ProgressBar({ activeIdx }: { activeIdx: number }) {
  const { t } = useLocale();

  return (
    <div className="fixed left-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-0 xl:flex">
      {CARDS.map((c, i) => {
        const active = i === activeIdx;
        const past = i < activeIdx;
        return (
          <a href={`#stack-${c.id}`} key={c.id} className="group relative flex flex-col items-center">
            {/* connector line */}
            {i > 0 && (
              <span
                className="mb-0.5 h-8 w-[2px] rounded-full transition-colors duration-500"
                style={{ background: past || active ? c.accentColor : "rgba(245,238,221,0.08)" }}
              />
            )}
            {/* dot */}
            <span
              className="grid h-4 w-4 place-items-center rounded-full border-2 transition-all duration-500"
              style={{
                borderColor: active ? c.accentColor : past ? c.accentColor + "88" : "rgba(245,238,221,0.12)",
                background: active ? c.accentColor : "transparent",
                boxShadow: active ? `0 0 12px ${c.accentColor}66` : "none",
              }}
            >
              {active && <span className="h-1.5 w-1.5 rounded-full bg-night-950" />}
            </span>
            {/* label */}
            <span
              className="absolute right-7 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg px-3 py-1.5 text-[11px] font-bold opacity-0 transition-all duration-300 group-hover:opacity-100"
              style={{
                background: active ? c.accentColor + "22" : "rgba(16,23,40,0.85)",
                color: active ? c.accentColor : "#c9b891",
                border: `1px solid ${active ? c.accentColor + "44" : "rgba(245,238,221,0.08)"}`,
                backdropFilter: "blur(12px)",
              }}
            >
              {t(c.tagEn)}
            </span>
          </a>
        );
      })}
    </div>
  );
}

/* ================================================================
   INDIVIDUAL STICKY CARD
   ================================================================ */
function StickyCard({
  card,
  index,
  total,
  onVisible,
}: {
  card: StackCard;
  index: number;
  total: number;
  onVisible: () => void;
}) {
  const { t, localize } = useLocale();
  const localizedCard = localize(card);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) onVisible();
      },
      { threshold: 0.55 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [onVisible]);

  /* subtle scale & rounded-corner changes per depth */
  const stickyTop = 80 + index * 18;          // each card stacks 18 px lower
  const scaleOffset = 1 - index * 0.012;       // deeper cards slightly smaller
  const borderRadius = 28 + index * 2;

  return (
    <div
      className="sticky z-10"
      style={{ top: stickyTop, zIndex: 10 + index }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-[-0.65rem] top-3 rounded-[30px] border border-sand-100/15 bg-[#d9cba9]/[0.08] shadow-xl"
        style={{ transform: `rotate(${index % 2 === 0 ? 1 : -1}deg)` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 bottom-[-0.35rem] top-1.5 rounded-[29px] border border-white/10 bg-night-800/90"
        style={{ transform: `rotate(${index % 2 === 0 ? -0.5 : 0.5}deg)` }}
      />
      <div
        ref={ref}
        id={`stack-${card.id}`}
        className="group relative z-10 mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-white/[0.09] bg-night-900/95 transition-shadow duration-700"
        style={{
          borderRadius,
          transform: `scale(${scaleOffset}) rotate(${index % 2 === 0 ? 0.15 : -0.15}deg)`,
          boxShadow:
            "0 -2px 0 rgba(245,238,221,0.04), 0 40px 100px rgba(0,0,0,0.55)",
        }}
      >
        {/* paper texture and map accent */}
        <div className="bg-grid-lines pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-night-900 via-night-900 to-night-950" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full opacity-[0.08] blur-[120px]"
          style={{ background: card.accentColor }}
        />

        {/* ── content ── */}
        <div         className="relative grid gap-4 px-4 py-6 sm:gap-5 sm:px-6 sm:py-8 md:min-h-[460px] md:grid-cols-[1.15fr_1fr] md:gap-8 md:px-8 md:py-10 lg:min-h-[520px] lg:gap-10 lg:px-12 lg:py-12">
          {/* map overview */}
          <div className="order-2 flex flex-col justify-center md:order-1">
            {/* tag pills */}
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10.5px] font-bold sm:px-4 sm:text-[11.5px]"
                style={{
                  background: card.accentColor + "18",
                  color: card.accentColor,
                  border: `1px solid ${card.accentColor}33`,
                }}
              >
                <card.icon className="h-3.5 w-3.5" />
                {localizedCard.tag}
              </span>
              <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[10.5px] font-semibold text-sand-400 backdrop-blur-md sm:inline-flex">
                {localizedCard.tagEn}
              </span>
              {card.weight && (
                <span className="tabular rounded-full bg-solar-400/15 px-3 py-1.5 text-[11px] font-black text-solar-300 border border-solar-400/25">
                  {t("وزن")} {card.weight}
                </span>
              )}
            </div>

            {/* title */}
            {card.id === 1 && (
              <span className="mb-2 inline-flex w-fit items-center justify-center text-[2.35rem] leading-none" aria-hidden="true">
                <span className="globe-spin">🌍</span>
              </span>
            )}
            <h3 className="font-display text-[1.65rem] font-extrabold leading-[1.35] text-sand-100 sm:text-3xl lg:text-[2.2rem]">
              {localizedCard.title}
              <br />
              <span className="text-gradient-solar">{localizedCard.titleAccent}</span>
            </h3>

            <div className="mt-5 flex items-center gap-2 text-[11px] font-bold text-sand-400">
              <Layers className="h-3.5 w-3.5 text-solar-400" aria-hidden="true" />
              {t("نبذة عن الخريطة")}
            </div>
            <p className="mt-2 max-w-xl text-[13px] leading-6 text-sand-300 sm:text-sm sm:leading-8">
              {localizedCard.desc}
            </p>

            {/* tools */}
            <div className="mt-6 flex flex-wrap gap-2">
              {card.tools.map((tool) => (
                <span
                  key={tool}
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 font-mono text-[10.5px] font-semibold text-solar-200/80"
                >
                  {t(tool)}
                </span>
              ))}
            </div>
          </div>

          {/* map preview and facts */}
          <div className="order-1 flex flex-col justify-center gap-4 md:order-2">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#f4f0e8] p-2 shadow-[0_18px_45px_rgba(0,0,0,0.32)]">
              <img
                src={card.bgImage}
                alt={`${t("معاينة")} ${localizedCard.title}`}
                className="block aspect-[16/9] w-full rounded-xl object-contain"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              <ShapefileWatermark />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {localizedCard.stats.map((s, si) => (
                <div
                  key={s.label}
                  className="group/stat relative overflow-hidden rounded-2xl border border-white/[0.07] bg-night-950/50 p-3 backdrop-blur-xl transition-all duration-500 hover:border-white/[0.16] sm:p-4"
                >
                  {/* top accent pip */}
                  <div
                    className="absolute inset-x-0 top-0 h-[2px] opacity-60"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${card.accentColor}, transparent)`,
                    }}
                  />
                  <span className="block text-[10.5px] font-semibold text-sand-500">
                    {t(s.label)}
                  </span>
                  <span
                    className="mt-1 block font-display text-[16px] font-extrabold sm:text-lg"
                    style={{ color: si === 0 ? card.accentColor : "#f5eedd" }}
                  >
                    {t(s.value)}
                  </span>
                </div>
              ))}
            </div>

            {card.weight && (
              <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-night-950/50 p-4 backdrop-blur-xl">
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[11px] font-bold text-sand-400">
                    <Gauge className="h-3.5 w-3.5" style={{ color: card.accentColor }} />
                    {t("إسهام المعيار في الملاءمة")}
                  </span>
                  <span className="tabular text-[13px] font-black" style={{ color: card.accentColor }}>
                    {card.weight}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: card.weight,
                      background: `linear-gradient(90deg, ${card.accentColor}aa, ${card.accentColor})`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── card number watermark ── */}
        <span className="text-outline pointer-events-none absolute -bottom-4 left-6 select-none font-display text-[8rem] font-black leading-none sm:text-[10rem] lg:text-[12rem]">
          0{card.id}
        </span>

        {/* ── card counter chip ── */}
        <span className="tabular absolute bottom-5 left-6 rounded-full border border-white/10 bg-night-950/60 px-3.5 py-1.5 text-[10.5px] font-bold text-sand-400 backdrop-blur-md sm:left-auto sm:right-6">
          {card.id} / {total}
        </span>
      </div>
    </div>
  );
}

function MapPaperStack({ onActiveChange }: { onActiveChange: (index: number) => void }) {
  return (
    <div
      data-map-paper-stack="true"
      className="relative flex flex-col gap-8 pb-20 pt-6 sm:gap-10 sm:pb-28 sm:pt-8 md:gap-16 md:pb-40"
    >
      {CARDS.map((card, index) => (
        <StickyCard
          key={card.id}
          card={card}
          index={index}
          total={CARDS.length}
          onVisible={() => onActiveChange(index)}
        />
      ))}
    </div>
  );
}

/* ================================================================
   MAIN SECTION
   ================================================================ */
export default function StackedMaps() {
  const { t } = useLocale();
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="maps" className="relative">
      {/* separator */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent" />

      {/* header */}
      <div className="relative z-20 bg-night-950 pb-4 pt-16 sm:pt-20 md:pb-8 md:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
          <SectionHeader
            index="٠٤"
            eyebrow="طبقات التحليل المكاني"
            title="من الصورة الفضائية إلى"
            accent="خريطة القرار النهائية"
            desc={`${CARDS.length} خرائط أساسية مرتّبة كأوراق متراكبة — من نطاق الدراسة والمعايير إلى خريطة الملاءمة النهائية.`}
          />

          {/* scroll hint */}
          <Reveal delay={0.3}>
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-[12px] font-semibold text-sand-400 backdrop-blur-md">
                <ChevronDown className="h-4 w-4 animate-bounce text-solar-400" />
                {t("مرّر للأسفل لتقليب الخرائط المتراكبة")}
              </span>
            </div>
          </Reveal>
        </div>
      </div>

      {/* sidebar progress */}
      <ProgressBar activeIdx={activeIdx} />

      {/* paper map stack */}
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <MapPaperStack onActiveChange={setActiveIdx} />
      </div>

      {/* bottom summary strip */}
      <div className="relative z-20 border-t border-white/[0.07] bg-night-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 px-5 py-6 sm:justify-between lg:px-8">
          {[
            { icon: Layers,      label: "خرائط أساسية",   value: String(CARDS.length), color: "#3b82f6" },
            { icon: BarChart3,   label: "مقياس الملاءمة",   value: "1–5", color: "#fbbf24" },
            { icon: Crosshair,   label: "مواقع مرشّحة",     value: "6",  color: "#34d399" },
            { icon: ShieldCheck, label: "اتساق AHP",        value: "CR < 0.10", color: "#a78bfa" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <span
                className="grid h-10 w-10 place-items-center rounded-xl"
                style={{ background: s.color + "18", border: `1px solid ${s.color}33` }}
              >
                <s.icon className="h-4.5 w-4.5" style={{ color: s.color }} />
              </span>
              <div className="flex flex-col">
                <span className="tabular font-display text-[17px] font-extrabold text-sand-100">
                  {s.value}
                </span>
                <span className="text-[10.5px] font-semibold text-sand-500">{t(s.label)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
