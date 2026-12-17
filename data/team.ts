import type { Localized } from "@/i18n/config";

export type TeamMember = {
  name: string;
  role: Localized;
  photo: string;
};

// PLACEHOLDER: replace names, roles and photos (portrait, ~900×1100).
export const team: TeamMember[] = [
  {
    name: "Aysel Məmmədova",
    role: { az: "Təsisçi, baş dizayner", en: "Founder, lead designer", ru: "Основатель, ведущий дизайнер" },
    photo: "/images/team/member-1.jpg",
  },
  {
    name: "Rauf Əliyev",
    role: { az: "Memar", en: "Architect", ru: "Архитектор" },
    photo: "/images/team/member-2.jpg",
  },
  {
    name: "Leyla Hüseynova",
    role: { az: "3D vizualizator", en: "3D visualiser", ru: "3D-визуализатор" },
    photo: "/images/team/member-3.jpg",
  },
];
