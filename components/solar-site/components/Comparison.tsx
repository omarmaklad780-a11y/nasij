import { useCallback, useRef, useState } from "react";
import { ChevronsLeftRight, ArrowUp } from "lucide-react";
import { Reveal, SectionHeader } from "./Shared";

/* ---- suitability overlay drawn over the satellite scene (viewBox 1536x1024) ---- */
function GisOverlay() {
  const markers = [
    { x: 330, y: 250, s: 92, c: "#34d399" },
    { x: 720, y: 128, s: 88, c: "#34d399" },
    { x: 1128, y: 470, s: 85, c: "#a3e635" },
    { x: 505, y: 648, s: 81, c: "#a3e635" },
    { x: 952, y: 212, s: 78, c: "#fbbf24" },
    { x: 622, y: 772, s: 74, c: "#fbbf24" },
  ];
  return (
    <svg
      viewBox="0 0 1536 1024"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="30" />
        </filter>
        <filter id="soft2" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <pattern
          id="hatch"
          width="15"
          height="15"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="15" height="15" fill="rgba(239,68,68,0.12)" />
          <line x1="0" y1="0" x2="0" y2="15" stroke="#ef4444" strokeWidth="3.2" opacity="0.65" />
        </pattern>
      </defs>

      {/* ---------- high suitability (green soft zones) ---------- */}
      <g filter="url(#soft)" opacity="0.5" fill="#22c55e">
        <ellipse cx="420" cy="235" rx="300" ry="185" transform="rotate(-8 420 235)" />
        <ellipse cx="742" cy="118" rx="205" ry="105" />
        <ellipse cx="1128" cy="470" rx="180" ry="120" transform="rotate(8 1128 470)" />
        <ellipse cx="505" cy="648" rx="170" ry="105" />
      </g>
      <g filter="url(#soft2)" opacity="0.28" fill="#86efac">
        <ellipse cx="420" cy="235" rx="180" ry="105" transform="rotate(-8 420 235)" />
        <ellipse cx="1128" cy="470" rx="105" ry="66" transform="rotate(8 1128 470)" />
      </g>

      {/* ---------- moderate suitability (amber soft zones) ---------- */}
      <g filter="url(#soft)" opacity="0.42" fill="#f59e0b">
        <ellipse cx="952" cy="212" rx="190" ry="110" transform="rotate(-14 952 212)" />
        <ellipse cx="622" cy="772" rx="230" ry="120" transform="rotate(-6 622 772)" />
        <ellipse cx="1290" cy="180" rx="150" ry="90" />
      </g>

      {/* ---------- exclusion: dune fields ---------- */}
      <g filter="url(#soft2)">
        <path
          d="M 700,1030 C 940,950 1180,870 1546,650 L 1546,1030 Z"
          fill="url(#hatch)"
          opacity="0.85"
        />
        <path
          d="M 700,1030 C 940,950 1180,870 1546,650 L 1546,1030 Z"
          fill="#ef4444"
          opacity="0.1"
        />
        <ellipse cx="1432" cy="330" rx="215" ry="205" fill="url(#hatch)" opacity="0.8" />
        <ellipse cx="92" cy="985" rx="215" ry="135" fill="url(#hatch)" opacity="0.8" />
      </g>

      {/* ---------- exclusion: wadi buffer ---------- */}
      <path
        d="M 1150,-20 C 1052,120 950,222 828,300 C 700,382 558,420 428,472 C 298,524 150,562 -32,642"
        fill="none"
        stroke="#ef4444"
        strokeWidth="46"
        strokeLinecap="round"
        opacity="0.22"
        filter="url(#soft2)"
      />
      <path
        d="M 1150,-20 C 1052,120 950,222 828,300 C 700,382 558,420 428,472 C 298,524 150,562 -32,642"
        fill="none"
        stroke="#ef4444"
        strokeWidth="4"
        strokeDasharray="4 14"
        opacity="0.7"
      />

      {/* ---------- road network ---------- */}
      <path
        d="M -30,762 C 250,702 420,702 560,640 C 720,570 862,540 978,422 C 1058,342 1122,222 1162,40"
        fill="none"
        stroke="#05070d"
        strokeWidth="17"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M -30,762 C 250,702 420,702 560,640 C 720,570 862,540 978,422 C 1058,342 1122,222 1162,40"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray="30 20"
        style={{ animation: "dash-flow 1.6s linear infinite" }}
      />

      {/* ---------- transmission line ---------- */}
      <path
        d="M 296,-24 C 358,140 418,262 468,382 C 518,500 558,620 568,724"
        fill="none"
        stroke="#67e8f9"
        strokeWidth="5.5"
        strokeDasharray="9 13"
        opacity="0.95"
      />
      {[
        [330, 88],
        [388, 212],
        [446, 336],
        [502, 462],
        [548, 588],
        [566, 700],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="7" fill="#0e7490" stroke="#a5f3fc" strokeWidth="2.5" />
      ))}

      {/* ---------- candidate station markers ---------- */}
      {markers.map((m) => (
        <g key={m.s}>
          <circle cx={m.x} cy={m.y} r="30" fill={m.c} opacity="0.22" filter="url(#soft2)" />
          <circle cx={m.x} cy={m.y} r="17" fill={m.c} stroke="#05070d" strokeWidth="5" />
          <circle cx={m.x} cy={m.y} r="5.5" fill="#ffffff" />
          <g transform={`translate(${m.x + 26}, ${m.y - 40})`}>
            <rect width="46" height="25" rx="12.5" fill={m.c} />
            <text
              x="23"
              y="13"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="14"
              fontWeight="800"
              fill="#05070d"
              style={{ fontFamily: "Alexandria, sans-serif" }}
            >
              {m.s}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}

export default function Comparison() {
  const [pos, setPos] = useState(56);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(92, Math.max(8, p)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    update(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging.current) update(e.clientX);
  };
  const stop = () => {
    dragging.current = false;
  };

  return (
    <section id="compare" className="relative overflow-hidden py-24 md:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          index="٠٦"
          eyebrow="المقارنة التفاعلية"
          title="قبل وبعد:"
          accent="من صورة خام إلى خريطة قرار"
          desc="اسحب المقبض لتشاهد الفرق بين صورة القمر الصناعي الأصلية، وناتج النموذج بعد تطبيق التراكب الموزون وقناع الاستبعاد — حيث تظهر أحزمة الملاءمة والمواقع الستّة الفائزة."
        />

        <Reveal>
          <div
            ref={trackRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={stop}
            onPointerCancel={stop}
            onPointerLeave={stop}
            className="relative aspect-[3/2] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-[28px] border border-white/[0.09] shadow-[0_40px_100px_rgba(0,0,0,0.55)]"
          >
            {/* BEFORE */}
            <img
              src="/images/satellite-desert.jpg"
              alt="صورة قمر صناعي خام للصحراء الغربية"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              draggable={false}
            />

            {/* AFTER (clipped) */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <img
                src="/images/satellite-desert.jpg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute inset-0 h-full w-full object-cover brightness-[0.62] contrast-105 saturate-[0.72]"
                draggable={false}
              />
              <GisOverlay />
            </div>

            {/* labels */}
            <span className="pointer-events-none absolute right-5 top-5 rounded-full border border-white/15 bg-night-950/70 px-4 py-2 text-[12px] font-bold text-sand-200 backdrop-blur-md">
              قبل — صورة قمر صناعي خام
            </span>
            <span
              className="pointer-events-none absolute left-5 top-5 rounded-full border border-solar-400/40 bg-solar-400/90 px-4 py-2 text-[12px] font-black text-night-950 backdrop-blur-md transition-opacity duration-300"
              style={{ opacity: pos > 18 ? 1 : 0 }}
            >
              بعد — خريطة الملاءمة النهائية
            </span>

            {/* handle */}
            <div
              className="absolute inset-y-0 z-20"
              style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
            >
              <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-gradient-to-b from-solar-200 via-solar-400 to-solar-600 shadow-[0_0_24px_rgba(251,191,36,0.65)]" />
              <button
                type="button"
                role="slider"
                aria-label="مقارنة صورة القمر الصناعي بخريطة الملاءمة"
                aria-valuemin={8}
                aria-valuemax={92}
                aria-valuenow={Math.round(pos)}
                aria-valuetext={`عرض النتيجة المعالجة ${Math.round(pos)} بالمئة`}
                aria-orientation="horizontal"
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    setPos((p) => Math.max(8, p - 3));
                  }
                  if (e.key === "ArrowRight") {
                    e.preventDefault();
                    setPos((p) => Math.min(92, p + 3));
                  }
                }}
                className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-solar-300 bg-night-950/90 text-solar-300 shadow-[0_0_36px_rgba(251,191,36,0.5)] backdrop-blur-md transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-solar-300"
              >
                <ChevronsLeftRight className="h-6 w-6" />
              </button>
              <span className="tabular absolute left-1/2 top-8 -translate-x-1/2 rounded-full bg-night-950/85 px-3 py-1 text-[10.5px] font-bold text-solar-300 backdrop-blur-md">
                {Math.round(100 - pos)}%
              </span>
            </div>

            {/* north arrow + scale bar */}
            <div className="pointer-events-none absolute bottom-5 left-5 z-10 flex flex-col items-center gap-1.5">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-night-950/70 backdrop-blur-md">
                <ArrowUp className="h-4.5 w-4.5 text-solar-400" />
              </span>
              <span className="text-[10px] font-black tracking-widest text-sand-200">N</span>
              <div className="mt-2">
                <div className="flex h-1.5 w-28 overflow-hidden rounded-sm border border-white/50">
                  <span className="h-full w-1/2 bg-white/90" />
                  <span className="h-full w-1/2 bg-night-950/90" />
                </div>
                <div className="tabular mt-1 flex w-28 justify-between text-[9px] font-bold text-white/90">
                  <span>0</span>
                  <span>50 كم</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* legend */}
        <Reveal delay={0.12}>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3.5 rounded-3xl border border-white/[0.07] bg-night-900/70 px-7 py-5">
            <span className="flex items-center gap-2.5 text-[12px] font-bold text-sand-300">
              <span className="h-3.5 w-7 rounded-md bg-[#22c55e]/60 blur-[1px]" />
              ملاءمة مرتفعة
            </span>
            <span className="flex items-center gap-2.5 text-[12px] font-bold text-sand-300">
              <span className="h-3.5 w-7 rounded-md bg-[#f59e0b]/60 blur-[1px]" />
              ملاءمة متوسطة
            </span>
            <span className="flex items-center gap-2.5 text-[12px] font-bold text-sand-300">
              <span className="h-3.5 w-7 rounded-md [background:repeating-linear-gradient(45deg,rgba(239,68,68,0.5)_0_3px,transparent_3px_7px)]" />
              مناطق مستبعدة
            </span>
            <span className="flex items-center gap-2.5 text-[12px] font-bold text-sand-300">
              <span className="h-0.5 w-8 [background:repeating-linear-gradient(90deg,#fbbf24_0_8px,transparent_8px_13px)]" />
              شبكة الطرق
            </span>
            <span className="flex items-center gap-2.5 text-[12px] font-bold text-sand-300">
              <span className="h-0.5 w-8 [background:repeating-linear-gradient(90deg,#67e8f9_0_5px,transparent_5px_9px)]" />
              خطوط الكهرباء
            </span>
            <span className="flex items-center gap-2.5 text-[12px] font-bold text-sand-300">
              <span className="grid h-4 w-4 place-items-center rounded-full border-[3px] border-night-950 bg-suit-400 ring-1 ring-suit-400" />
              موقع مرشّح + درجته
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
