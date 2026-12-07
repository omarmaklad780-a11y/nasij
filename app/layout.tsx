import { Analytics } from "@vercel/analytics/next";
import { cookies } from "next/headers";
import type { Metadata, Viewport } from "next";
import { LocaleProvider } from "@/components/solar-site/LocaleProvider";
import {
  LOCALE_COOKIE,
  normalizeLocale,
  translate,
  type Locale,
} from "@/components/solar-site/lib/translations";
import "./globals.css";

/* The production URL, unchanged: Omar's banner QR code points here. */
const SITE_URL = "https://nasij-three.vercel.app";

const OG_LOCALES: Record<Locale, string> = {
  ar: "ar_EG",
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
  zh: "zh_CN",
};

const SITE_TITLE = "الملاءمة المكانية لمواقع الطاقة الشمسية";
const SITE_DESCRIPTION =
  "تحليل جغرافي تفاعلي لاختيار المواقع الأنسب لمحطات الطاقة الشمسية في الصحراء الغربية بمصر.";
const OG_IMAGE_ALT =
  "غلاف المشروع — الملاءمة المكانية لمحطات الطاقة الشمسية في الصحراء الغربية";

export async function generateMetadata(): Promise<Metadata> {
  const locale = normalizeLocale((await cookies()).get(LOCALE_COOKIE)?.value);
  const title = translate(locale, SITE_TITLE);
  const description = translate(locale, SITE_DESCRIPTION);
  const imageAlt = translate(locale, OG_IMAGE_ALT);
  const alternateLocale = (Object.keys(OG_LOCALES) as Locale[])
    .filter((code) => code !== locale)
    .map((code) => OG_LOCALES[code]);

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: translate(locale, "تحليل الملاءمة الشمسية"),
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/`,
      siteName: translate(locale, "شمس الصحراء"),
      title,
      description,
      locale: OG_LOCALES[locale],
      alternateLocale,
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: imageAlt }],
    },
    icons: {
      icon: [
        {
          url: "/icon-light-32x32.png",
          media: "(prefers-color-scheme: light)",
        },
        {
          url: "/icon-dark-32x32.png",
          media: "(prefers-color-scheme: dark)",
        },
        {
          url: "/icon.svg",
          type: "image/svg+xml",
        },
      ],
      apple: "/apple-icon.png",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#05070d",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = normalizeLocale((await cookies()).get(LOCALE_COOKIE)?.value);
  const direction = locale === "ar" ? "rtl" : "ltr";

  /* Only the weights the page actually uses, and the Chinese face only for zh. */
  const families = [
    "family=Alexandria:wght@400;700;800;900",
    "family=IBM+Plex+Sans+Arabic:wght@400;600;700",
  ];
  if (locale === "zh") families.push("family=Noto+Sans+SC:wght@400;700");
  const fontHref = `https://fonts.googleapis.com/css2?${families.join("&")}&display=swap`;

  return (
    <html lang={locale} dir={direction}>
      <head>
        {/* Marks that JavaScript is available, so the decorative headline
            reveal only applies when it can actually run. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link href={fontHref} rel="stylesheet" />
      </head>
      <body className="antialiased">
        <LocaleProvider initialLocale={locale}>{children}</LocaleProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
