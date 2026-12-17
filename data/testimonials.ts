import type { Localized } from "@/i18n/config";

export type Testimonial = {
  name: string;
  project: Localized;
  quote: Localized;
};

// PLACEHOLDER: replace with real quotes from your clients (with their permission).
export const testimonials: Testimonial[] = [
  {
    name: "Nigar & Elvin",
    project: { az: "Mənzil, Yasamal", en: "Apartment, Yasamal", ru: "Квартира, Ясамал" },
    quote: {
      az: "Komanda bizi həqiqətən dinlədi. Nəticə həm gözəl, həm də gündəlik həyat üçün çox rahatdır.",
      en: "The team really listened to us. The result is beautiful and very easy to live in every day.",
      ru: "Команда действительно нас услышала. Результат красивый и очень удобный для жизни.",
    },
  },
  {
    name: "Orxan M.",
    project: { az: "Ofis, Port Baku", en: "Office, Port Baku", ru: "Офис, Port Baku" },
    quote: {
      az: "Layihə vaxtında və büdcə daxilində təhvil verildi. Komandamız yeni ofisi çox sevir.",
      en: "Delivered on time and on budget. Our team loves the new office.",
      ru: "Проект сдан вовремя и в рамках бюджета. Наша команда в восторге от нового офиса.",
    },
  },
  {
    name: "Səbinə Q.",
    project: { az: "Villa, Mərdəkan", en: "Villa, Mardakan", ru: "Вилла, Мардакан" },
    quote: {
      az: "Bütün təmir prosesini studiya idarə etdi, mən yalnız hazır evə köçdüm.",
      en: "The studio handled the whole renovation. I simply moved into a finished home.",
      ru: "Студия взяла на себя весь ремонт — я просто переехала в готовый дом.",
    },
  },
];
