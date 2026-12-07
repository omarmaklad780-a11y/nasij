"use client";

import { FileText, Download } from "lucide-react";
import { Reveal, SectionHeader } from "./Shared";
import { useLocale } from "../LocaleProvider";
import type { Locale } from "../lib/translations";

/* The full course report lives in the repository at this path, so the
   download is served from the site's own domain. */
const REPORT_HREF = "/files/nasij-project-report.pdf";

interface ReportCopy {
  eyebrow: string;
  title: string;
  accent: string;
  desc: string;
  cardTitle: string;
  meta: string;
  action: string;
  hint: string;
}

const COPY: Record<Locale, ReportCopy> = {
  ar: {
    eyebrow: "التقرير الكامل",
    title: "التقرير",
    accent: "الكامل للمشروع",
    desc: "النسخة النهائية من تقرير مقرر النمذجة باستخدام نظم المعلومات الجغرافية: المنهجية، ومعايير التحليل، وتسلسل أدوات ModelBuilder، والنتائج النهائية — متاحة للتحميل بصيغة PDF.",
    cardTitle: "تقرير الملاءمة المكانية لمواقع الطاقة الشمسية",
    meta: "PDF · ١٢ صفحة · ١٫٩ ميجابايت",
    action: "تحميل التقرير",
    hint: "التقرير من إعداد فريق قسم الجيوماتكس، كلية الآداب، جامعة المنوفية، بإشراف الأستاذ الدكتور إسماعيل يوسف إسماعيل والمعيدة ياسمين فكري.",
  },
  en: {
    eyebrow: "Full report",
    title: "The complete",
    accent: "project report",
    desc: "The final report for the GIS modeling course: methodology, analysis criteria, the ModelBuilder workflow and the final results — available as a PDF download.",
    cardTitle: "Spatial suitability report for solar power sites",
    meta: "PDF · 12 pages · 1.9 MB",
    action: "Download the report",
    hint: "Prepared by the Geomatics team, Faculty of Arts, Menoufia University, under the supervision of Prof. Ismail Youssef Ismail and Yasmine Fikry.",
  },
  fr: {
    eyebrow: "Rapport complet",
    title: "Le rapport",
    accent: "complet du projet",
    desc: "Le rapport final du cours de modélisation SIG : méthodologie, critères d’analyse, enchaînement ModelBuilder et résultats finaux — disponible en téléchargement PDF.",
    cardTitle: "Rapport d’adéquation spatiale des sites solaires",
    meta: "PDF · 12 pages · 1,9 Mo",
    action: "Télécharger le rapport",
    hint: "Réalisé par l’équipe de géomatique, Faculté des Lettres, Université de Menoufia, sous la direction du Pr Ismail Youssef Ismail et de Yasmine Fikry.",
  },
  de: {
    eyebrow: "Vollständiger Bericht",
    title: "Der vollständige",
    accent: "Projektbericht",
    desc: "Der Abschlussbericht des GIS-Modellierungskurses: Methodik, Bewertungskriterien, der ModelBuilder-Ablauf und die Endergebnisse — als PDF zum Herunterladen.",
    cardTitle: "Bericht zur räumlichen Eignung von Solarstandorten",
    meta: "PDF · 12 Seiten · 1,9 MB",
    action: "Bericht herunterladen",
    hint: "Erstellt vom Geomatik-Team der Fakultät für Geisteswissenschaften der Universität Menoufia, unter Leitung von Prof. Ismail Youssef Ismail und Yasmine Fikry.",
  },
  zh: {
    eyebrow: "完整报告",
    title: "项目",
    accent: "完整报告",
    desc: "GIS 建模课程最终报告：研究方法、分析标准、ModelBuilder 流程与最终成果，可下载 PDF 版本。",
    cardTitle: "太阳能电站空间适宜性报告",
    meta: "PDF · 12 页 · 1.9 MB",
    action: "下载报告",
    hint: "由梅努菲亚大学文学院地理信息学团队编写，指导教师为 Ismail Youssef Ismail 教授与 Yasmine Fikry。",
  },
};

export default function Report() {
  const { locale } = useLocale();
  const copy = COPY[locale] ?? COPY.ar;

  return (
    <section id="report" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent" />
      <span
        aria-hidden
        className="text-outline pointer-events-none absolute -bottom-10 start-0 select-none whitespace-nowrap font-display text-[11vw] font-black leading-none"
      >
        {copy.eyebrow}
      </span>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          index="٠٨"
          eyebrow={copy.eyebrow}
          title={copy.title}
          accent={copy.accent}
          desc={copy.desc}
        />

        <Reveal>
          <div className="mx-auto max-w-3xl rounded-3xl border border-white/[0.08] bg-night-900/70 p-6 transition-colors hover:border-solar-400/30 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-solar-400/25 bg-solar-400/10">
                  <FileText className="h-7 w-7 text-solar-400" strokeWidth={1.6} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-base font-extrabold leading-7 text-sand-100 sm:text-lg">
                    {copy.cardTitle}
                  </p>
                  <p className="mt-1 text-[12px] font-semibold tracking-wide text-sand-500">{copy.meta}</p>
                </div>
              </div>

              <a
                href={REPORT_HREF}
                download
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-solar-400 px-6 py-3 text-[13.5px] font-extrabold text-night-950 transition-colors hover:bg-solar-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-300"
              >
                <Download className="h-4 w-4" strokeWidth={2.2} />
                {copy.action}
              </a>
            </div>

            <p className="mt-5 border-t border-white/[0.07] pt-5 text-[12.5px] leading-7 text-sand-400">
              {copy.hint}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
