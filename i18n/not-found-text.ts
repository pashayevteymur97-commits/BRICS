import type { Locale } from "./config";

// Kept apart from the dictionaries so the 404 page (a client component)
// only ships these few lines to the browser.
export const notFoundText: Record<Locale, { title: string; text: string; back: string }> = {
  az: {
    title: "Belə səhifə yoxdur",
    text: "Səhifə köçürülmüş ola bilər və ya keçid səhvdir.",
    back: "Ana səhifəyə qayıt",
  },
  en: {
    title: "This page does not exist",
    text: "The page may have been moved or the link is incorrect.",
    back: "Back to home",
  },
  ru: {
    title: "Такой страницы нет",
    text: "Возможно, страница была перемещена или ссылка указана неверно.",
    back: "На главную",
  },
};
