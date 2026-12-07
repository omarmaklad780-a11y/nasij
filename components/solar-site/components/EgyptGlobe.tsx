"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "../LocaleProvider";

export default function EgyptGlobe() {
  const { locale, t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [mounted, setMounted] = useState(false);

  /* The globe document carries a large inline texture set; it is only mounted
     once the section is close to the viewport. */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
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
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!mounted || !section || !frame || typeof IntersectionObserver === "undefined") return;

    let isNearViewport = false;
    const sendVisibility = () => {
      frame.contentWindow?.postMessage(
        { type: "globe-visibility", visible: isNearViewport },
        window.location.origin
      );
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        isNearViewport = entry.isIntersecting;
        sendVisibility();
      },
      { rootMargin: "160px 0px", threshold: 0 }
    );

    observer.observe(section);
    frame.addEventListener("load", sendVisibility);
    return () => {
      observer.disconnect();
      frame.removeEventListener("load", sendVisibility);
    };
  }, [mounted]);

  const title = t("مصر على الكرة الأرضية");

  return (
    <section
      ref={sectionRef}
      id="egypt-globe"
      aria-label={title}
      className="relative border-y border-white/[0.06] bg-[#050b18]"
    >
      <div className="grid place-items-center" style={{ height: "clamp(720px, 92svh, 860px)" }}>
        {mounted ? (
          <iframe
            ref={frameRef}
            src={`/egypt-globe.html?lang=${locale}`}
            title={title}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="block h-full w-full border-0"
          />
        ) : (
          <span className="text-[12.5px] font-semibold text-[#7d93b5]">{t("جارٍ تحميل الكرة الأرضية…")}</span>
        )}
      </div>
    </section>
  );
}
