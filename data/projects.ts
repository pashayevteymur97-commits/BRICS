import type { Localized } from "@/i18n/config";

/**
 * ─── HOW TO ADD A NEW PROJECT ────────────────────────────────────────────────
 * 1. Put the photos in  public/images/projects/<slug>/  (JPG or WebP, ~2000px wide
 *    is plenty; next/image creates smaller AVIF/WebP versions automatically).
 * 2. Copy one of the objects below, change the slug, texts and image paths.
 * 3. Commit and push. Vercel rebuilds the site; the project page, portfolio
 *    card, sitemap entry, image sizes and blur placeholders are generated for
 *    you (by scripts/generate-image-data.mjs, which runs before every build).
 *
 * `featured: true` shows the project on the home page.
 * `beforeAfter` is optional: leave it out if you have no "before" photo.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const categories = ["residential", "commercial", "hospitality"] as const;
export type Category = (typeof categories)[number];

export type ProjectImage = {
  /** Path inside /public, e.g. "/images/projects/my-flat/1.jpg". */
  src: string;
  /** Short description of the photo for screen readers and search engines. */
  alt: Localized;
};

export type Project = {
  slug: string;
  category: Category;
  featured?: boolean;
  /** Optional: leave out if unknown; the field is then hidden on the site. */
  year?: number;
  areaM2?: number;
  location?: Localized;
  /** Optional building type, e.g. "fərdi yaşayış evi". Shown next to the location. */
  kind?: Localized;
  title: Localized;
  summary: Localized;
  description: Localized;
  scope?: Localized;
  cover: ProjectImage;
  images: ProjectImage[];
  beforeAfter?: { before: ProjectImage; after: ProjectImage };
  /** Set to true when the pictures are 3D renders, not photos; the gallery is then labelled so. */
  renders?: boolean;
  /** Optional floor plan: an SVG with room numbers, and the rooms in the same order. */
  plan?: { src: string; width: number; height: number; alt: Localized; rooms: { name: Localized; areaM2: number }[] };
};

const img = (src: string, alt: Localized): ProjectImage => ({ src, alt });

// One entry per file: /images/projects/qraf-116/01.jpg, 02.jpg, ...
const QRAF_ALTS: Localized[] = [
  { az: "Qonaq otağı, yemək masası və yaşıl mərmər mətbəx", en: "Living room, dining table and green marble kitchen", ru: "Гостиная, обеденный стол и кухня из зелёного мрамора" },
  { az: "Yaşıl divan və abstrakt tablo", en: "Green sofa and an abstract painting", ru: "Зелёный диван и абстрактная картина" },
  { az: "Ağac panelli TV divarı və yaşıl mərmər", en: "Wood-panelled TV wall with green marble", ru: "ТВ-стена с деревянными панелями и зелёным мрамором" },
  { az: "Böyük pəncərə önündə yemək masası", en: "Dining table by a tall window", ru: "Обеденный стол у высокого окна" },
  { az: "Adalı yaşıl mərmər mətbəx", en: "Green marble kitchen with an island", ru: "Кухня из зелёного мрамора с островом" },
  { az: "Mətbəx adası və istirahət guşəsi", en: "Kitchen island and a lounge corner", ru: "Кухонный остров и уголок для отдыха" },
  { az: "Şahmat mərmər döşəməli hol", en: "Hall with a chequered marble floor", ru: "Холл с мраморным полом в шахматном порядке" },
  { az: "Giriş qapısı, güzgü və konsol", en: "Entrance door, mirror and console", ru: "Входная дверь, зеркало и консоль" },
  { az: "Hol: giriş və divar şkafı", en: "Hall with the entrance and built-in wardrobe", ru: "Холл: вход и встроенный шкаф" },
  { az: "Meşə təsvirli divar və yumşaq çarpayı", en: "Bedroom with a woodland mural and upholstered bed", ru: "Спальня с фреской и мягкой кроватью" },
  { az: "Pəncərə tərəfdən yataq otağı", en: "Bedroom seen from the window side", ru: "Спальня со стороны окна" },
  { az: "Yataq otağından holla baxış", en: "Bedroom looking towards the passage", ru: "Спальня, вид в сторону прохода" },
  { az: "Yataq otağında TV, rəf və tualet masası", en: "Bedroom TV wall with shelving and a dressing table", ru: "ТВ-стена в спальне, стеллаж и туалетный столик" },
  { az: "Bordo vanna otağı və mərmər əlüzyuyan", en: "Burgundy bathroom with a marble double basin", ru: "Бордовая ванная с мраморной раковиной" },
  { az: "Mavi-boz kafelli vanna və latun duş", en: "Bathtub with blue-grey tiles and a brass shower", ru: "Ванна с серо-голубой плиткой и латунным душем" },
  { az: "Vanna və mərmər əlüzyuyan", en: "Bathtub and marble basin", ru: "Ванна и мраморная раковина" },
  { az: "Mərmər əlüzyuyan və bordo şkaf", en: "Marble basin and burgundy cabinet", ru: "Мраморная раковина и бордовый шкаф" },
  { az: "Daş duş otağı, ağac tumba və fiqurlu güzgü", en: "Stone shower room with a wooden vanity and shaped mirror", ru: "Душевая в камне с деревянной тумбой и фигурным зеркалом" },
  { az: "Latun çərçivəli şüşə duş", en: "Glass shower in a brass frame", ru: "Душ за стеклом в латунной раме" },
  { az: "Duş otağının daş divarları", en: "Stone walls of the shower room", ru: "Каменные стены душевой" },
];

