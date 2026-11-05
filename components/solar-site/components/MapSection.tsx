import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import proj4 from "proj4";
import { Reveal, SectionHeader } from "./Shared";
import { cn } from "../utils/cn";

/* ─────────────────────────────────────────────────────────────────
   EPSG:32636 (UTM Zone 36N) → WGS84 projection definition
───────────────────────────────────────────────────────────────── */
proj4.defs(
  "EPSG:32636",
  "+proj=utm +zone=36 +datum=WGS84 +units=m +no_defs +type=crs"
);

/** Convert UTM 36N [easting, northing] → WGS84 [lat, lng] */
function utmToLatLng(easting: number, northing: number): [number, number] {
  const [lng, lat] = proj4("EPSG:32636", "EPSG:4326", [easting, northing]);
  return [lat, lng];
}

/* ─────────────────────────────────────────────────────────────────
   REAL PROJECT SITES — UTM 36N coordinates from ArcGIS Pro model
   These are the actual high-suitability sites output from
   Weighted Overlay analysis (Weighted_RC_A1)
───────────────────────────────────────────────────────────────── */
interface SiteData {
  id: number;
  name: string;
  utmE: number;    // Easting  (EPSG:32636)
  utmN: number;    // Northing (EPSG:32636)
  score: number;   // suitability score 1–100
  area?: string;   // estimated area
  ghi?: string;    // GHI kWh/m²/year
  slope?: string;
  note: string;
}

const SITES: SiteData[] = [
  {
    id: 1,
    name: "موقع شمال الخارجة",
    utmE: 531500,
    utmN: 2815000,
    score: 95,
    area: "42 كم²",
    ghi: "2,920",
    slope: "1.2°",
    note: "أعلى درجة ملاءمة — سطح مستوٍ وإشعاع استثنائي وقرب مباشر من شبكة الربط القومية.",
  },
  {
    id: 2,
    name: "موقع غرب الداخلة",
    utmE: 365000,
    utmN: 2820000,
    score: 91,
    area: "38 كم²",
    ghi: "2,890",
    slope: "1.8°",
    note: "هضبة مستقرة بعيدة عن الكثبان مع محور طرق قائم يخدم واحة الداخلة.",
  },
  {
    id: 3,
    name: "موقع الفرافرة الجنوبي",
    utmE: 289000,
    utmN: 2995000,
    score: 87,
    area: "35 كم²",
    ghi: "2,810",
    slope: "2.1°",
    note: "تربة صلبة مستوية وتدرج إشعاعي مرتفع على طول محور الفرافرة – ديروط.",
  },
  {
    id: 4,
    name: "موقع شرق سيوة",
    utmE: 216000,
    utmN: 3248000,
    score: 83,
    area: "29 كم²",
    ghi: "2,740",
    slope: "1.4°",
    note: "انحدار شبه منعدم شرق واحة سيوة مع مراعاة حدود المحمية بالكامل.",
  },
  {
    id: 5,
    name: "موقع البحرية الغربي",
    utmE: 300000,
    utmN: 3135000,
    score: 80,
    area: "31 كم²",
    ghi: "2,690",
    slope: "2.8°",
    note: "موقع متوازن قريب من طريق القاهرة – الواحات.",
  },
  {
    id: 6,
    name: "موقع جنوب أسيوط الصحراوي",
    utmE: 610000,
    utmN: 2955000,
    score: 76,
    area: "24 كم²",
    ghi: "2,660",
    slope: "3.2°",
    note: "الأقرب للشبكة القومية ووادي النيل — بوابة ربط شرقية للصحراء الغربية.",
  },
];

/* ── Convert all sites to WGS84 ── */
const SITES_WGS84 = SITES.map((s) => {
  const [lat, lng] = utmToLatLng(s.utmE, s.utmN);
  return { ...s, lat, lng };
});

/* ── Study area boundary (WGS84) ── */
const STUDY_AREA: [number, number][] = [
  [31.2, 30.9], [30.9, 29.4], [29.9, 27.2], [29.7, 25.2],
  [28.6, 24.6], [27.2, 27.4], [25.7, 28.8], [24.6, 28.7],
  [23.7, 29.5], [22.3, 29.3], [22.1, 30.6], [25.4, 31.15],
  [27.6, 30.85], [29.3, 30.75],
];

const CENTER: [number, number] = [27.0, 28.5];

