"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Sun, Menu, X, Map as MapIcon } from "lucide-react";
import { cn } from "../utils/cn";
import { useLocale } from "../LocaleProvider";
import LanguageSelector from "./LanguageSelector";

/* Every major section, in page order. The globe and the comparison section
   were previously footer-only; they are part of this list now. */
const LINKS = [
  { href: "#concept", label: "الفكرة" },
  { href: "#datasources", label: "البيانات" },
  { href: "#criteria", label: "المعايير" },
  { href: "#egypt-globe", label: "الكرة الأرضية" },
  { href: "#maps", label: "الطبقات" },
  { href: "#maps-gallery", label: "الخرائط" },
  { href: "#map", label: "الخريطة التفاعلية" },
  { href: "#compare", label: "قبل وبعد" },
  { href: "#model", label: "ModelBuilder" },
  { href: "#team", label: "الفريق" },
];

export default function Navbar() {
  const { t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* current-section state */
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = LINKS.map((link) => document.getElementById(link.href.slice(1))).filter(
      (element): element is HTMLElement => Boolean(element)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.6, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Escape closes the menu and returns focus to the toggle */
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-[90] transition-all duration-500",
          scrolled
            ? "border-b border-white/[0.06] bg-night-950/80 backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-5 lg:px-6">
          {/* logo */}
          <a href="#top" className="group flex shrink-0 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-solar-400/30 bg-solar-400/10 shadow-[0_0_24px_rgba(251,191,36,0.15)] transition-shadow group-hover:shadow-[0_0_32px_rgba(251,191,36,0.35)]">
              <Sun className="h-5 w-5 text-solar-400" />
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="whitespace-nowrap font-display text-[15px] font-extrabold text-sand-100">
                {t("شمس الصحراء")}
              </span>
              <span className="mt-1 hidden whitespace-nowrap text-[8.5px] font-medium tracking-[0.14em] text-sand-500 min-[380px]:block sm:text-[9px] sm:tracking-[0.2em]">
                WESTERN DESERT GIS
              </span>
            </span>
          </a>

          {/* desktop links */}
          <nav aria-label={t("أقسام الموقع")} className="hidden items-center gap-0.5 xl:flex">
            {LINKS.map((l) => {
              const isActive = activeId === l.href.slice(1);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-2.5 py-2 text-[12.5px] font-semibold transition-colors hover:bg-white/[0.05] hover:text-solar-300",
                    isActive ? "text-solar-300" : "text-sand-300"
                  )}
                >
                  {t(l.label)}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-solar-400 transition-opacity",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <LanguageSelector />
            <a
              href="#map"
              className="hidden items-center gap-2 rounded-full bg-solar-400 px-4 py-2.5 text-[13px] font-bold text-night-950 transition-all hover:bg-solar-300 hover:shadow-[0_0_28px_rgba(251,191,36,0.4)] 2xl:inline-flex"
            >
              <MapIcon className="h-4 w-4" />
              {t("استكشف الخريطة")}
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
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
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] overflow-y-auto bg-night-950/90 backdrop-blur-2xl xl:hidden"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <span className="font-display text-base font-extrabold text-sand-100">{t("شمس الصحراء")}</span>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  menuButtonRef.current?.focus();
                }}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-sand-200"
                aria-label={t("إغلاق القائمة")}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label={t("أقسام الموقع")} className="mt-6 flex flex-col gap-2 px-6 pb-10">
              {LINKS.map((l, i) => {
                const isActive = activeId === l.href.slice(1);
                return (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "flex items-center justify-between rounded-2xl border bg-white/[0.03] px-6 py-4 font-display text-lg font-bold transition-colors",
                      isActive
                        ? "border-solar-400/40 text-solar-300"
                        : "border-white/[0.06] text-sand-100 hover:border-solar-400/30 hover:text-solar-300"
                    )}
                  >
                    {t(l.label)}
                    <span className="tabular text-xs text-sand-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </motion.a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
