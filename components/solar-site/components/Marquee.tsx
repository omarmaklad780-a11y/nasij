import { Sun } from "lucide-react";
import { useLocale } from "../LocaleProvider";

const ITEMS = [
  "رؤية مصر 2030",
  "طاقة نظيفة ومتجددة",
  "الملاءمة المكانية",
  "Weighted Overlay",
  "ArcGIS Pro ModelBuilder",
  "الصحراء الغربية",
  "42% طاقة متجددة بحلول 2035",
  "Spatial Suitability",
];

export default function Marquee() {
  const { t } = useLocale();

  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-night-900/70 py-4">
      <div dir="ltr" className="flex w-max animate-[marquee_38s_linear_infinite] items-center gap-10 motion-reduce:animate-none">
        {[false, true].map((isDuplicate) => (
          <div
            key={String(isDuplicate)}
            aria-hidden={isDuplicate ? "true" : undefined}
            className="flex items-center gap-10"
          >
            {ITEMS.map((item) => (
              <span
                key={item}
                className="flex items-center gap-10 whitespace-nowrap text-[13px] font-semibold tracking-wide text-sand-400"
              >
                {t(item)}
                <Sun className="h-3.5 w-3.5 text-solar-500/70" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-night-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-night-950 to-transparent" />
    </div>
  );
}
