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
  plan?: {
    src: string;
    width: number;
    height: number;
    alt: Localized;
    /** Puts the first line of the room list level with the top of the outer wall, as a share of the list width. */
    listTop?: string;
    rooms: { name: Localized; areaM2: number }[];
  };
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

// Same for /images/projects/mirvari-151/01.jpg, 02.jpg, ...
const MIRVARI_ALTS: Localized[] = [
  { az: "Giriş holu və divar şkafı", en: "Entrance hall with built-in wardrobes", ru: "Прихожая со встроенными шкафами" },
  { az: "Mərmər konsol, güzgü və tablo", en: "Marble console, mirror and painting", ru: "Мраморная консоль, зеркало и картина" },
  { az: "İşıqlı güzgü və divar lampası", en: "Backlit mirror and a wall lamp", ru: "Зеркало с подсветкой и бра" },
  { az: "Haşiyəli divarları olan dəhliz", en: "Corridor with panelled walls", ru: "Коридор с молдингами на стенах" },
  { az: "Camaşırxana: maşınlar və rəflər", en: "Laundry with stacked machines and shelving", ru: "Постирочная: техника в колонну и стеллажи" },
  { az: "Açılan ütü masası və quruducu", en: "Pull-out ironing board and drying rack", ru: "Выдвижная гладильная доска и сушилка" },
  { az: "Adalı mətbəx və yaşıl stullar", en: "Kitchen with an island and green chairs", ru: "Кухня с островом и зелёными стульями" },
  { az: "Mətbəxdə yemək masası", en: "Dining table in the kitchen", ru: "Обеденный стол на кухне" },
  { az: "Maqnoliya tablosu və yumşaq oturacaq", en: "Magnolia painting above a soft bench", ru: "Картина с магнолиями и мягкий диванчик" },
  { az: "Mətbəx adasında şərab rəfi", en: "Wine rack built into the kitchen island", ru: "Винный шкаф в кухонном острове" },
  { az: "Mətbəxin ümumi görünüşü", en: "The kitchen, front view", ru: "Кухня, общий вид" },
  { az: "Ağac şkaflar və mətbəx adası", en: "Wooden tall units and the kitchen island", ru: "Деревянные шкафы и кухонный остров" },
  { az: "Meşə təsvirli divar və iş masası", en: "Study with a woodland mural and a desk", ru: "Кабинет: фреска с лесом и рабочий стол" },
  { az: "İş otağında divan guşəsi", en: "Sofa corner in the study", ru: "Диван в кабинете" },
  { az: "İşıqlı kitab rəfləri", en: "Backlit bookshelves", ru: "Книжные полки с подсветкой" },
  { az: "İş masası və dəniz tablosu", en: "Desk and a seascape painting", ru: "Рабочий стол и картина с морем" },
  { az: "Şüşə qapılı qarderob", en: "Dressing room behind glass doors", ru: "Гардеробная за стеклянными дверями" },
  { az: "Qarderobun içi", en: "Inside the dressing room", ru: "Гардеробная внутри" },
  { az: "Yaşıl kafel önündə vanna", en: "Bathtub against green tiles", ru: "Ванна у стены с зелёной плиткой" },
  { az: "Əlüzyuyan, güzgü və şüşəli şkaf", en: "Basin, mirror and glazed cabinet", ru: "Раковина, зеркало и шкаф со стеклом" },
  { az: "Duş kabinası", en: "Walk-in shower", ru: "Душевая" },
  { az: "Duş və unitaz zonası", en: "Shower and WC area", ru: "Душ и зона унитаза" },
  { az: "Nanəyi kafelli sanitar qovşağı", en: "Guest WC with mint tiles", ru: "Санузел с мятной плиткой" },
  { az: "Naxışlı döşəmə kafeli", en: "Patterned floor tiles", ru: "Пол с узорной плиткой" },
  { az: "Yaşıl divarlı yataq otağı", en: "Bedroom with a green wall", ru: "Спальня с зелёной стеной" },
  { az: "Yataq otağı, öndən görünüş", en: "The bedroom, front view", ru: "Спальня, вид спереди" },
  { az: "Yataq otağında TV divarı", en: "TV wall in the bedroom", ru: "ТВ-стена в спальне" },
  { az: "Pəncərə yanında tualet masası", en: "Dressing table by the window", ru: "Туалетный столик у окна" },
  { az: "Qonaq otağı və yemək masası", en: "Living room and dining table", ru: "Гостиная и обеденный стол" },
  { az: "Divan arxasından TV divarı", en: "TV wall seen from behind the sofa", ru: "ТВ-стена, вид из-за дивана" },
  { az: "Divan, kreslo və abstrakt tablo", en: "Sofa, armchair and an abstract painting", ru: "Диван, кресло и абстрактная картина" },
  { az: "İşıqlı rəfləri olan TV divarı", en: "TV wall with backlit shelves", ru: "ТВ-стена с подсветкой полок" },
  { az: "Yemək zonası və vitrin", en: "Dining area and display cabinet", ru: "Столовая зона и витрина" },
];

