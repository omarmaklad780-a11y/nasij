"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "../LocaleProvider";

export default function EgyptGlobe() {
  const { locale, t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame || typeof IntersectionObserver === "undefined") return;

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
  }, []);

  const title = t("مصر على الكرة الأرضية");

  return (
    <section
      ref={sectionRef}
      id="egypt-globe"
      aria-label={title}
      className="relative border-y border-white/[0.06] bg-[#050b18]"
    >
      <iframe
        ref={frameRef}
        src={`/egypt-globe.html?lang=${locale}`}
        title={title}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="block w-full border-0"
        style={{ height: "clamp(720px, 92svh, 860px)" }}
      />
    </section>
  );
}
