import { useRef, useEffect, useState } from "react";
import {
  Satellite,
  Mountain,
  Route,
  Sun,
  Layers,
  ChevronDown,
  Crosshair,
  BarChart3,
  ShieldCheck,
  Gauge,
} from "lucide-react";
import { SectionHeader, Reveal } from "./Shared";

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
  bgImage: string;        // pexels stock photography
  tools: string[];
}

const CARDS: StackCard[] = [
  {
    id: 1,
    tag: "الطبقة ٠١",
    tagEn: "Satellite Imagery & Land Cover",
    title: "صور الأقمار الصناعية",
    titleAccent: "واستعمالات الأراضي",
    desc: "طبقة ESA WorldCover 2021 بدقة 10 م توفّر تصنيفاً أرضياً شاملاً — تحدّد المناطق العمرانية والأراضي الزراعية والكثبان الرملية والمحميات الطبيعية التي تُستبعد كلياً من نطاق التحليل. الصور الفضائية تمثّل الأساس البصري لكل قرار مكاني.",
    weight: "10%",
    stats: [
      { label: "الدقة المكانية", value: "10 م" },
      { label: "مصدر البيانات", value: "ESA Copernicus" },
      { label: "عدد الفئات", value: "11 فئة" },
      { label: "تاريخ التغطية", value: "2021" },
    ],
    icon: Satellite,
    accentColor: "#3b82f6",
    bgImage:
      "https://images.pexels.com/photos/30596220/pexels-photo-30596220.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400",
    tools: ["Clip", "Reclassify", "Set Null"],
  },
  {
    id: 2,
    tag: "الطبقة ٠٢",
    tagEn: "Elevation DEM & Slope Analysis",
    title: "النموذج الرقمي للارتفاعات",
    titleAccent: "وتحليل الانحدار",
    desc: "بيانات SRTM DEM بدقة 30 م من NASA تُشتق منها طبقتا الانحدار (Slope) والتوجّه (Aspect). المنحدرات فوق 8° تُستبعد نهائياً لضمان استقرار الإنشاءات، بينما المناطق المستوية تحصل على أعلى درجة ملاءمة في مقياس 1–5.",
    weight: "20%",
    stats: [
      { label: "الدقة المكانية", value: "30 م" },
      { label: "مصدر البيانات", value: "NASA SRTM" },
      { label: "عتبة الاستبعاد", value: "> 8°" },
      { label: "الأدوات", value: "Slope · Aspect" },
    ],
    icon: Mountain,
    accentColor: "#fb923c",
    bgImage:
      "https://github.com/maklad01141874656-sudo/images/blob/main/(Aspect)%20%D8%A7%D9%84%D8%A7%D8%AA%D8%AC%D8%A7%D9%87%20%D9%84%D9%84%D8%B5%D8%AD%D8%B1%D8%A7%D8%A1%20%D8%A7%D9%84%D8%BA%D8%B1%D8%A8%D9%8A%D8%A9.jpg?raw=true",
    tools: ["Slope", "Aspect", "Reclassify"],
  },
  {
    id: 3,
    tag: "الطبقة ٠٣",
    tagEn: "Road & Power Grid Infrastructure",
    title: "البنية التحتية",
    titleAccent: "الطرق وشبكة الكهرباء",
    desc: "شبكتا الطرق الرئيسية والثانوية من OpenStreetMap وخطوط نقل الكهرباء عالية الجهد — تُحلَّل عبر Buffer ثم Euclidean Distance لتحديد تكلفة الوصول اللوجستي وربط المحطة بالشبكة القومية. كلما اقتربت المنطقة ارتفعت درجة ملاءمتها.",
    weight: "30%",
    stats: [
      { label: "وزن الطرق", value: "15%" },
      { label: "وزن الكهرباء", value: "15%" },
      { label: "مصدر الطرق", value: "OSM" },
      { label: "الأدوات", value: "Buffer · EucDist" },
    ],
    icon: Route,
    accentColor: "#34d399",
    bgImage:
      "https://images.pexels.com/photos/28902540/pexels-photo-28902540.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400",
    tools: ["Buffer", "Euclidean Distance", "Reclassify"],
  },
  {
    id: 4,
    tag: "الطبقة ٠٤",
    tagEn: "Solar Suitability — Final Output",
    title: "الملاءمة الشمسية",
    titleAccent: "خريطة القرار النهائية",
    desc: "الإشعاع الشمسي (GHI) من Global Solar Atlas يحمل الوزن الأعلى 40% — ثم تُدمج جميع الطبقات المعاد تصنيفها عبر Weighted Overlay لإنتاج خريطة الملاءمة النهائية Weighted_RC_A1 التي تصنّف كل خلية من 1 إلى 5 وتحدّد 6 مواقع مرشّحة لمحطات الطاقة.",
    weight: "40%",
    stats: [
      { label: "وزن الإشعاع", value: "40%" },
      { label: "مصدر GHI", value: "Global Solar Atlas" },
      { label: "المواقع المرشّحة", value: "6 مواقع" },
      { label: "الناتج", value: "Weighted_RC_A1" },
    ],
    icon: Sun,
    accentColor: "#fbbf24",
    bgImage:
      "https://images.pexels.com/photos/9229392/pexels-photo-9229392.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400",
    tools: ["Reclassify", "Weighted Overlay", "Extract by Mask"],
  },
];

