import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { projects } from "@/data/projects";
import { languageAlternates, localeUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/portfolio", "/services", "/contact", "/privacy", ...projects.map((p) => `/portfolio/${p.slug}`)];

  return pages.flatMap((path) =>
    locales.map((locale) => ({
      url: localeUrl(locale, path),
      changeFrequency: path.startsWith("/portfolio/") ? ("yearly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : path.startsWith("/portfolio/") ? 0.6 : 0.8,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
