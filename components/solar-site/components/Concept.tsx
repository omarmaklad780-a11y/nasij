import { Quote, Gauge, ShieldCheck, PlugZap, Leaf, Target } from "lucide-react";
import { Reveal, SectionHeader } from "./Shared";
import { useLocale } from "../LocaleProvider";

const GOALS = [
  {
    icon: Gauge,
    title: "أعلى كفاءة إنتاجية",
    desc: "مواقع بذروة إشعاع سنوي وسطوع يتجاوز 3,500 ساعة سنوياً.",
  },
  {
    icon: ShieldCheck,
    title: "أدنى مخاطر ممكنة",
    desc: "بعيداً عن الكثبان الزاحلة والمنحدرات ومسارات السيول.",
  },
  {
    icon: PlugZap,
    title: "ربط اقتصادي سريع",
    desc: "قرب منطقي من الطرق وخطوط النقل يخفّض كلفة الإنشاء والتشغيل.",
  },
  {
    icon: Leaf,
    title: "احترام البيئة والتنمية",
    desc: "لا تعارض مع المحميات الطبيعية أو خطط الاستصلاح الزراعي.",
  },
];

export default function Concept() {
  const { t, localize } = useLocale();
  const goals = localize(GOALS);

  return (
    <section id="concept" className="relative overflow-hidden py-24 md:py-36">
      <div className="bg-grid-lines absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      <span
        aria-hidden
        className="text-outline pointer-events-none absolute -top-8 left-0 select-none font-display text-[16vw] font-black leading-none opacity-60"
      >
        GIS
      </span>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          index="٠١"
          eyebrow="الفكرة العامة"
          title="سؤال جوهري…"
          accent="وإجابة مكانية دقيقة"
          desc="يعتمد المشروع على تحليل الملاءمة المكانية (Spatial Suitability Analysis): دمج مجموعة من المعايير الجغرافية وتحليلها بيئياً واقتصادياً داخل ArcGIS Pro للوصول إلى قرار مكاني قابل للتنفيذ."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          {/* the big question */}
          <Reveal className="h-full">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-solar-400/20 bg-gradient-to-br from-night-800/80 via-night-850/90 to-night-900 p-8 md:p-10">
              <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-solar-500/10 blur-3xl" />
              <div className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-solar-400/[0.07] blur-3xl" />

              <Quote className="h-9 w-9 text-solar-400/70" strokeWidth={1.4} />
              <blockquote className="my-8 font-display text-2xl font-extrabold leading-[1.7] text-sand-100 md:text-[1.9rem]">
                «{t("فين أفضل الأماكن في الصحراء الغربية المصرية اللي تنفع لإقامة محطات طاقة شمسية")}{" "}
                <span className="text-gradient-solar">{t("بكفاءة عالية")}</span>{" "}
                {t("وبأقل المخاطر؟»")}
              </blockquote>

              <div className="flex flex-wrap items-center gap-2.5">
                {["مُعايير جغرافية", "أوزان نسبية AHP", "خرائط قرار"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[12px] font-semibold text-sand-300"
                  >
                    {t(tag)}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* goals grid */}
          <div className="grid gap-5 sm:grid-cols-2">
            {goals.map((g, i) => (
              <Reveal key={g.title} delay={0.08 * i} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl border border-white/[0.07] bg-night-900/70 p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-solar-400/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-solar-400/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-solar-400/25 bg-solar-400/10 text-solar-300 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <g.icon className="h-5.5 w-5.5" strokeWidth={1.7} />
                  </span>
                  <h3 className="mb-2 font-display text-[17px] font-bold text-sand-100">{g.title}</h3>
                  <p className="text-[13px] leading-7 text-sand-400">{g.desc}</p>
                </div>
              </Reveal>
            ))}

            {/* vision note */}
            <Reveal delay={0.35} className="h-full sm:col-span-2">
              <div className="flex h-full items-center gap-5 rounded-3xl border border-suit-400/20 bg-suit-400/[0.05] p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-suit-400/25 bg-suit-400/10 text-suit-400">
                  <Target className="h-5.5 w-5.5" strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="font-display text-[16px] font-bold text-sand-100">
                    {t("توافق مع استراتيجية الطاقة المصرية")}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-7 text-sand-400">
                    {t("تستهدف مصر الوصول بالطاقة المتجددة إلى")}{" "}
                    <span className="tabular font-bold text-suit-300">42%</span>{" "}
                    {t("من مزيج الكهرباء")}
                  </p>
                </div>
                <span className="tabular me-auto hidden font-display text-5xl font-black text-suit-400/25 md:block">
                  42%
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