export const projects: Project[] = [
  {
    slug: "mirvari-151",
    category: "residential",
    featured: true,
    year: 2026,
    areaM2: 151,
    location: {
      az: "«Mirvari Residence» yaşayış kompleksi, Bakı",
      en: "Mirvari Residence, Baku",
      ru: "Жилой комплекс Mirvari Residence, Баку",
    },
    title: { az: "MIRVARI 151", en: "MIRVARI 151", ru: "MIRVARI 151" },
    summary: {
      az: "Bej tonlarda müasir klassika.",
      en: "Modern classic in warm beige.",
      ru: "Современная классика в бежевых тонах.",
    },
    description: {
      az: "Müasir klassika üslubunda, isti bej tonlarda mənzil. Açıq mərmər, ağac və latun, yaşıl vurğularla.",
      en: "An apartment in a modern classic style and warm beige tones. Pale marble, wood and brass, with accents of green.",
      ru: "Квартира в стиле современной классики в тёплых бежевых тонах. Светлый мрамор, дерево и латунь, с акцентами зелёного.",
    },
    renders: true,
    cover: img("/images/projects/mirvari-151/29.jpg", MIRVARI_ALTS[28]),
    images: MIRVARI_ALTS.map((alt, i) => img(`/images/projects/mirvari-151/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/mirvari-151/plan.svg",
      width: 493,
      height: 572,
      listTop: "1.7%",
      alt: { az: "151 m² mənzilin mebel planı", en: "Furniture plan of the 151 m² apartment", ru: "План квартиры 151 м² с мебелью" },
      rooms: [
        { name: { az: "Hol", en: "Hall", ru: "Холл" }, areaM2: 23 },
        { name: { az: "Qonaq otağı", en: "Living room", ru: "Гостиная" }, areaM2: 41.1 },
        { name: { az: "Mətbəx", en: "Kitchen", ru: "Кухня" }, areaM2: 20.4 },
        { name: { az: "İş otağı", en: "Study", ru: "Кабинет" }, areaM2: 16 },
        { name: { az: "Qarderob", en: "Dressing room", ru: "Гардеробная" }, areaM2: 5.6 },
        { name: { az: "Yataq otağı", en: "Bedroom", ru: "Спальня" }, areaM2: 21.1 },
        { name: { az: "Vanna otağı", en: "Bathroom", ru: "Ванная" }, areaM2: 7.4 },
        { name: { az: "Sanitar qovşağı", en: "WC", ru: "Санузел" }, areaM2: 2.6 },
        { name: { az: "Camaşırxana", en: "Laundry", ru: "Постирочная" }, areaM2: 4.1 },
        { name: { az: "Eyvan", en: "Balcony", ru: "Балкон" }, areaM2: 5 },
        { name: { az: "Eyvan", en: "Balcony", ru: "Балкон" }, areaM2: 2 },
        { name: { az: "Eyvan", en: "Balcony", ru: "Балкон" }, areaM2: 2 },
      ],
    },
  },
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
      listTop: "5.8%",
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