/* ================================================================
   PROGRESS SIDEBAR — vertical step dots
   ================================================================ */
function ProgressBar({ activeIdx }: { activeIdx: number }) {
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
              {c.tagEn}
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
        ref={ref}
        id={`stack-${card.id}`}
        className="group relative mx-auto max-w-6xl overflow-hidden transition-shadow duration-700"
        style={{
          borderRadius,
          transform: `scale(${scaleOffset})`,
          boxShadow:
            "0 -2px 0 rgba(245,238,221,0.04), 0 40px 100px rgba(0,0,0,0.55)",
          border: `1px solid rgba(245,238,221,0.07)`,
        }}
      >
        {/* ── background image ── */}
        <div className="absolute inset-0 flex items-center justify-center bg-night-950">
          <img
            src={card.bgImage}
            alt=""
            aria-hidden
            className="h-full w-full object-contain opacity-60 transition-transform duration-[1.8s] ease-out group-hover:scale-[1.04]"
            loading="lazy"
          />
          {/* dark film */}
          <div className="absolute inset-0 bg-night-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-l from-night-950/80 via-transparent to-transparent" />
          {/* grain */}
          <div className="bg-grain absolute inset-0 opacity-40" />
          {/* accent glow */}
          <div
            className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full opacity-[0.08] blur-[120px]"
            style={{ background: card.accentColor }}
          />
        </div>

        {/* ── content ── */}
        <div className="relative grid min-h-[460px] gap-6 px-6 py-10 sm:min-h-[500px] sm:px-10 md:grid-cols-[1.15fr_1fr] md:py-14 lg:min-h-[540px] lg:gap-12 lg:px-14">
          {/* LEFT: text */}
          <div className="flex flex-col justify-center">
            {/* tag pills */}
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11.5px] font-bold"
                style={{
                  background: card.accentColor + "18",
                  color: card.accentColor,
                  border: `1px solid ${card.accentColor}33`,
                }}
              >
                <card.icon className="h-3.5 w-3.5" />
                {card.tag}
              </span>
              <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[10.5px] font-semibold text-sand-400 backdrop-blur-md sm:inline-flex">
                {card.tagEn}
              </span>
              {card.weight && (
                <span className="tabular rounded-full bg-solar-400/15 px-3 py-1.5 text-[11px] font-black text-solar-300 border border-solar-400/25">
                  وزن {card.weight}
                </span>
              )}
            </div>

            {/* title */}
            <h3 className="font-display text-[1.65rem] font-extrabold leading-[1.35] text-sand-100 sm:text-3xl lg:text-[2.2rem]">
              {card.title}
              <br />
              <span className="text-gradient-solar">{card.titleAccent}</span>
            </h3>

            {/* desc */}
            <p className="mt-5 max-w-xl text-[13.5px] leading-8 text-sand-300 sm:text-sm sm:leading-8">
              {card.desc}
            </p>

            {/* tools */}
            <div className="mt-6 flex flex-wrap gap-2">
              {card.tools.map((t) => (
                <span
                  key={t}
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 font-mono text-[10.5px] font-semibold text-solar-200/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT: stats grid */}
          <div className="flex flex-col justify-center gap-4">
            <div className="grid grid-cols-2 gap-3">
              {card.stats.map((s, si) => (
                <div
                  key={s.label}
                  className="group/stat relative overflow-hidden rounded-2xl border border-white/[0.07] bg-night-950/50 p-4 backdrop-blur-xl transition-all duration-500 hover:border-white/[0.16]"
                >
                  {/* top accent pip */}
                  <div
                    className="absolute inset-x-0 top-0 h-[2px] opacity-60"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${card.accentColor}, transparent)`,
                    }}
                  />
                  <span className="block text-[10.5px] font-semibold text-sand-500">
                    {s.label}
                  </span>
                  <span
                    className="mt-1 block font-display text-[16px] font-extrabold sm:text-lg"
                    style={{ color: si === 0 ? card.accentColor : "#f5eedd" }}
                  >
                    {s.value}
                  </span>
                </div>
              ))}
            </div>

            {/* mini suitability bar */}
            <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-night-950/50 p-4 backdrop-blur-xl">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-2 text-[11px] font-bold text-sand-400">
                  <Gauge className="h-3.5 w-3.5" style={{ color: card.accentColor }} />
                  إسهام هذه الطبقة في الملاءمة
                </span>
                <span
                  className="tabular text-[13px] font-black"
                  style={{ color: card.accentColor }}
                >
                  {card.weight || "—"}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: card.weight || "0%",
                    background: `linear-gradient(90deg, ${card.accentColor}aa, ${card.accentColor})`,
                  }}
                />
              </div>
            </div>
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

/* ================================================================
   MAIN SECTION
   ================================================================ */
export default function StackedMaps() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="maps" className="relative">
      {/* separator */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent" />

      {/* header */}
      <div className="relative z-20 bg-night-950 pb-4 pt-24 md:pb-8 md:pt-36">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader
            index="٠٤"
            eyebrow="طبقات التحليل المكاني"
            title="من الصورة الفضائية إلى"
            accent="خريطة القرار النهائية"
            desc="أربع طبقات جغرافية تتراكب أمامك أثناء التمرير — كل بطاقة تمثّل مرحلة من مراحل التحليل المكاني تبدأ بصور الأقمار الصناعية وتنتهي بخريطة الملاءمة الشمسية."
          />

          {/* scroll hint */}
          <Reveal delay={0.3}>
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-[12px] font-semibold text-sand-400 backdrop-blur-md">
                <ChevronDown className="h-4 w-4 animate-bounce text-solar-400" />
                مرّر للأسفل لاستكشاف الطبقات
              </span>
            </div>
          </Reveal>
        </div>
      </div>

      {/* sidebar progress */}
      <ProgressBar activeIdx={activeIdx} />

      {/* stacked cards container */}
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col gap-10 pb-28 pt-8 md:gap-14 md:pb-36">
          {CARDS.map((card, i) => (
            <StickyCard
              key={card.id}
              card={card}
              index={i}
              total={CARDS.length}
              onVisible={() => setActiveIdx(i)}
            />
          ))}
        </div>
      </div>

      {/* bottom summary strip */}
      <div className="relative z-20 border-t border-white/[0.07] bg-night-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 px-5 py-6 sm:justify-between lg:px-8">
          {[
            { icon: Layers,      label: "طبقات مكانية",     value: "7",  color: "#3b82f6" },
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
                <span className="text-[10.5px] font-semibold text-sand-500">{s.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
