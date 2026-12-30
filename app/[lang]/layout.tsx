import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { sans } from "@/lib/fonts";
import { Intro } from "@/components/Intro";
import { AnimatedFavicon } from "@/components/AnimatedFavicon";

// Runs before first paint: marks that JS works, and plays the intro once per visit
// (skipped for people who prefer reduced motion).
const introScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(!sessionStorage.getItem('brics-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-on');sessionStorage.setItem('brics-intro','1');setTimeout(function(){d.classList.remove('intro-on')},4800)}}catch(e){}})()`;
import { site, instagramUrl } from "@/data/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { RevealObserver } from "@/components/RevealObserver";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: `${dict.meta.homeTitle} | ${site.shortName}`, template: `%s | ${site.shortName}` },
    description: dict.meta.homeDescription,
    applicationName: site.name,
    formatDetection: { telephone: false, address: false, date: false, email: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#f6f3ee",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: dict.meta.homeDescription,
    url: `${site.url}/${lang}`,
    image: `${site.url}/images/hero.jpg`,
    telephone: site.phone,
    email: site.email || undefined,
    priceRange: site.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street || undefined,
      addressLocality: site.address.cityEn,
      postalCode: site.address.postalCode || undefined,
      addressCountry: site.address.country,
    },
    geo: site.geo ? { "@type": "GeoCoordinates", ...site.geo } : undefined,
    openingHours: site.openingHours.length ? site.openingHours : undefined,
    sameAs: [instagramUrl],
    areaServed: "Baku",
    knowsLanguage: ["az", "en", "ru"],
  };

  return (
    <html lang={lang} className={sans.variable} suppressHydrationWarning>
      <head>
        {/* Enables scroll animations only when JavaScript runs. */}
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Intro />
        <AnimatedFavicon />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
        >
          {dict.nav.skipToContent}
        </a>
        <Header locale={lang} dict={dict} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={lang} dict={dict} />
        <WhatsAppButton label={dict.common.whatsapp} callLabel={dict.estimate.call} />
        <RevealObserver />
        <JsonLd data={localBusiness} />
      </body>
    </html>
  );
}
