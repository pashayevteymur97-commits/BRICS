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
    /** Nothing was taken down: the animation has three stages (before, new walls, after). */
    noDemolition?: boolean;
    rooms: { name: Localized; areaM2: number }[];
  };
};

const img = (src: string, alt: Localized): ProjectImage => ({ src, alt });

// Same for /images/projects/zirve-171/01.jpg, 02.jpg, ...
const ZIRVE_ALTS: Localized[] = [
  { az: "Giriş qapısı, güzgü və konsol", en: "Entrance door, mirror and console", ru: "Входная дверь, зеркало и консоль" },
  { az: "Tağlı güzgü və qara konsol", en: "Arched mirror and a black console", ru: "Арочное зеркало и чёрная консоль" },
  { az: "Hol və divar şkafları", en: "Hall with built-in wardrobes", ru: "Холл со встроенными шкафами" },
  { az: "Həndəsi naxışlı mərmər döşəmə", en: "Corridor with a geometric marble floor", ru: "Коридор с геометрическим мраморным полом" },
  { az: "Qonaq otağının şüşə qapısı", en: "Glazed doors to the living room", ru: "Стеклянные двери в гостиную" },
  { az: "Yaşıl kreslo və şüşə qapı", en: "Green armchair by the glazed doors", ru: "Зелёное кресло у стеклянных дверей" },
  { az: "Qonaq otağı və yemək zonası", en: "Living room and dining area", ru: "Гостиная и столовая зона" },
  { az: "Künc divan və şar çilçıraq", en: "Corner sofa and a globe chandelier", ru: "Угловой диван и люстра из шаров" },
  { az: "Ağac panelli TV divarı", en: "TV wall with wood panels", ru: "ТВ-стена с деревянными панелями" },
  { az: "Yemək masası və dəri stullar", en: "Dining table with leather chairs", ru: "Обеденный стол с кожаными стульями" },
  { az: "Böyük pəncərə önündə yemək masası", en: "Dining table by a wide window", ru: "Обеденный стол у широкого окна" },
  { az: "Divan və jurnal masası, yuxarıdan", en: "Sofa and coffee table from above", ru: "Диван и журнальный стол, вид сверху" },
  { az: "Adalı mətbəx, öndən görünüş", en: "Kitchen with an island, front view", ru: "Кухня с островом, вид спереди" },
  { az: "Mətbəx adası və bar stulları", en: "Kitchen island with bar stools", ru: "Кухонный остров и барные стулья" },
  { az: "Mətbəx adası və TV divarı", en: "Kitchen island and the TV wall", ru: "Кухонный остров и ТВ-стена" },
  { az: "Ağac fasadlı mətbəx", en: "Kitchen with wooden fronts", ru: "Кухня с деревянными фасадами" },
  { az: "Mətbəx yuxarıdan", en: "The kitchen from above", ru: "Кухня, вид сверху" },
  { az: "Əsas yataq otağı, öndən görünüş", en: "Main bedroom, front view", ru: "Главная спальня, вид спереди" },
  { az: "Tünd ağac divar və yumşaq çarpayı", en: "Dark wood wall and an upholstered bed", ru: "Стена из тёмного дерева и мягкая кровать" },
  { az: "Yataq otağında TV divarı", en: "TV wall in the bedroom", ru: "ТВ-стена в спальне" },
  { az: "Kreslo və abstrakt tablo", en: "Armchair and an abstract painting", ru: "Кресло и абстрактная картина" },
  { az: "Tualet masası və böyük güzgü", en: "Dressing table with a large mirror", ru: "Туалетный столик и большое зеркало" },
  { az: "Yataq otağı yuxarıdan", en: "The bedroom from above", ru: "Спальня, вид сверху" },
  { az: "İşıqlı rəfləri olan qarderob", en: "Dressing room with backlit shelves", ru: "Гардеробная с подсветкой полок" },
  { az: "Qarderobun içi", en: "Inside the dressing room", ru: "Гардеробная внутри" },
  { az: "Yaşıl kafel önündə vanna", en: "Bathtub against green tiles", ru: "Ванна у стены с зелёной плиткой" },
  { az: "Daş əlüzyuyan və dairəvi güzgü", en: "Stone basin and a round mirror", ru: "Каменная раковина и круглое зеркало" },
  { az: "Şüşə arakəsməli duş", en: "Shower behind a glass screen", ru: "Душ за стеклянной перегородкой" },
  { az: "Travertin divarlı vanna otağı", en: "Bathroom with travertine walls", ru: "Ванная со стенами под травертин" },
  { az: "İki çarpayılı yataq otağı", en: "Bedroom with two beds", ru: "Спальня с двумя кроватями" },
  { az: "Çarpayılar və latun çilçıraq", en: "Beds and a brass chandelier", ru: "Кровати и латунная люстра" },
  { az: "Pəncərə yanında iş masası", en: "Desk by the window", ru: "Рабочий стол у окна" },
  { az: "İki çarpayı yuxarıdan", en: "The two beds from above", ru: "Две кровати, вид сверху" },
  { az: "Oxra çərçivəli yataq otağı", en: "Bedroom framed in ochre", ru: "Спальня с охристым порталом" },
  { az: "Çarpayı və dairəvi divar lampaları", en: "Bed and round wall lamps", ru: "Кровать и круглые бра" },
  { az: "Yataq otağında divan", en: "Sofa in the bedroom", ru: "Диван в спальне" },
  { az: "Yataq otağı, yan görünüş", en: "The bedroom, side view", ru: "Спальня, вид сбоку" },
  { az: "Tualet masası və naxışlı puf", en: "Dressing table and a patterned pouf", ru: "Туалетный столик и пуф с узором" },
  { az: "Tağlı divar şkafı", en: "Built-in wardrobe with arched doors", ru: "Встроенный шкаф с арочными фасадами" },
  { az: "Qara mərmər əlüzyuyan və güzgü", en: "Black marble basin and a backlit mirror", ru: "Раковина из чёрного мрамора и зеркало с подсветкой" },
  { az: "Boz mərmərli duş", en: "Shower in grey marble", ru: "Душ в сером мраморе" },
];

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
  {
    slug: "zirve-171",
    category: "residential",
    featured: true,
    year: 2024,
    areaM2: 171.6,
    location: {
      az: "«Zirvə Residence» yaşayış kompleksi, Bakı",
      en: "Zirvə Residence, Baku",
      ru: "Жилой комплекс Zirvə Residence, Баку",
    },
    title: { az: "ZIRVE 171", en: "ZIRVE 171", ru: "ZIRVE 171" },
    summary: {
      az: "Açıq tonlarda, mərmər döşəməli klassika.",
      en: "Pale classic with a marble floor.",
      ru: "Светлая классика с мраморным полом.",
    },
    description: {
      az: "Müasir klassika üslubunda, açıq boz-bej tonlarda mənzil. Naxışlı mərmər döşəmə, tünd ağac və latun, divarlarda dekorativ haşiyələr.",
      en: "An apartment in a modern classic style and pale greige tones. Patterned marble floors, dark wood and brass, with mouldings on the walls.",
      ru: "Квартира в стиле современной классики в светлых серо-бежевых тонах. Мраморный пол с узором, тёмное дерево и латунь, лепнина на стенах.",
    },
    renders: true,
    cover: img("/images/projects/zirve-171/07.jpg", ZIRVE_ALTS[6]),
    images: ZIRVE_ALTS.map((alt, i) => img(`/images/projects/zirve-171/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/zirve-171/plan.svg",
      width: 471,
      height: 557,
      listTop: "2.5%",
      noDemolition: true,
      alt: { az: "171,6 m² mənzilin mebel planı", en: "Furniture plan of the 171.6 m² apartment", ru: "План квартиры 171,6 м² с мебелью" },
      rooms: [
        { name: { az: "Hol", en: "Hall", ru: "Холл" }, areaM2: 16.1 },
        { name: { az: "Qonaq otağı", en: "Living room", ru: "Гостиная" }, areaM2: 33.2 },
        { name: { az: "Mətbəx", en: "Kitchen", ru: "Кухня" }, areaM2: 16.6 },
        { name: { az: "Yataq otağı", en: "Bedroom", ru: "Спальня" }, areaM2: 23 },
        { name: { az: "Qarderob", en: "Dressing room", ru: "Гардеробная" }, areaM2: 6.2 },
        { name: { az: "Vanna otağı", en: "Bathroom", ru: "Ванная" }, areaM2: 6.2 },
        { name: { az: "Yataq otağı", en: "Bedroom", ru: "Спальня" }, areaM2: 17.1 },
        { name: { az: "Qarderob", en: "Dressing room", ru: "Гардеробная" }, areaM2: 4 },
        { name: { az: "Yataq otağı", en: "Bedroom", ru: "Спальня" }, areaM2: 21.3 },
        { name: { az: "Duş otağı", en: "Shower room", ru: "Душевая" }, areaM2: 5.6 },
        { name: { az: "Camaşırxana", en: "Laundry", ru: "Постирочная" }, areaM2: 3.4 },
        { name: { az: "Eyvan", en: "Balcony", ru: "Балкон" }, areaM2: 3.5 },
        { name: { az: "Eyvan", en: "Balcony", ru: "Балкон" }, areaM2: 4 },
        { name: { az: "Eyvan", en: "Balcony", ru: "Балкон" }, areaM2: 4.1 },
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
