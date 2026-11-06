import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { Reveal, SectionHeader, ShapefileWatermark } from "./Shared";
import { useLocale } from "../LocaleProvider";

/* ─────────────────────────────────────────────────────────────────
   MAPS DATA  — 13 static project maps
───────────────────────────────────────────────────────────────── */
interface MapCard {
  id: number;
  title: string;
  titleEn: string;
  desc: string;
  tag: string;
  category: "input" | "criteria" | "exclusion" | "output";
  color: string;
  src: string;
}

const BASE = "https://github.com/maklad01141874656-sudo/images/blob/main/";

const ALL_MAPS: MapCard[] = [
  {
    id: 1,
    title: "منطقة الدراسة",
    titleEn: "Study Area",
    desc: "نطاق الدراسة — الصحراء الغربية بجمهورية مصر العربية، وهي المنطقة الجغرافية الكاملة التي يشملها التحليل المكاني.",
    tag: "نطاق الدراسة",
    category: "input",
    color: "#60a5fa",
    src: BASE + encodeURIComponent("(منطقة الدراسة (الصحراء الغربية بجمهورية مصر العربية.jpg") + "?raw=true",
  },
  {
    id: 2,
    title: "نموذج الارتفاع الرقمي (DEM)",
    titleEn: "Digital Elevation Model",
    desc: "النموذج الرقمي للارتفاعات المشتق من SRTM بدقة 30م — يُستخدم لاشتقاق طبقتَي الانحدار (Slope) والتوجّه (Aspect).",
    tag: "بيانات مدخلة · SRTM",
    category: "input",
    color: "#a78bfa",
    src: BASE + encodeURIComponent("(DEM) نموذج الارتفاع الرقمي للصحراء الغربية.jpg") + "?raw=true",
  },
  {
    id: 3,
    title: "استعمالات الأراضي",
    titleEn: "Land Cover — ESA WorldCover",
    desc: "تصنيف الغطاء الأرضي من ESA WorldCover 2021 بدقة 10م — يحدّد المناطق العمرانية والزراعية والمحميات المُستبعدة.",
    tag: "بيانات مدخلة · ESA",
    category: "input",
    color: "#34d399",
    src: BASE + encodeURIComponent("(Land Cover) الغطاء الأرضي في الصحراء الغربية.jpg") + "?raw=true",
  },
  {
    id: 4,
    title: "الإشعاع الشمسي الأفقي الكلي (GHI)",
    titleEn: "Global Horizontal Irradiance",
    desc: "خريطة الإشعاع الشمسي السنوي (GHI) من Global Solar Atlas بدقة 1كم — الوزن الأعلى 40% في التراكب الموزون.",
    tag: "معيار تفضيلي · 40%",
    category: "criteria",
    color: "#fbbf24",
    src: BASE + encodeURIComponent("(GHI) لإشعاع الشمسي الأفقي الكلي للصحراء الغربية.jpg") + "?raw=true",
  },
  {
    id: 5,
    title: "التوجّه (Aspect)",
    titleEn: "Aspect Map",
    desc: "اتجاه ميل السطح المشتق من DEM — يُستخدم لاستبعاد المنحدرات الشمالية وتفضيل الأسطح المستوية والجنوبية.",
    tag: "معيار تفضيلي",
    category: "criteria",
    color: "#c084fc",
    src: "https://github.com/maklad01141874656-sudo/images/blob/main/(Aspect)%20%D8%A7%D9%84%D8%A7%D8%AA%D8%AC%D8%A7%D9%87%20%D9%84%D9%84%D8%B5%D8%AD%D8%B1%D8%A7%D8%A1%20%D8%A7%D9%84%D8%BA%D8%B1%D8%A8%D9%8A%D8%A9.jpg?raw=true",
  },
  {
    id: 6,
    title: "الانحدار (Slope)",
    titleEn: "Slope Map",
    desc: "درجات الانحدار المشتقّة من SRTM DEM — المناطق بانحدار أكثر من 8° مستبعدة نهائياً، وزن 20% في التحليل.",
    tag: "معيار تفضيلي · 20%",
    category: "criteria",
    color: "#fb923c",
    src: BASE + encodeURIComponent("(Slope) الانحدار للصحراء الغربية.jpg") + "?raw=true",
  },
  {
    id: 7,
    title: "خطوط الكنتور",
    titleEn: "Contour Lines",
    desc: "خطوط الكنتور المشتقة من DEM توضّح التضاريس والارتفاعات وتدعم اتخاذ القرار في استبعاد المناطق وعرة الطبوغرافيا.",
    tag: "بيانات مساعدة",
    category: "input",
    color: "#94a3b8",
    src: BASE + encodeURIComponent("خطوط الكنتور في الصحراء الغربية.jpg") + "?raw=true",
  },
  {
    id: 8,
    title: "الكثبان الرملية",
    titleEn: "Sand Dunes",
    desc: "توزيع الكثبان الرملية المتحركة في الصحراء الغربية — مناطق استبعاد كاملة لتفادي دفن الألواح الشمسية وتدمير الإنشاءات.",
    tag: "معيار استبعاد",
    category: "exclusion",
    color: "#f59e0b",
    src: BASE + encodeURIComponent("الكثبان الرملية في الصحراء الغربية.jpg") + "?raw=true",
  },
  {
    id: 9,
    title: "المحميات الطبيعية (WDPA)",
    titleEn: "Protected Areas — WDPA",
    desc: "حدود المحميات الطبيعية المحمية قانونياً (WDPA) في الصحراء الغربية — تُستبعد كلياً من نطاق التحليل.",
    tag: "معيار استبعاد",
    category: "exclusion",
    color: "#f87171",
    src: BASE + encodeURIComponent("(WADPA) محميات طبيعية في الصحراء الغربية.jpg") + "?raw=true",
  },
  {
    id: 10,
    title: "شبكة الطرق",
    titleEn: "Road Network — OSM",
    desc: "شبكة الطرق الرئيسية والثانوية من OpenStreetMap — أساس حساب المسافة الإقليدية لتقييم سهولة الوصول اللوجستي. وزن 15%.",
    tag: "معيار تفضيلي · 15%",
    category: "criteria",
    color: "#4ade80",
    src: BASE + encodeURIComponent("شبكة الطرق فى الصحراء الغربية.jpg") + "?raw=true",
  },
  {
    id: 11,
    title: "شبكة الكهرباء",
    titleEn: "Power Grid — OSM",
    desc: "خطوط نقل الكهرباء عالية الجهد في الصحراء الغربية — تحدّد تكلفة ربط المحطة بالشبكة القومية. وزن 15%.",
    tag: "معيار تفضيلي · 15%",
    category: "criteria",
    color: "#facc15",
    src: BASE + encodeURIComponent("شبكة الكهرباء في الصحراء الغربية.jpg") + "?raw=true",
  },
  {
    id: 12,
    title: "مؤشر الملاءمة للطاقة الشمسية",
    titleEn: "Solar Suitability Index",
    desc: "الخريطة الوسيطة لمؤشر الملاءمة قبل التصفية النهائية — ناتج دمج طبقات المعايير المُعاد تصنيفها عبر Weighted Overlay.",
    tag: "مؤشر ملاءمة",
    category: "output",
    color: "#818cf8",
    src: BASE + encodeURIComponent("مؤشر الملاءمة للطاقة الشمسية.jpg") + "?raw=true",
  },
  {
    id: 13,
    title: "أفضل المواقع لإنشاء محطات الطاقة الشمسية",
    titleEn: "Final Best Sites — Solar Power Plants",
    desc: "الخريطة النهائية Weighted_RC_A1 — تُظهر أفضل المواقع المرشّحة لإنشاء محطات الطاقة الشمسية في الصحراء الغربية بعد تطبيق جميع معايير الملاءمة والاستبعاد.",
    tag: "✦ الخريطة النهائية",
    category: "output",
    color: "#34d399",
    src: BASE + encodeURIComponent("افضل المواقع لإنشاء محطات الطاقة الشمسية.jpg") + "?raw=true",
  },
];

