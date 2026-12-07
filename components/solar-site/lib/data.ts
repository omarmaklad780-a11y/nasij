import type { LucideIcon } from "lucide-react";
import {
  Sun,
  Waypoints,
  Zap,
  Wind,
  Mountain,
  Leaf,
  Database,
  Crop,
  Ruler,
  SlidersHorizontal,
  ShieldOff,
  Scale,
  MapPin,
} from "lucide-react";

/* ---------------- candidate sites (single source of truth) ---------------- */
/** Number of candidate sites on the final suitability map. Every place that
 *  mentions the candidate count reads this constant. */
export const CANDIDATE_SITE_COUNT = 18;

/* ---------------- stations ---------------- */
export type Tier = "ممتازة" | "جيدة جداً" | "جيدة";

export interface Station {
  id: number;
  name: string;
  short: string;
  lat: number;
  lng: number;
  score: number;
  tier: Tier;
  irradiance: string; // kWh/m2/year
  slope: string;
  roadKm: number;
  gridKm: number;
  note: string;
}

export const STATIONS: Station[] = [
  {
    id: 1,
    name: "محطة الواحات الخارجة",
    short: "الخارجة",
    lat: 25.4514,
    lng: 30.5464,
    score: 92,
    tier: "ممتازة",
    irradiance: "2,920",
    slope: "1.8°",
    roadKm: 3.2,
    gridKm: 5.6,
    note: "أعلى درجة ملاءمة — سطح مستوٍ وإشعاع استثنائي وقرب مباشر من شبكة الربط.",
  },
  {
    id: 2,
    name: "محطة الداخلة – موط",
    short: "الداخلة",
    lat: 25.505,
    lng: 29.012,
    score: 88,
    tier: "ممتازة",
    irradiance: "2,890",
    slope: "2.2°",
    roadKm: 4.8,
    gridKm: 7.1,
    note: "هضبة مستقرة بعيدة عن الكثبان مع محور طرق قائم يخدم الواحة.",
  },
  {
    id: 3,
    name: "محطة الفرافرة الجديدة",
    short: "الفرافرة",
    lat: 27.057,
    lng: 27.973,
    score: 85,
    tier: "جيدة جداً",
    irradiance: "2,810",
    slope: "2.6°",
    roadKm: 6.4,
    gridKm: 9.8,
    note: "تربة صلبة مستوية وتدرج إشعاعي مرتفع على طول محور الفرافرة – ديروط.",
  },
  {
    id: 4,
    name: "محطة سيوة الشرقية",
    short: "سيوة",
    lat: 29.32,
    lng: 25.92,
    score: 81,
    tier: "جيدة جداً",
    irradiance: "2,740",
    slope: "1.4°",
    roadKm: 8.9,
    gridKm: 12.3,
    note: "انحدار شبه منعدم شرق الواحة مع مراعاة حدود محمية سيوة بالكامل.",
  },
  {
    id: 5,
    name: "محطة الواحات البحرية",
    short: "البحرية",
    lat: 28.352,
    lng: 28.863,
    score: 78,
    tier: "جيدة",
    irradiance: "2,690",
    slope: "3.1°",
    roadKm: 5.2,
    gridKm: 14.7,
    note: "موقع متوازن قريب من طريق القاهرة – الواحات، بعد أكبر نسبياً عن الشبكة.",
  },
  {
    id: 6,
    name: "محطة جنوب أسيوط الصحراوية",
    short: "جنوب أسيوط",
    lat: 26.71,
    lng: 31.35,
    score: 74,
    tier: "جيدة",
    irradiance: "2,660",
    slope: "3.4°",
    roadKm: 2.4,
    gridKm: 4.1,
    note: "الأقرب للشبكة القومية ولوادي النيل — بوابة ربط شرقية للصحراء الغربية.",
  },
];

export const TIER_COLOR: Record<Tier, string> = {
  ممتازة: "#34d399",
  "جيدة جداً": "#a3e635",
  جيدة: "#fbbf24",
};