export const projects: Project[] = [
  {
    slug: "qraf-116",
    category: "residential",
    featured: true,
    year: 2026,
    areaM2: 116,
    location: {
      az: "«Qraf Orlov» rezidensiyası, Sankt-Peterburq",
      en: "Graf Orlov residence, St Petersburg",
      ru: "Жилой комплекс «Граф Орлов», Санкт-Петербург",
    },
    title: { az: "QRAF 116", en: "QRAF 116", ru: "QRAF 116" },
    summary: {
      az: "Yaşıl mərmərli müasir klassika.",
      en: "Modern classic with green marble.",
      ru: "Современная классика с зелёным мрамором.",
    },
    description: {
      az: "Müasir klassika üslubunda mənzil. Yaşıl mərmər, isti ağac və latun, divarlarda dekorativ haşiyələr, döşəmədə küknar naxışlı parket.",
      en: "An apartment in a modern classic style. Green marble, warm wood and brass, wall mouldings and chevron parquet.",
      ru: "Квартира в стиле современной классики. Зелёный мрамор, тёплое дерево и латунь, лепнина на стенах и паркет ёлкой.",
    },
    renders: true,
    cover: img("/images/projects/qraf-116/01.jpg", QRAF_ALTS[0]),
    images: QRAF_ALTS.map((alt, i) => img(`/images/projects/qraf-116/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/qraf-116/plan.svg",
      width: 734,
      height: 520,
      alt: { az: "116 m² mənzilin mebel planı", en: "Furniture plan of the 116 m² apartment", ru: "План квартиры 116 м² с мебелью" },
      rooms: [
        { name: { az: "Hol", en: "Hall", ru: "Холл" }, areaM2: 12.4 },
        { name: { az: "Qonaq otağı, mətbəx, yemək zonası", en: "Living room, kitchen, dining", ru: "Гостиная, кухня, столовая" }, areaM2: 42 },
        { name: { az: "Yataq otağı", en: "Bedroom", ru: "Спальня" }, areaM2: 22.1 },
        { name: { az: "Qarderob", en: "Dressing room", ru: "Гардеробная" }, areaM2: 4.2 },
        { name: { az: "Vanna otağı", en: "Bathroom", ru: "Ванная" }, areaM2: 6.2 },
        { name: { az: "Uşaq otağı", en: "Children's room", ru: "Детская" }, areaM2: 20 },
        { name: { az: "Camaşırxana", en: "Laundry", ru: "Постирочная" }, areaM2: 3 },
        { name: { az: "Duş otağı", en: "Shower room", ru: "Душевая" }, areaM2: 6 },
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