/* ── Popup HTML builder ── */
function popupHtml(s: (typeof SITES_WGS84)[0]) {
  return `
    <div class="stp">
      <div class="stp-head">
        <div>
          <div class="stp-name">${s.name}</div>
          <div class="stp-coords">${s.lat.toFixed(4)}° N · ${s.lng.toFixed(4)}° E</div>
          <div class="stp-coords" style="color:#f59e0b">UTM 36N: ${s.utmE.toLocaleString()} E · ${s.utmN.toLocaleString()} N</div>
        </div>
        <span class="stp-badge" style="background:#e67e22">ملاءمة عالية</span>
      </div>
      <div class="stp-score-row"><span>درجة الملاءمة</span><b>${s.score} / 100</b></div>
      <div class="stp-bar"><i style="width:${s.score}%"></i></div>
      <div class="stp-grid">
        <div class="stp-cell"><span>الإشعاع السنوي GHI</span><b>${s.ghi || "—"} ك.و.س/م²</b></div>
        <div class="stp-cell"><span>متوسط الانحدار</span><b>${s.slope || "—"}</b></div>
        <div class="stp-cell"><span>المساحة التقديرية</span><b>${s.area || "—"}</b></div>
        <div class="stp-cell"><span>تصنيف الملاءمة</span><b style="color:#e67e22">عالية جداً</b></div>
      </div>
      <p style="margin-top:10px;font-size:11.5px;line-height:1.7;color:#9aa4b8">${s.note}</p>
    </div>`;
}

/* ── Custom marker icon ── */
function makeIcon(score: number) {
  return L.divIcon({
    className: "",
    html: `
      <div class="station-marker" style="--mk:#e67e22">
        <span class="ping"></span>
        <span class="tag">${score}</span>
        <span class="core"></span>
      </div>`,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
  });
}

