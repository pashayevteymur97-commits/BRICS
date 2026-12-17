import type { Metadata } from "next";
import { defaultLocale, locales, ogLocales, type Locale } from "@/i18n/config";
import { site } from "@/data/site";

/** Builds an absolute URL for a locale and a path such as "/portfolio". */
export function localeUrl(locale: Locale, path = "") {
  return `${site.url}/${locale}${path === "/" ? "" : path}`;
}

/** Same page in every language, plus x-default, for hreflang tags. */
export function languageAlternates(path = "") {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = localeUrl(l, path);
  languages["x-default"] = localeUrl(defaultLocale, path);
  return languages;
}

type PageMeta = {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: { url: string; alt: string };
};

export function pageMetadata({ locale, path, title, description, image }: PageMeta): Metadata {
  const url = localeUrl(locale, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      // Without an explicit image, the opengraph-image.tsx file of the route is used.
      ...(image ? { images: [{ url: image.url, alt: image.alt }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image.url] } : {}),
    },
  };
}