/* ---------------- criteria ---------------- */
export interface Factor {
  icon: LucideIcon;
  title: string;
  desc: string;
  weight?: number;
  tag: string;
  /** true when the asterisk in the weight label is explained by the footnote */
  footnote?: boolean;
}

export const POSITIVE_FACTORS: Factor[] = [
  {
    icon: Sun,
    title: "الإشعاع الشمسي",
    desc: "كلّما زادت كمية الإشعاع السنوي الساقط، زادت إنتاجية المحطة؛ وتسجّل المناطق الجنوبية من الصحراء الغربية أعلى القيم عالمياً.",
    weight: 40,
    tag: "عامل المناخ",
  },
  {
    icon: Waypoints,
    title: "القرب من شبكة الطرق",
    desc: "تسهيل نقل المعدّات والألواح أثناء الإنشاء، وضمان وصول فرق الصيانة الدورية بأقل تكلفة تشغيلية.",
    weight: 15,
    tag: "عامل لوجستي",
  },
  {
    icon: Zap,
    title: "القرب من خطوط نقل الكهرباء",
    desc: "ربط الطاقة المنتجة بالشبكة القومية مباشرة دون مدّ كابلات باهظة التكلفة لمسافات طويلة.",
    weight: 15,
    tag: "عامل اقتصادي",
  },
];

export const EXCLUSION_FACTORS: Factor[] = [
  {
    icon: Wind,
    title: "الكثبان الرملية المتحركة",
    desc: "استبعاد بحار الرمال والكثبان النشطة لتفادي دفن الألواح أو تدمير القواعد والإنشاءات.",
    tag: "مانع جيومورفولوجي",
  },
  {
    icon: Mountain,
    title: "الميل والانحدار الحاد",
    desc: "حذف كل المنحدرات التي تتجاوز 8° والكتل الجبلية لضمان استقرار القواعد وسهولة التسوية.",
    weight: 20,
    tag: "مانع طبوغرافي",
    footnote: true,
  },
  {
    icon: Leaf,
    title: "المحميات الطبيعية والأراضي الزراعية",
    desc: "حماية البيئة الطبيعية وعدم التعارض مع المحميات المُعلنة أو رقعة الاستصلاح الزراعي.",
    weight: 10,
    tag: "مانع بيئي",
  },
];

/* ---------------- weighted overlay ---------------- */
export interface WeightSlice {
  label: string;
  value: number;
  color: string;
}

export const WEIGHTS: WeightSlice[] = [
  { label: "الإشعاع الشمسي", value: 40, color: "#fbbf24" },
  { label: "الميل والانحدار", value: 20, color: "#c9b891" },
  { label: "القرب من الطرق", value: 15, color: "#fb923c" },
  { label: "القرب من شبكة الكهرباء", value: 15, color: "#fde047" },
  { label: "القيود البيئية", value: 10, color: "#34d399" },
];

/* ---------------- model builder ---------------- */
export interface ModelStep {
  icon: LucideIcon;
  title: string;
  desc: string;
  tools: string[];
  star?: boolean;
  result?: string;
}