const MAPS: MapCard[] = ALL_MAPS;
const PROJECT_MAP_COUNT = MAPS.length + 1; // 13 gallery maps plus the interactive map

/* ─────────────────────────────────────────────────────────────────
   CATEGORY CONFIG
───────────────────────────────────────────────────────────────── */
const CAT_CONFIG = {
  input:     { label: "بيانات مدخلة",    color: "#60a5fa" },
  criteria:  { label: "معايير التفضيل",  color: "#fbbf24" },
  exclusion: { label: "معايير الاستبعاد", color: "#f87171" },
  output:    { label: "مخرجات التحليل", color: "#34d399" },
} as const;

type Category = "all" | MapCard["category"];

const MAP_CATEGORIES: MapCard["category"][] = Array.from(
  new Set(MAPS.map((map) => map.category))
);
const FILTER_CATEGORIES: Category[] = ["all", ...MAP_CATEGORIES];

/* ─────────────────────────────────────────────────────────────────
   LIGHTBOX
───────────────────────────────────────────────────────────────── */
function Lightbox({ map, onClose }: { map: MapCard; onClose: () => void }) {
  const { t, localize } = useLocale();
  const localizedMap = localize(map);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[300] flex items-center justify-center bg-night-950/95 p-2 backdrop-blur-2xl sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 12 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            onClose();
          }
          if (event.key === "Tab") {
            const focusableElements = event.currentTarget.querySelectorAll<HTMLElement>(
              'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
            );
            const first = focusableElements[0];
            const last = focusableElements[focusableElements.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last?.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first?.focus();
            }
          }
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`map-lightbox-title-${map.id}`}
        tabIndex={-1}
        className="relative flex max-h-[calc(100dvh-1rem)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-night-900 shadow-[0_32px_64px_rgba(0,0,0,0.6)] sm:max-h-[95vh] sm:rounded-3xl sm:shadow-[0_60px_120px_rgba(0,0,0,0.75)]"
        style={{ borderColor: map.color + "30" }}
      >
        {/* top bar */}
        <div
          className="flex shrink-0 items-start justify-between gap-2 border-b px-3 py-3 sm:items-center sm:px-6 sm:py-4"
          style={{ borderColor: map.color + "20" }}
        >
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span
              className="shrink-0 rounded-full px-2 py-1 text-[9px] font-bold sm:px-3.5 sm:py-1.5 sm:text-[11px]"
              style={{ background: map.color + "20", color: map.color, border: `1px solid ${map.color}40` }}
            >
              {map.tag}
            </span>
            <h3 id={`map-lightbox-title-${map.id}`} className="line-clamp-2 min-w-0 font-display text-[13px] font-extrabold leading-5 text-sand-100 sm:text-[17px] sm:leading-normal">{localizedMap.title}</h3>
          </div>
          <button
            type="button"
            ref={closeButtonRef}
            aria-label={t("إغلاق نافذة الخريطة")}
            onClick={onClose}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-sand-300 transition-all hover:border-solar-400/40 hover:text-solar-300 sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* image — object-contain, no crop */}
        <div className="relative min-h-0 flex-1 overflow-hidden bg-night-950 p-1 sm:p-2">
          <img
            src={map.src}
            alt={map.title}
            className="h-full max-h-[58dvh] w-full object-contain sm:max-h-[65vh]"
            loading="lazy"
            decoding="async"
          />
          <ShapefileWatermark />
        </div>

        {/* bottom info */}
        <div
          className="shrink-0 border-t px-3 py-3 sm:px-6 sm:py-4"
          style={{ borderColor: map.color + "20", background: "#0a0e18" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-2xl text-[12px] leading-5 text-sand-400 sm:text-[13px] sm:leading-6">{localizedMap.desc}</p>
            <span
              className="text-[10px] font-bold sm:text-[11px]"
              style={{ color: map.color }}
            >
              {map.titleEn}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────────── */
export default function MapsGallery() {
  const { t, localize } = useLocale();
  const maps = localize(MAPS);
  const categories = localize(CAT_CONFIG);
  const [lightbox, setLightbox] = useState<MapCard | null>(null);
  const [activeFilter, setActiveFilter] = useState<Category>("all");
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const openLightbox = useCallback((map: MapCard, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger;
    setLightbox(map);
  }, []);
  const closeLightbox = useCallback(() => {
    setLightbox(null);
    requestAnimationFrame(() => lastTriggerRef.current?.focus());
  }, []);

  const filtered =
    activeFilter === "all" ? maps : maps.filter((m) => m.category === activeFilter);

  return (
    <section id="maps-gallery" className="relative overflow-hidden py-16 sm:py-20 md:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent" />
      <div className="bg-grid-lines absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_50%,black,transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <SectionHeader
          index="٠٤"
          eyebrow="معرض الخرائط"
          title="خرائط المشروع"
          accent="كاملةً "
          desc={`${PROJECT_MAP_COUNT} خريطة توثّق كل مرحلة من مراحل التحليل — من البيانات المدخلة إلى خريطة القرار النهائية.`}
        />

        {/* ── filter tabs ── */}
        <Reveal>
          <div className="mb-6 flex flex-wrap justify-center gap-2 sm:mb-8 sm:gap-2.5">
            {FILTER_CATEGORIES.map((cat) => {
              const cfg = cat === "all" ? { label: t("الكل"), color: "#f5eedd" } : categories[cat];
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className="rounded-full border px-3 py-1.5 text-[11px] font-bold transition-all duration-300 sm:px-5 sm:py-2 sm:text-[12.5px]"
                  style={
                    isActive
                      ? {
                          background: cfg.color + "22",
                          color: cfg.color,
                          borderColor: cfg.color + "55",
                          boxShadow: `0 0 20px ${cfg.color}22`,
                        }
                      : {
                          background: "transparent",
                          color: "#b09b72",
                          borderColor: "rgba(245,238,221,0.08)",
                        }
                  }
                >
                  {cfg.label}
                  {cat !== "all" && (
                    <span className="ms-2 opacity-60">
                      (                  {maps.filter((m) => m.category === cat).length})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* ── grid ── */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((map) => (
              <motion.div
                key={map.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                role="button"
                tabIndex={0}
                aria-label={`${t("فتح تفاصيل خريطة")} ${map.title}`}
                aria-haspopup="dialog"
                onClick={(event) => openLightbox(map, event.currentTarget)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openLightbox(map, event.currentTarget);
                  }
                }}
                className="group relative cursor-zoom-in overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.4)]"
                style={{
                  borderColor: map.color + "25",
                  borderRadius: map.id === 13 ? "12px" : undefined,
                }}
              >
                {/* ── image — object-contain, full dims, no crop ── */}
                <div
                  className="relative flex h-32 items-center justify-center bg-night-950 p-2 sm:h-40 sm:p-3 lg:h-44"
                >
                  <img
                    src={map.src}
                    alt={map.title}
                    className="h-full max-h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                    decoding="async"
                  />
                  <ShapefileWatermark />

                  {/* subtle vignette */}
                  <div className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_55%,rgba(5,7,13,0.55))]" />

                  {/* zoom icon */}
                  <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-night-950/70 text-solar-300 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                    <ZoomIn className="h-3.5 w-3.5" />
                  </span>

                  {/* card index */}
                  <span className="tabular absolute left-3 top-3 rounded-full border border-white/[0.07] bg-night-950/60 px-2.5 py-1 text-[9.5px] font-bold text-sand-500 backdrop-blur-md">
                    {String(map.id).padStart(2, "0")}
                  </span>

                  {/* accent glow on hover */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: `radial-gradient(ellipse at 50% 100%, ${map.color}18, transparent 65%)` }}
                  />
                </div>

                {/* ── info bar ── */}
                <div
                  className="border-t px-2.5 py-2 sm:px-4 sm:py-3"
                  style={{ borderColor: map.color + "20", background: "rgba(10,14,24,0.92)" }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <span
                        className="mb-1 inline-block max-w-full truncate rounded-full px-2 py-0.5 text-[8.5px] font-bold sm:px-2.5 sm:text-[9.5px]"
                        style={{ background: map.color + "18", color: map.color, border: `1px solid ${map.color}30` }}
                      >
                        {map.tag}
                      </span>
                      <h3 className="truncate font-display text-[12px] font-extrabold text-sand-100 sm:text-[14px]">
                        {map.title}
                      </h3>
                      <p className="mt-1 hidden line-clamp-2 text-[11px] leading-5 text-sand-500 sm:block">
                        {map.desc}
                      </p>
                    </div>
                    <span className="mt-1 hidden shrink-0 text-[9.5px] font-semibold text-sand-500 opacity-50 sm:block">
                      {map.titleEn}
                    </span>
                  </div>
                </div>

                {/* top accent line */}
                <div
                  className="absolute inset-x-0 top-0 h-[2px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `linear-gradient(90deg, transparent, ${map.color}, transparent)` }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ── count strip ── */}
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            {MAP_CATEGORIES.map((cat) => {
              const cfg = categories[cat];
              return (
                <div key={cat} className="flex items-center gap-2 text-[11px] font-semibold text-sand-400 sm:text-[12px]">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: cfg.color, boxShadow: `0 0 6px ${cfg.color}` }}
                  />
                  {cfg.label}
                  <span className="tabular text-sand-100">
                    (                  {maps.filter((map) => map.category === cat).length})
                  </span>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* ── lightbox ── */}
      <AnimatePresence>
        {lightbox && <Lightbox map={lightbox} onClose={closeLightbox} />}
      </AnimatePresence>
    </section>
  );
}
