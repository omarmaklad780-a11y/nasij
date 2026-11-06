"use client";

import { Reveal, SectionHeader, ShapefileWatermark } from "./Shared";
import { useLocale } from "../LocaleProvider";

export default function MapSection() {
  const { locale, t } = useLocale();

  return (
    <section id="map" className="relative overflow-hidden py-24 md:py-36">
      <div className="bg-grain absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          index="٠٥"
          eyebrow="نتائج التحليل المكاني"
          title="أفضل المواقع"
          accent="لمحطات الطاقة الشمسية"
          desc="استكشف المواقع الأعلى ملاءمة بالصحراء الغربية، وغيّر حدّ الملاءمة، وافتح بيانات كل منطقة، أو بدّل بين صور الأقمار الصناعية والخريطة الأساسية."
        />

        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-night-950 shadow-[0_40px_100px_rgba(0,0,0,0.55)]">
            <iframe
              src={`/solar-sites-map.html?lang=${locale}`}
              title={t("خريطة تفاعلية للمواقع المقترحة لمحطات الطاقة الشمسية")}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="block w-full border-0 bg-night-900"
              style={{ height: "clamp(560px, 78vh, 820px)" }}
            />
            <ShapefileWatermark />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
