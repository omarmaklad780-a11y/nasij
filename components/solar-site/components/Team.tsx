import { Sun, Users, User } from "lucide-react";
import { TEAM } from "../lib/data";
import { Reveal, SectionHeader } from "./Shared";
import { cn } from "../utils/cn";
import { useLocale } from "../LocaleProvider";

const AVATAR_HUES = [
  "from-solar-300 to-solar-600",
  "from-suit-300 to-suit-500",
  "from-orange-300 to-orange-600",
  "from-lime-300 to-lime-600",
  "from-amber-300 to-rose-500",
];

export default function Team() {
  const { t } = useLocale();

  return (
    <section id="team" className="relative overflow-hidden py-24 md:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent" />
      <span
        aria-hidden
        className="text-outline pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[15vw] font-black leading-none"
      >
        {t("الفريق")}
      </span>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          index="٠٧"
          eyebrow="فريق العمل"
          title="من صنعوا"
          accent="هذا التحليل"
          desc="فريق طلابي من قسم الجيوماتكس بكلية الآداب، جامعة المنوفية، يعمل على بناء نموذج تحليل مكاني متكامل للصحراء الغربية."
        />

        {/* cards grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={0.08 * i}>
              <div className="group relative flex h-full flex-col items-center overflow-hidden rounded-3xl border border-white/[0.07] bg-night-900/70 p-7 text-center transition-all duration-500 hover:-translate-y-2 hover:border-solar-400/30 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
                {/* glow blob */}
                <div
                  className={cn(
                    "absolute -top-12 h-32 w-32 rounded-full bg-gradient-to-br opacity-0 blur-3xl transition-all duration-700 group-hover:opacity-30",
                    AVATAR_HUES[i]
                  )}
                />

                {/* number */}
                <span className="tabular absolute bottom-4 left-5 font-display text-5xl font-black text-white/[0.04] transition-colors duration-500 group-hover:text-solar-400/10">
                  0{i + 1}
                </span>

                {/* avatar — icon only, no initials */}
                <div className="relative mb-5 mt-2 h-[84px] w-[84px]">
                  <span
                    className={cn(
                      "absolute inset-0 rounded-full bg-gradient-to-br opacity-80 blur-[7px] transition-all duration-500 group-hover:opacity-100 group-hover:blur-[10px]",
                      AVATAR_HUES[i]
                    )}
                  />
                  <span className="relative grid h-full w-full place-items-center rounded-full border-2 border-night-950 bg-night-800">
                    <span
                      className={cn(
                        "grid h-[72px] w-[72px] place-items-center rounded-full bg-gradient-to-br text-night-950",
                        AVATAR_HUES[i]
                      )}
                    >
                      <User className="h-8 w-8" strokeWidth={1.8} />
                    </span>
                  </span>
                </div>

                {/* name only */}
                <h3 className="relative font-display text-[16.5px] font-extrabold leading-[1.55] text-sand-100">
                  {t(m.name)}
                </h3>
                {m.role && (
                  <span className="relative mt-3 rounded-full border border-solar-400/25 bg-solar-400/10 px-3 py-1 text-[10px] font-bold tracking-wide text-solar-300">
                    {t(m.role)}
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* bottom unity banner */}
        <Reveal delay={0.5} className="mt-8">
          <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-solar-400/25 bg-solar-400/[0.04] px-8 py-8 text-center sm:flex-row sm:text-start">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-solar-400/30 bg-solar-400/10 text-solar-300 [animation:float-y_5s_ease-in-out_infinite]">
              <Sun className="h-6 w-6" strokeWidth={1.5} />
            </span>
            <div className="flex-1">
              <p className="font-display text-lg font-extrabold text-sand-100">
                {t("فريق واحد — ")}<span className="text-gradient-solar">{t("خريطة واحدة للقرار")}</span>
              </p>
              <p className="mt-1.5 text-[12.5px] leading-6 text-sand-400">
                {t("طلاب قسم الجيوماتكس — كلية الآداب، جامعة المنوفية ·")}{" "}
                <span className="font-semibold text-sand-300">2025 – 2026</span>
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5">
              <Users className="h-4 w-4 text-solar-400" />
              <span className="font-display text-[15px] font-black text-sand-100">5</span>
              <span className="text-[12px] text-sand-400">{t("أعضاء")}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