export const MODEL_STEPS: ModelStep[] = [
  {
    icon: Database,
    title: "طبقات الدخل",
    desc: "تجميع ستّ طبقات مكانية: خريطة الإشعاع الشمسي، النموذج الرقمي للارتفاعات DEM، شبكة الطرق، خطوط نقل الكهرباء، الكثبان الرملية، وحدود المحميات والأراضي الزراعية.",
    tools: ["Raster & Vector Layers"],
  },
  {
    icon: Crop,
    title: "توحيد الإسقاط والاقتصاص",
    desc: "تحويل جميع الطبقات إلى إسقاط UTM Zone 36N الموحّد، واقتصاصها على الحدود الإدارية لنطاق الدراسة في الصحراء الغربية.",
    tools: ["Project Raster", "Clip"],
  },
  {
    icon: Ruler,
    title: "تحليل المسافة",
    desc: "حساب المسافة الإقليدية من الطرق الرئيسية وخطوط الكهرباء، وإنشاء نطاقات Buffer متدرجة تعكس كلفة الوصول والربط.",
    tools: ["Euclidean Distance", "Buffer"],
  },
  {
    icon: SlidersHorizontal,
    title: "إعادة التصنيف",
    desc: "تحويل قيم كل طبقة إلى مقياس ملاءمة موحّد من 1 إلى 5، حيث 5 تعني الأعلى ملاءمة و1 تعني الأقل، لتصبح الطبقات قابلة للدمج.",
    tools: ["Reclassify"],
  },
  {
    icon: ShieldOff,
    title: "قناع الاستبعاد",
    desc: "دمج الكثبان المتحركة والمنحدرات فوق 8° والمحميات والمجاري المائية في قناع واحد يستبعد المناطق المحظورة من أي حساب لاحق.",
    tools: ["Raster Calculator", "Set Null"],
  },
  {
    icon: Scale,
    title: "التراكب الموزون",
    desc: "الأداة المحورية في النموذج: دمج الطبقات المعاد تصنيفها بالأوزان النسبية المعتمدة بأسلوب التحليل الهرمي AHP لإنتاج خريطة الملاءمة الخام.",
    tools: ["Weighted Overlay"],
    star: true,
  },
  {
    icon: MapPin,
    title: "الترشيح النهائي",
    desc: "تطبيق قناع الاستبعاد على خريطة الملاءمة، ثم استخراج أفضل المواقع وتحويلها إلى طبقة نقاط بإحداثيات دقيقة جاهزة للدراسة الميدانية.",
    tools: ["Extract by Mask", "Raster to Point"],
    result: `${CANDIDATE_SITE_COUNT} موقعًا`,
  },
];

/* ---------------- data sources ---------------- */
export interface DataSource {
  name: string;
  nameEn: string;
  provider: string;
  resolution: string;
  desc: string;
  color: string;
}

export const DATA_SOURCES: DataSource[] = [
  {
    name: "النموذج الرقمي للارتفاعات",
    nameEn: "SRTM DEM",
    provider: "NASA / USGS",
    resolution: "30 م",
    desc: "استُخدم لاشتقاق طبقتَي الانحدار (Slope) والتوجّه (Aspect) اللتين تحدّدان صلاحية السطح هندسياً.",
    color: "#fb923c",
  },
  {
    name: "الإشعاع الشمسي العالمي GHI",
    nameEn: "Global Solar Atlas",
    provider: "World Bank / Solargis",
    resolution: "1 كم",
    desc: "خريطة الإشعاع الأفقي الكلي السنوي (GHI) — المصدر الرئيسي لعامل الإشعاع الذي يحمل وزن 40% في التراكب.",
    color: "#fbbf24",
  },
  {
    name: "شبكة الطرق",
    nameEn: "OpenStreetMap Roads",
    provider: "OpenStreetMap Contributors",
    resolution: "متجه",
    desc: "شبكة الطرق الرئيسية والثانوية لمصر — أساس حساب المسافة الإقليدية من أي خلية رقعية لأقرب طريق.",
    color: "#34d399",
  },
  {
    name: "استعمالات الأراضي",
    nameEn: "ESA WorldCover 2021",
    provider: "ESA / Copernicus",
    resolution: "10 م",
    desc: "تغطية أرضية دقيقة 10 م — تُحدّد المناطق العمرانية والأراضي الزراعية والمحميات الطبيعية المُستبعدة من التحليل.",
    color: "#a3e635",
  },
];

/* ---------------- team ---------------- */
export interface Member {
  name: string;
  role?: string;
}

export const TEAM: Member[] = [
  { name: "عمر عبده فوزى مقلد", role: "قائد الفريق" },
  { name: "محمد ياسر ايوب" },
  { name: "أحمد السيد عبداللطيف" },
  { name: "محمود عمرو زناتى" },
  { name: "ابراهيم محمد ابراهيم محمد" },
];
