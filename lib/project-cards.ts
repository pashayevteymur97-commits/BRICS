import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Project, ProjectImage } from "@/data/projects";
import type { ProjectCardData } from "@/components/ProjectCard";
import { imageProps } from "./images";

export function localizedImage(image: ProjectImage, locale: Locale) {
  return { ...imageProps(image.src), alt: image.alt[locale] };
}

export function toCard(project: Project, locale: Locale, dict: Dictionary): ProjectCardData {
  return {
    slug: project.slug,
    href: `/${locale}/portfolio/${project.slug}`,
    title: project.title[locale],
    // Brand names (same in every language) are capitalised as English, so "Library" never becomes "LİBRARY".
    titleLang: project.title.az === project.title.en ? "en" : undefined,
    summary: project.summary[locale],
    category: project.category,
    categoryLabel: dict.portfolio.categories[project.category],
    caption: [project.location?.[locale], project.kind?.[locale]].filter(Boolean).join(", ") || undefined,
    year: project.year,
    image: localizedImage(project.cover, locale),
    imagePosition: project.coverPosition,
  };
}
