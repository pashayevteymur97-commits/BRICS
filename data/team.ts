import type { Localized } from "@/i18n/config";

export type TeamMember = {
  name: string;
  role: Localized;
  photo: string;
};

/**
 * Your team for the About page. The team block appears as soon as this list has
 * at least one person. Put portraits (~900×1100) in public/images/team/. Example:
 *
 * {
 *   name: "Teymur …",
 *   role: { az: "Təsisçi", en: "Founder", ru: "Основатель" },
 *   photo: "/images/team/teymur.jpg",
 * },
 */
export const team: TeamMember[] = [];