/* ─────────────────────────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────────────────────────── */
export default function MapSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: CENTER,
      zoom: 6,
      minZoom: 5,
      maxZoom: 15,
      scrollWheelZoom: false,
      zoomControl: false,
      attributionControl: false,
    });
    mapRef.current = map;

    /* ── tile layers ── */
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 19 }
    ).addTo(map);

    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      { opacity: 0.85, maxZoom: 19 }
    ).addTo(map);

    L.control.attribution({ position: "bottomleft", prefix: false })
      .addAttribution("Esri, Maxar, Earthstar Geographics")
      .addTo(map);
    L.control.zoom({ position: "topleft" }).addTo(map);
    L.control.scale({ imperial: false, position: "bottomleft" }).addTo(map);

    /* ── study area boundary ── */
    L.polygon(STUDY_AREA, {
      color: "#fbbf24",
      weight: 2,
      dashArray: "10 12",
      opacity: 0.75,
      fillColor: "#f59e0b",
      fillOpacity: 0.05,
    })
      .addTo(map)
      .bindTooltip("نطاق الدراسة — الصحراء الغربية", {
        sticky: true,
        className: "station-tip",
      });

    /* ── markers from UTM→WGS84 ── */
    SITES_WGS84.forEach((s) => {
      L.marker([s.lat, s.lng], { icon: makeIcon(s.score) })
        .bindTooltip(s.name, {
          direction: "top",
          offset: [0, -26],
          className: "station-tip",
        })
        .bindPopup(popupHtml(s), {
          maxWidth: 320,
          closeButton: true,
          autoPanPadding: L.point(40, 90),
        })
        .addTo(map);
    });

    /* ── enable scroll after interaction ── */
    const interact = () => {
      map.scrollWheelZoom.enable();
      setInteracted(true);
    };
    map.once("click", interact);
    map.once("dragstart", interact);

    setTimeout(() => map.invalidateSize(), 250);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  const flyTo = (s: (typeof SITES_WGS84)[0]) => {
    const map = mapRef.current;
    if (!map) return;
    if (selected === s.id) {
      setSelected(null);
      map.closePopup();
      map.flyTo(CENTER, 6, { duration: 1.4 });
      return;
    }
    setSelected(s.id);
    setInteracted(true);
    map.flyTo([s.lat, s.lng], 10, { duration: 1.5 });
  };

  return (
    <section id="map" className="relative overflow-hidden py-24 md:py-36">
      <div className="bg-grain absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          index="٠٥"
          eyebrow="الخريطة التفاعلية"
          title="مواقع المشروع الحقيقية"
          accent="بإحداثيات UTM 36N"
          desc="نتائج نموذج الملائمة المكانية الناتج من ArcGIS Pro — يتم تحويل الإحداثيات تلقائياً وبدقة من EPSG:32636 (UTM Zone 36N) إلى الخريطة التفاعلية."
        />

        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] border border-white/[0.09] shadow-[0_40px_100px_rgba(0,0,0,0.55)]">

            {/* ── Info Panel (top-right) ── */}
            <div className="absolute right-4 top-4 z-[500] hidden max-w-[340px] rounded-2xl border border-white/10 bg-night-950/90 p-5 backdrop-blur-xl sm:block">
              <h3 className="mb-2 border-b border-solar-400/30 pb-2 font-display text-[15px] font-extrabold text-sand-100">
                مواقع مشروع الطاقة الشمسية
              </h3>
              <p className="text-[12px] leading-6 text-sand-400">
                عرض نتائج نموذج الملائمة المكانية الناتج من ArcGIS Pro بالصحراء الغربية.
                يتم تحويل الإحداثيات تلقائياً من{" "}
                <span className="font-bold text-solar-300">EPSG:32636</span>
                {" (UTM Zone 36N) "}
                إلى الخريطة التفاعلية.
              </p>
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-solar-400/20 bg-solar-400/[0.06] px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-solar-400 shadow-[0_0_8px_#fbbf24]" />
                <span className="text-[11px] font-bold text-solar-300">
                  Proj4 EPSG:32636 → WGS84 (تحويل مباشر)
                </span>
              </div>
            </div>

            {/* ── Map container ── */}
            <div ref={containerRef} className="h-[550px] w-full sm:h-[620px]" />

            {/* ── Zoom hint ── */}
            <div
              className={cn(
                "zoom-hint pointer-events-none absolute inset-0 z-[499] grid place-items-center bg-night-950/45",
                interacted && "invisible opacity-0"
              )}
            >
              <div className="glass flex items-center gap-3 rounded-full px-6 py-3.5 text-[13px] font-bold text-sand-100">
                <span className="h-2 w-2 animate-ping rounded-full bg-solar-400" />
                انقر على الخريطة لتفعيل التكبير والسحب
              </div>
            </div>

            {/* ── Legend (bottom-left) ── */}
            <div className="absolute bottom-5 left-4 z-[500] rounded-2xl border border-white/10 bg-night-950/85 p-4 backdrop-blur-xl">
              <p className="mb-3 text-[11px] font-bold tracking-wide text-sand-300">
                إسطورة الخريطة
              </p>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5 text-[11px] font-semibold text-sand-300">
                  <span className="h-3.5 w-3.5 rounded-sm border border-[#d35400] bg-[#e67e22] shadow-[0_0_6px_#e67e22]" />
                  مواقع ملائمة عالية جداً
                </div>
                <div className="flex items-center gap-2.5 text-[11px] font-semibold text-sand-300">
                  <span className="h-3.5 w-3.5 rounded-sm border border-[#d4a017] bg-[#fbbf24]/30" style={{ borderStyle: "dashed" }} />
                  نطاق الدراسة (الصحراء الغربية)
                </div>
              </div>
              <div className="mt-3 border-t border-white/[0.07] pt-2.5">
                <span className="tabular text-[10px] font-semibold text-sand-500">
                  الإسقاط: UTM Zone 36N (EPSG:32636)
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ── Site cards ── */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SITES_WGS84.map((s, i) => (
            <Reveal key={s.id} delay={0.05 * i}>
              <button
                onClick={() => flyTo(s)}
                className={cn(
                  "group relative w-full overflow-hidden rounded-3xl border p-5 text-start transition-all duration-500",
                  selected === s.id
                    ? "border-[#e67e22]/50 bg-[#e67e22]/[0.08] shadow-[0_0_40px_rgba(230,126,34,0.15)]"
                    : "border-white/[0.07] bg-night-900/70 hover:-translate-y-1 hover:border-white/[0.16]"
                )}
              >
                {/* header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="relative grid h-10 w-10 place-items-center rounded-full bg-[#e67e22]/15">
                      <span className="h-3.5 w-3.5 rounded-full bg-[#e67e22] shadow-[0_0_10px_#e67e22]" />
                    </span>
                    <div>
                      <h3 className="font-display text-[15px] font-bold text-sand-100">{s.name}</h3>
                      <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                        <p className="tabular text-[10px] text-sand-500" dir="ltr">
                          {s.lat.toFixed(4)}° N · {s.lng.toFixed(4)}° E
                        </p>
                        <p className="tabular text-[10px] text-[#e67e22]/70" dir="ltr">
                          UTM: {s.utmE.toLocaleString()} E · {s.utmN.toLocaleString()} N
                        </p>
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#e67e22] px-3 py-1 text-[10.5px] font-bold text-night-950">
                    {s.score}
                  </span>
                </div>

                {/* stats */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    { label: "GHI", value: s.ghi || "—" },
                    { label: "انحدار", value: s.slope || "—" },
                    { label: "مساحة", value: s.area || "—" },
                  ].map((st) => (
                    <div
                      key={st.label}
                      className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-2 text-center"
                    >
                      <span className="block text-[9px] font-semibold text-sand-500">{st.label}</span>
                      <span className="tabular block text-[12px] font-bold text-sand-100">{st.value}</span>
                    </div>
                  ))}
                </div>

                {/* note */}
                <p className="mt-3 text-[11.5px] leading-6 text-sand-400">{s.note}</p>

                {/* bottom row */}
                <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-3">
                  <span className="text-[10px] font-semibold text-sand-500">
                    EPSG:32636 → WGS84
                  </span>
                  <span
                    className={cn(
                      "text-[11px] font-bold transition-colors",
                      selected === s.id ? "text-[#e67e22]" : "text-sand-500 group-hover:text-[#e67e22]"
                    )}
                  >
                    {selected === s.id ? "← العودة" : "التوجّه للموقع →"}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
