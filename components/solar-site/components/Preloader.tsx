import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun } from "lucide-react";
import { useLocale } from "../LocaleProvider";

export default function Preloader() {
  const { t } = useLocale();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const DUR = 850;
    const tick = (now: number) => {
      const p = Math.min((now - start) / DUR, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 100);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-night-950"
          exit={{ y: "-100%", transition: { duration: 0.45, ease: [0.83, 0, 0.17, 1] } }}
        >
          <div className="flex flex-col items-center gap-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              className="relative grid h-24 w-24 place-items-center rounded-full border border-solar-400/25 bg-solar-400/[0.05] shadow-[0_0_60px_rgba(251,191,36,0.18)]"
            >
              <Sun className="h-11 w-11 text-solar-400" strokeWidth={1.6} />
              <span className="absolute inset-0 rounded-full border border-solar-400/10 [animation:marker-ping_2.4s_infinite]" />
            </motion.div>

            <div className="flex flex-col items-center gap-3">
              <div className="tabular font-display text-5xl font-extrabold text-sand-100">
                {progress}
                <span className="text-xl text-solar-400">%</span>
              </div>
              <p className="text-xs font-medium tracking-wide text-sand-400">
                {t("جارٍ تجهيز نطاق الدراسة… الصحراء الغربية")}
              </p>
              <div className="h-[3px] w-56 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-solar-300 to-solar-600 transition-[width] duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
