"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal, SectionHeader } from "./Shared";
import { useLocale } from "../LocaleProvider";

const FRAME_HEIGHT = { height: "clamp(560px, 78vh, 820px)" };

export default function MapSection() {
  const { locale, t } = useLocale();
  const frameBoxRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  /* The map document is 120 KB of HTML plus Leaflet; it only loads once the
     section is close to the viewport. */
  useEffect(() => {
    const box = frameBoxRef.current;
    if (!box || typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px", threshold: 0 }
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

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
            <div ref={frameBoxRef} className="grid place-items-center bg-night-900" style={FRAME_HEIGHT}>
              {mounted ? (
                <iframe
                  src={`/solar-sites-map.html?lang=${locale}`}
                  title={t("خريطة تفاعلية للمواقع المقترحة لمحطات الطاقة الشمسية")}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="block h-full w-full border-0 bg-night-900"
                />
              ) : (
                <span className="text-[12.5px] font-semibold text-sand-500">{t("جارٍ تحميل الخريطة…")}</span>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
