import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "../utils/cn";
import { useLocale } from "../LocaleProvider";

/* ---------- reveal on scroll ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- section header ---------- */
export function SectionHeader({
  index,
  eyebrow,
  title,
  accent,
  desc,
  align = "center",
}: {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  desc?: string;
  align?: "center" | "start";
}) {
  const { t } = useLocale();
  const centered = align === "center";
  return (
    <div
      className={cn(
        "mb-14 flex flex-col gap-5 md:mb-20",
        centered ? "items-center text-center" : "items-start text-start"
      )}
    >
      <Reveal>
        <span className="inline-flex items-center gap-3 rounded-full border border-solar-400/25 bg-solar-400/[0.06] px-4 py-1.5 text-[12px] font-semibold tracking-wide text-solar-300">
          <span className="tabular text-solar-500">{t(index)}</span>
          <span className="h-3 w-px bg-solar-400/30" />
          {t(eyebrow)}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display text-3xl font-extrabold leading-[1.35] text-sand-100 sm:text-4xl lg:text-[2.9rem] lg:leading-[1.3]">
          {t(title)}
          {accent && (
            <>
              {" "}
              <span className="text-gradient-solar">{t(accent)}</span>
            </>
          )}
        </h2>
      </Reveal>
      {desc && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "max-w-2xl text-[15px] leading-8 text-sand-400 md:text-base",
              centered && "mx-auto"
            )}
          >
            {t(desc)}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------- project image ----------
   Every project image is served from /public as WebP with a JPEG fallback,
   with width/height and a sizes list so the browser picks a sensible source. */
export function MapImage({
  base,
  alt,
  sizes,
  className,
  width = 1600,
  height = 1035,
  loading = "lazy",
  fetchPriority,
  onLoad,
  draggable = false,
}: {
  base: string;
  alt: string;
  sizes: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  onLoad?: () => void;
  draggable?: boolean;
}) {
  return (
    <picture className="contents">
      <source
        type="image/webp"
        srcSet={`${base}-800.webp 800w, ${base}-1600.webp 1600w`}
        sizes={sizes}
      />
      <img
        src={`${base}-800.jpg`}
        srcSet={`${base}-800.jpg 800w, ${base}-1600.jpg 1600w`}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        draggable={draggable}
        fetchPriority={fetchPriority}
        onLoad={onLoad}
        className={className}
      />
    </picture>
  );
}

/* ---------- count up ---------- */
export function useCountUp(target: number, duration = 1800) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);

  return { ref, value };
}

/* ---------- stat counter ---------- */
export function StatCounter({
  value,
  decimals = 0,
  suffix,
  label,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
}) {
  const { t } = useLocale();
  const { ref, value: v } = useCountUp(value);
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      {/* Measurements always use Latin digits (see the numeral convention in globals.css). */}
      <span ref={ref} className="tabular whitespace-nowrap font-display text-2xl font-extrabold text-sand-100 sm:text-3xl lg:text-4xl">
        {v.toLocaleString("en-US", {
          maximumFractionDigits: decimals,
          minimumFractionDigits: decimals,
        })}
        {suffix && (
          <span className="ms-1 whitespace-nowrap text-base font-bold text-solar-400 sm:text-lg">{t(suffix)}</span>
        )}
      </span>
      <span className="text-[11.5px] font-medium leading-5 text-sand-400 sm:text-xs">{t(label)}</span>
    </div>
  );
}
