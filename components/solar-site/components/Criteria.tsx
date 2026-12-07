import { TrendingUp, OctagonAlert, Scale3d } from "lucide-react";
import { POSITIVE_FACTORS, EXCLUSION_FACTORS } from "../lib/data";
import { Reveal, SectionHeader } from "./Shared";
import { cn } from "../utils/cn";
import { useLocale } from "../LocaleProvider";

const SCALE = [
  { v: 1, label: "غير ملائم / مستبعد", color: "#ef4444" },
  { v: 2, label: "ملاءمة ضعيفة", color: "#fb923c" },
  { v: 3, label: "ملاءمة متوسطة", color: "#fbbf24" },
  { v: 4, label: "ملاءمة جيدة", color: "#a3e635" },
  { v: 5, label: "ملاءمة ممتازة", color: "#34d399" },
];

export default function Criteria() {
  const { t, localize } = useLocale();
  const positiveFactors = localize(POSITIVE_FACTORS);
  const exclusionFactors = localize(EXCLUSION_FACTORS);
  const scale = localize(SCALE);

  return (
    <section id="criteria" className="relative overflow-hidden py-24 md:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          index="٠٣"
          eyebrow="معايير التحليل"
          title="ميزان القرار:"
          accent="ما يشجّع وما يمنع"
          desc="قُسّمت المعايير إلى فئتين: عوامل تفضيلية ترفع درجة الملاءمة كلما تحسّنت، وعوامل مانعة تستبعد المنطقة نهائياً مهما بلغت بقية مميزاتها."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          {/* positive */}
          <div className="flex flex-col gap-5">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-suit-400/25 bg-suit-400/10 text-suit-400">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-sand-100">
                    {t("معايير التشجيع")}
                  </h3>
                  <p className="text-[12px] font-medium text-suit-300/80">
                    {t("عوامل تفضيلية — Positive Factors")}
                  </p>
                </div>
              </div>
            </Reveal>

            {positiveFactors.map((f, i) => (
              <Reveal key={f.title} delay={0.07 * i}>
                <div className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-night-900/70 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-suit-400/30">
                  <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-suit-400/[0.06] blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-suit-400/20 bg-suit-400/[0.08] text-suit-300 transition-transform duration-500 group-hover:scale-110">
                        <f.icon className="h-5.5 w-5.5" strokeWidth={1.7} />
                      </span>
                      <div>
                        <h4 className="font-display text-[16.5px] font-bold text-sand-100">{f.title}</h4>
                        <p className="mt-2 text-[13px] leading-7 text-sand-400">{f.desc}</p>
                      </div>
                    </div>
                    {f.weight && (
                      <div className="flex shrink-0 flex-col items-center">
                        <span className="tabular font-display text-xl font-black text-suit-300">
                          {f.weight}%
                        </span>
                        <span className="text-[10px] font-medium text-sand-500">{t("الوزن")}</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3.5">
                    <span className="text-[11px] font-semibold text-suit-300/70">{f.tag}</span>
                    <span className="text-[11px] text-sand-500">{t("كلما تحسّن، ارتفعت الدرجة ← 5")}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* divider */}
          <div className="relative hidden items-center justify-center lg:flex">
            <div className="absolute inset-y-4 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
            <div className="glass relative grid h-16 w-16 place-items-center rounded-full border-solar-400/30 text-solar-300 shadow-[0_0_40px_rgba(251,191,36,0.15)]">
              <Scale3d className="h-7 w-7" strokeWidth={1.5} />
            </div>
          </div>

          {/* exclusion */}
          <div className="flex flex-col gap-5">
            <Reveal>
              <div className="flex items-center gap-3 lg:justify-end">
                <div className="lg:order-2">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-danger-400/25 bg-danger-400/10 text-danger-400">
                    <OctagonAlert className="h-5 w-5" />
                  </span>
                </div>
                <div className="lg:order-1 lg:text-left">
                  <h3 className="font-display text-lg font-extrabold text-sand-100">
                    {t("معايير الاستبعاد")}
                  </h3>
                  <p className="text-[12px] font-medium text-danger-400/80">
                    {t("عوامل مانعة — Exclusion Factors")}
                  </p>
                </div>
              </div>
            </Reveal>

            {exclusionFactors.map((f, i) => (
              <Reveal key={f.title} delay={0.07 * i}>
                <div className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-night-900/70 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-danger-400/30">
                  <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-danger-400/[0.06] blur-2xl" />
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-danger-400/20 bg-danger-400/[0.08] text-danger-400 transition-transform duration-500 group-hover:scale-110">
                        <f.icon className="h-5.5 w-5.5" strokeWidth={1.7} />
                      </span>
                      <div>
                        <h4 className="font-display text-[16.5px] font-bold text-sand-100">{f.title}</h4>
                        <p className="mt-2 text-[13px] leading-7 text-sand-400">{f.desc}</p>
                      </div>
                    </div>
                    {f.weight && (
                      <div className="flex shrink-0 flex-col items-center">
                        <span className="tabular font-display text-xl font-black text-danger-400/90">
                          {f.weight}%
                        </span>
                        <span className="text-[10px] font-medium text-sand-500">{t(f.footnote ? "الوزن*" : "الوزن")}</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3.5">
                    <span className="text-[11px] font-semibold text-danger-400/70">{f.tag}</span>
                    <span className="text-[11px] text-sand-500">{t("عند تحققه ← استبعاد كامل")}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* unified scale */}
        <Reveal delay={0.1} className="mt-16">
          <div className="rounded-3xl border border-white/[0.07] bg-night-900/70 p-7 md:p-9">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h4 className="font-display text-lg font-extrabold text-sand-100">
                {t("المقياس الموحّد بعد إعادة التصنيف")}
                <span className="text-solar-400">Reclassify 1 → 5</span>
              </h4>
              <p className="text-[12px] text-sand-500">
                {t("* الميل عامل موزون في التفضيل بعد تهذيبه، وحادّه (أكبر من 8°) يدخل قناع الاستبعاد")}
              </p>
            </div>
            <div className="grid gap-2 sm:grid-cols-5">
              {scale.map((s, i) => (
                <div
                  key={s.v}
                  className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4 text-center"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1"
                    style={{ background: s.color }}
                  />
                  <span
                    className="tabular font-display text-2xl font-black"
                    style={{ color: s.color }}
                  >
                    {s.v}
                  </span>
                  <p
                    className={cn(
                      "mt-1.5 text-[11px] font-semibold leading-5 text-sand-300",
                      i === 0 && "text-sand-200"
                    )}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
