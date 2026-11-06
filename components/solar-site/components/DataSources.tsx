import { ExternalLink, Database } from "lucide-react";
import { DATA_SOURCES } from "../lib/data";
import { Reveal, SectionHeader } from "./Shared";
import { useLocale } from "../LocaleProvider";

const PROVIDER_LOGOS: Record<string, string> = {
  "NASA / USGS": "🛰️",
  "World Bank / Solargis": "☀️",
  "OpenStreetMap Contributors": "🗺️",
  "ESA / Copernicus": "🌍",
};

export default function DataSources() {
  const { localize } = useLocale();
  const dataSources = localize(DATA_SOURCES);

  return (
    <section id="datasources" className="relative overflow-hidden py-16 md:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          index="٠٢"
          eyebrow="مصادر البيانات"
          title="بيانات مجانية —"
          accent="موثوقة وعلمية"
          desc="جميع البيانات المستخدمة في التحليل متاحة مجاناً ومن مصادر حكومية ودولية موثوقة، ما يجعل المنهجية قابلة للتكرار والتحقق."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dataSources.map((ds, i) => (
            <Reveal key={ds.nameEn} delay={0.07 * i}>
              <div
                className="group relative h-full overflow-hidden rounded-3xl border bg-night-900/70 p-6 transition-all duration-500 hover:-translate-y-1.5"
                style={{ borderColor: ds.color + "30" }}
              >
                {/* top accent bar */}
                <div
                  className="absolute inset-x-0 top-0 h-[3px]"
                  style={{ background: `linear-gradient(90deg, ${ds.color}, transparent)` }}
                />
                {/* glow */}
                <div
                  className="absolute -left-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
                  style={{ background: ds.color }}
                />

                <div className="mb-4 flex items-center justify-between">
                  <span className="text-3xl">{PROVIDER_LOGOS[ds.provider]}</span>
                  <span
                    className="rounded-full px-3 py-1 text-[10px] font-bold"
                    style={{ background: ds.color + "18", color: ds.color, border: `1px solid ${ds.color}33` }}
                  >
                    {ds.resolution}
                  </span>
                </div>

                <h3 className="font-display text-[16px] font-extrabold leading-6 text-sand-100">
                  {ds.name}
                </h3>
                <p
                  className="mt-1 font-mono text-[11px] font-semibold"
                  style={{ color: ds.color }}
                >
                  {ds.nameEn}
                </p>
                <p className="mt-3 text-[12.5px] leading-6 text-sand-400">{ds.desc}</p>

                <div className="mt-4 flex items-center gap-2 border-t border-white/[0.06] pt-3.5">
                  <Database className="h-3.5 w-3.5 text-sand-500" />
                  <span className="text-[11px] font-semibold text-sand-500">{ds.provider}</span>
                  <ExternalLink className="ms-auto h-3.5 w-3.5 text-sand-500 opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
