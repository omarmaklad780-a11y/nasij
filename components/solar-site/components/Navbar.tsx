import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Sun, Menu, X, Map as MapIcon } from "lucide-react";
import { cn } from "../utils/cn";
import { useLocale } from "../LocaleProvider";
import LanguageSelector from "./LanguageSelector";

const LINKS = [
  { href: "#concept",     label: "الفكرة" },
  { href: "#datasources", label: "البيانات" },
  { href: "#criteria",   label: "المعايير" },
  { href: "#maps-gallery", label: "الخرائط" },
  { href: "#map",        label: "الخريطة التفاعلية" },
  { href: "#model",      label: "ModelBuilder" },
  { href: "#team",       label: "الفريق" },
];

export default function Navbar() {
  const { t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.1, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-[90] transition-all duration-500",
          scrolled
            ? "border-b border-white/[0.06] bg-night-950/80 backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] lg:px-8">
          {/* logo */}
          <a href="#top" className="group flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-solar-400/30 bg-solar-400/10 shadow-[0_0_24px_rgba(251,191,36,0.15)] transition-shadow group-hover:shadow-[0_0_32px_rgba(251,191,36,0.35)]">
              <Sun className="h-5 w-5 text-solar-400" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-extrabold text-sand-100">
                {t("شمس الصحراء")}
              </span>
              <span className="mt-1 text-[9px] font-medium tracking-[0.22em] text-sand-500">
                WESTERN DESERT GIS
              </span>
            </span>
          </a>

          {/* desktop links */}
          <nav className="hidden items-center gap-0.5 xl:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-[13px] font-semibold text-sand-300 transition-colors hover:bg-white/[0.05] hover:text-solar-300"
              >
                {t(l.label)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSelector />
            <a
              href="#map"
              className="hidden items-center gap-2 rounded-full bg-solar-400 px-5 py-2.5 text-[13px] font-bold text-night-950 transition-all hover:bg-solar-300 hover:shadow-[0_0_28px_rgba(251,191,36,0.4)] sm:inline-flex"
            >
              <MapIcon className="h-4 w-4" />
              {t("استكشف الخريطة")}
            </a>
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-sand-200 xl:hidden"
              aria-label={t("فتح القائمة")}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* scroll progress */}
        <motion.div
          className="absolute bottom-0 right-0 h-[2px] w-full origin-right bg-gradient-to-l from-solar-300 via-solar-400 to-solar-600"
          style={{ scaleX: progress, opacity: scrolled ? 1 : 0 }}
        />
      </motion.header>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] bg-night-950/90 backdrop-blur-2xl xl:hidden"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <span className="font-display text-base font-extrabold text-sand-100">{t("شمس الصحراء")}</span>
              <button
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-sand-200"
                aria-label={t("إغلاق القائمة")}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-8 flex flex-col gap-2 px-6">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-between rounded-2xl border border-white/[0.06] bg-white/[0.03] px-6 py-4 font-display text-xl font-bold text-sand-100 transition-colors hover:border-solar-400/30 hover:text-solar-300"
                >
                  {t(l.label)}
                  <span className="tabular text-xs text-sand-500">0{i + 1}</span>
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
