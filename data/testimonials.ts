import type { Localized } from "@/i18n/config";

export type Testimonial = {
  name: string;
  project: Localized;
  quote: Localized;
};

/**
 * Real quotes from your clients (ask for their permission first).
 * The "What our clients say" block on the home page appears as soon as this
 * list has at least one entry. Example:
 *
 * {
 *   name: "Nigar M.",
 *   project: { az: "Mənzil, Yasamal", en: "Apartment, Yasamal", ru: "Квартира, Ясамал" },
 *   quote: { az: "…", en: "…", ru: "…" },
 * },
 */
export const testimonials: Testimonial[] = [];
