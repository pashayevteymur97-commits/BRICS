import type { Localized } from "@/i18n/config";

export type Service = {
  id: string;
  title: Localized;
  short: Localized;
  includes: Localized[];
};

export const services: Service[] = [
  {
    id: "residential",
    title: { az: "Yaşayış interyeri", en: "Residential design", ru: "Жилые интерьеры" },
    short: {
      az: "Mənzillər, evlər və villalar üçün planlaşdırmadan dekora qədər tam dizayn layihəsi.",
      en: "Complete design projects for apartments, houses and villas, from layout to styling.",
      ru: "Полный дизайн-проект квартир, домов и вилл — от планировки до декора.",
    },
    includes: [
      { az: "Ölçmə və planlaşdırma həlləri", en: "Measured survey and layout options", ru: "Обмеры и варианты планировки" },
      { az: "Konsepsiya və material palitrası", en: "Concept and material palette", ru: "Концепция и палитра материалов" },
      { az: "İşçi çertyojlar və spesifikasiyalar", en: "Working drawings and specifications", ru: "Рабочие чертежи и спецификации" },
    ],
  },
  {
    id: "commercial",
    title: { az: "Kommersiya və ofis", en: "Commercial & office", ru: "Коммерческие и офисы" },
    short: {
      az: "Komandanız və brendiniz üçün işləyən ofislər, mağazalar, kafe və restoranlar.",
      en: "Offices, shops, cafés and restaurants that work for your team and your brand.",
      ru: "Офисы, магазины, кафе и рестораны, которые работают на вашу команду и бренд.",
    },
    includes: [
      { az: "İş axınının təhlili və planlaşdırma", en: "Workflow analysis and space planning", ru: "Анализ процессов и планировка" },
      { az: "Brendə uyğun konsepsiya", en: "Brand-aligned concept", ru: "Концепция в стиле бренда" },
      { az: "Akustika və işıqlandırma", en: "Acoustics and lighting", ru: "Акустика и освещение" },
    ],
  },
  {
    id: "renovation",
    title: { az: "Təmir və müəllif nəzarəti", en: "Renovation & supervision", ru: "Ремонт и авторский надзор" },
    short: {
      az: "Ustaları koordinasiya edir, keyfiyyətə və büdcəyə nəzarət edirik ki, siz narahat olmayasınız.",
      en: "We coordinate contractors and keep quality and budget on track, so you don't have to.",
      ru: "Координируем подрядчиков и контролируем качество и бюджет, чтобы вам не пришлось.",
    },
    includes: [
      { az: "Podratçıların seçilməsi", en: "Contractor selection", ru: "Подбор подрядчиков" },
      { az: "Obyektə müntəzəm səfərlər", en: "Regular site visits", ru: "Регулярные выезды на объект" },
      { az: "Büdcə və qrafikə nəzarət", en: "Budget and schedule control", ru: "Контроль бюджета и сроков" },
    ],
  },
  {
    id: "visualization",
    title: { az: "3D vizualizasiya", en: "3D visualisation", ru: "3D-визуализация" },
    short: {
      az: "Təmirə başlamazdan əvvəl məkanınızı fotoreal təsvirlərdə görün.",
      en: "See your space in photorealistic images before a single wall is touched.",
      ru: "Увидьте своё пространство в фотореалистичных изображениях ещё до начала ремонта.",
    },
    includes: [
      { az: "Hər otaq üçün bir neçə rakurs", en: "Several views of every room", ru: "Несколько ракурсов каждой комнаты" },
      { az: "Material və işıq variantları", en: "Material and lighting options", ru: "Варианты материалов и света" },
      { az: "İki düzəliş mərhələsi", en: "Two rounds of revisions", ru: "Два круга правок" },
    ],
  },
  {
    id: "consultation",
    title: { az: "Konsultasiya", en: "Consultation", ru: "Консультация" },
    short: {
      az: "Planlaşdırma, rəng, material və ya mebel seçimi üzrə bir dəfəlik peşəkar məsləhət.",
      en: "One-off expert advice on layout, colour, materials or furniture.",
      ru: "Разовая консультация по планировке, цвету, материалам или мебели.",
    },
    includes: [
      { az: "Obyektdə və ya onlayn görüş", en: "On-site or online meeting", ru: "Встреча на объекте или онлайн" },
      { az: "Yazılı tövsiyələr", en: "Written recommendations", ru: "Письменные рекомендации" },
      { az: "Mağaza və brend siyahısı", en: "Shopping and brand list", ru: "Список магазинов и брендов" },
    ],
  },
];
