import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, ArrowDown, Route, Sparkles } from "lucide-react";
import { StatCounter } from "./Shared";
import { CANDIDATE_SITE_COUNT } from "../lib/data";
import { useLocale } from "../LocaleProvider";
import type { Locale } from "../lib/translations";

const HERO_HEADINGS: Record<Locale, [string, string, string]> = {
  ar: ["أين تولد محطّات", "الطاقة الشمسية", "في الصحراء الغربية؟"],
  en: ["Where to build", "solar power plants", "in the Western Desert?"],
  fr: ["Où installer", "des centrales solaires", "dans l’Ouest égyptien ?"],
  de: ["Wo stehen die besten", "Solarkraftwerke?", "in Ägyptens Westwüste?"],
  zh: ["西部沙漠中的", "太阳能电站", "最佳选址在哪里？"],
};

export default function Hero() {
  const { t, locale } = useLocale();
  const heading = HERO_HEADINGS[locale];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* background */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
        <img
          src="/images/hero-desert.jpg"
          alt={t("الصحراء الغربية المصرية")}
          width={1536}
          height={1024}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-night-950/75 via-night-950/35 to-night-950" />
      <div className="absolute inset-0 bg-gradient-to-l from-night-950/85 via-night-950/20 to-transparent" />
      <div className="absolute inset-0 bg-grain opacity-60" />

      {/* side coordinates */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute left-6 top-1/2 hidden -translate-y-1/2 -rotate-90 lg:block"
      >
        <span className="tabular text-[10px] font-medium tracking-[0.35em] text-sand-500">
          25.45° N — 30.55° E · NEW VALLEY · EGYPT
        </span>
      </motion.div>

      {/* content — flex child, so the statistics bar below always keeps its own space */}
      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-10 pt-24 sm:pb-14 sm:pt-32 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.15, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex flex-wrap items-center gap-2.5 sm:mb-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-night-950/50 px-4 py-1.5 text-[12px] font-semibold text-sand-200 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-solar-400" />
            {t("الصحراء الغربية — جمهورية مصر العربية")}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-night-950/50 px-4 py-1.5 text-[12px] font-semibold text-sand-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-solar-400" />
            {t("تحليل ملاءمة مكانية · ArcGIS Pro")}
          </span>
        </motion.div>

        {/* The headline is plain text: visible without JavaScript. The reveal
            animation is added by the `js` class (see globals.css). */}
        <h1 className="max-w-4xl font-display text-[2rem] font-black leading-[1.3] text-sand-100 sm:text-5xl sm:leading-[1.22] lg:text-[4.6rem] lg:leading-[1.18]">
          <span className="block overflow-hidden">
            <span className="hero-line block">{heading[0]}</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line text-gradient-solar block pb-1 sm:pb-2" style={{ animationDelay: "2.38s" }}>
              {heading[1]}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block" style={{ animationDelay: "2.51s" }}>
              {heading[2]}
            </span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.7, ease: [0.22, 1, 0.36, 1] }}
          className="hero-copy mt-5 max-w-2xl text-[15px] leading-8 text-sand-300 sm:mt-7 md:text-[17px] md:leading-9"
        >
          {t("مشروع بحثي يجيب عن هذا السؤال بمنهج علمي دقيق، عبر دمج سبع طبقات جغرافية — من الإشعاع الشمسي إلى الكثبان الرملية — داخل نموذج")}{" "}
          <span className="font-semibold text-solar-300">{t("تراكب موزون (Weighted Overlay)")}</span>{" "}
          {t("لاستخراج خريطة ملاءمة نهائية تحدّد أفضل المواقع بأعلى كفاءة وأقل مخاطر، دعماً لرؤية مصر نحو طاقة نظيفة.")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4"
        >
          <a
            href="#map"
            className="group inline-flex items-center gap-2.5 rounded-full bg-solar-400 px-6 py-3 text-sm font-bold text-night-950 transition-all hover:bg-solar-300 hover:shadow-[0_0_40px_rgba(251,191,36,0.45)] sm:px-7 sm:py-3.5"
          >
            <MapPin className="h-4.5 w-4.5 transition-transform group-hover:scale-110" />
            {t("استكشف المواقع المرشّحة")}
          </a>
          <a
            href="#model"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-bold text-sand-100 backdrop-blur-md transition-all hover:border-solar-400/40 hover:text-solar-300 sm:px-7 sm:py-3.5"
          >
            <Route className="h-4.5 w-4.5" />
            {t("منهجية التحليل")}
          </a>
        </motion.div>
      </motion.div>

      {/* bottom stats — in the normal flow, never covering the buttons */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 3.05, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 border-t border-white/[0.07] bg-night-950/55 backdrop-blur-xl"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-5 px-5 py-6 max-lg:gap-x-2 lg:grid-cols-4 lg:px-8">
          <StatCounter value={681} suffix="ألف كم²" label="مساحة نطاق الدراسة — ثلثا مساحة مصر" />
          <StatCounter value={3200} suffix="ك.و.س/م²" label="ذروة الإشعاع الشمسي السنوي" />
          <StatCounter value={7} suffix="طبقات" label="مدخلات مكانية داخل النموذج" />
          <StatCounter
            value={CANDIDATE_SITE_COUNT}
            suffix="موقعًا"
            label="مواقع مرشّحة في الخريطة النهائية"
          />
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#concept"
        style={{ opacity: fade }}
        className="absolute bottom-40 left-1/2 z-10 hidden -translate-x-1/2 md:block lg:bottom-36"
        aria-label={t("مرر للأسفل")}
      >
        <motion.span
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-night-950/50 text-solar-300 backdrop-blur-md"
        >
          <ArrowDown className="h-4.5 w-4.5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
