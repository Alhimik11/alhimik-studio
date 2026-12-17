import type { Metadata } from "next";
import { Sora, Space_Mono, Unbounded } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { AppProviders } from "@/components/providers/AppProviders";
import { CONTACTS, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["700", "900"],
  variable: "--font-unbounded",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_TITLE} | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "рекламный ролик ЖК",
    "AI-видео для застройщика",
    "3D-ролик инвестпроекта",
    "архитектурная визуализация Хабаровск",
    "3D-визуализация Дальний Восток",
    "VR-тренажёр",
    "BIM-проектирование",
    "нейросети видео для бизнеса",
  ],
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: `${SITE_NAME} — ${SITE_TITLE}`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "ru_RU",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
};

// Разметка организации: по ней поисковики и ИИ-ассистенты связывают сайт, город и контакты студии.
const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: ["Alhimik Studio", "Студия ALHIMIK", "Алхимик Студио"],
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/logo.png`,
  description: SITE_DESCRIPTION,
  email: CONTACTS.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Хабаровск",
    addressRegion: "Хабаровский край",
    addressCountry: "RU",
  },
  areaServed: [
    { "@type": "City", name: "Хабаровск" },
    { "@type": "City", name: "Владивосток" },
    { "@type": "City", name: "Благовещенск" },
    { "@type": "AdministrativeArea", name: "Дальний Восток" },
    { "@type": "Country", name: "Россия" },
  ],
  knowsLanguage: ["ru", "en", "zh"],
  sameAs: [CONTACTS.telegram],
  makesOffer: [
    "Рекламные AI-ролики для жилых комплексов",
    "3D-ролики инвестпроектов до начала стройки",
    "Архитектурная визуализация",
    "VR-тренажёры для промышленности",
    "AR-презентации продуктов",
    "BIM-проектирование",
  ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`${sora.variable} ${spaceMono.variable} ${unbounded.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD).replace(/</g, "\\u003c") }}
        />
        <AppProviders>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[101] focus:rounded-xl focus:border focus:border-cyan-300/50 focus:bg-surface focus:px-5 focus:py-3 focus:text-sm focus:uppercase focus:tracking-[0.2em] focus:text-cyan-200"
          >
            Перейти к содержимому
          </a>
          <Header />
          <main id="main-content" className="min-h-screen overflow-x-clip pb-28">
            {children}
          </main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
