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
  scope: Localized;
  cover: ProjectImage;
  images: ProjectImage[];
  beforeAfter?: { before: ProjectImage; after: ProjectImage };
  /** Set to true when the pictures are 3D renders, not photos; the gallery is then labelled so. */
  renders?: boolean;
  /** Optional slider: a drawing and the same view in 3D, both cropped to the same size. */
  sketch?: { drawing: ProjectImage; render: ProjectImage };
  /** Optional floor plan: an SVG with room numbers, and the rooms in the same order. */
  plan?: { src: string; width: number; height: number; alt: Localized; rooms: { name: Localized; areaM2: number }[] };
};

const img = (src: string, alt: Localized): ProjectImage => ({ src, alt });

// One entry per file: /images/projects/marble-count/01.jpg, 02.jpg, ...
const MARBLE_ALTS: Localized[] = [
  { az: "Qonaq otağı, yemək masası və yaşıl mərmər mətbəx", en: "Living room, dining table and green marble kitchen", ru: "Гостиная, обеденный стол и кухня из зелёного мрамора" },
  { az: "Yaşıl divan və abstrakt tablo", en: "Green sofa and an abstract painting", ru: "Зелёный диван и абстрактная картина" },
  { az: "Ağac panelli TV divarı və yaşıl mərmər", en: "Wood-panelled TV wall with green marble", ru: "ТВ-стена с деревянными панелями и зелёным мрамором" },
  { az: "Böyük pəncərə önündə yemək masası", en: "Dining table by a tall window", ru: "Обеденный стол у высокого окна" },
  { az: "Adalı yaşıl mərmər mətbəx", en: "Green marble kitchen with an island", ru: "Кухня из зелёного мрамора с островом" },
  { az: "Mətbəx adası və istirahət guşəsi", en: "Kitchen island and a lounge corner", ru: "Кухонный остров и уголок для отдыха" },
  { az: "Şahmat mərmər döşəməli hol", en: "Hall with a chequered marble floor", ru: "Холл с мраморным полом в шахматном порядке" },
  { az: "Giriş qapısı, güzgü və konsol", en: "Entrance door, mirror and console", ru: "Входная дверь, зеркало и консоль" },
  { az: "Meşə təsvirli divar və yumşaq çarpayı", en: "Bedroom with a woodland mural and upholstered bed", ru: "Спальня с фреской и мягкой кроватью" },
  { az: "Pəncərə tərəfdən yataq otağı", en: "Bedroom seen from the window side", ru: "Спальня со стороны окна" },
  { az: "Bordo vanna otağı və mərmər əlüzyuyan", en: "Burgundy bathroom with a marble double basin", ru: "Бордовая ванная с мраморной раковиной" },
  { az: "Mavi-boz kafelli vanna və latun duş", en: "Bathtub with blue-grey tiles and a brass shower", ru: "Ванна с серо-голубой плиткой и латунным душем" },
  { az: "Daş duş otağı, ağac tumba və fiqurlu güzgü", en: "Stone shower room with a wooden vanity and shaped mirror", ru: "Душевая в камне с деревянной тумбой и фигурным зеркалом" },
  { az: "Latun çərçivəli şüşə duş", en: "Glass shower in a brass frame", ru: "Душ за стеклом в латунной раме" },
];

const LANDAU_IMAGES: ProjectImage[] = [
  img("/images/projects/landau-library/01.jpg", { az: "Landau Library loqosu olan qəbul masası", en: "Reception desk with the Landau Library logo", ru: "Стойка ресепшн с логотипом Landau Library" }),
  img("/images/projects/landau-library/03.jpg", { az: "Riyaziyyat bölməsində dəyirmi masalar", en: "Round tables in the mathematics section", ru: "Круглые столы в разделе математики" }),
  img("/images/projects/landau-library/04.jpg", { az: "Terrakota divan və oxu masaları", en: "Terracotta sofa and reading tables", ru: "Терракотовый диван и столы для чтения" }),
  img("/images/projects/landau-library/05.jpg", { az: "Kimya və fizika bölmələri", en: "Chemistry and physics sections", ru: "Разделы химии и физики" }),
  img("/images/projects/landau-library/06.jpg", { az: "Fizika bölməsində dəyirmi oxu yuvaları", en: "Round reading nooks in the physics section", ru: "Круглые ниши для чтения в разделе физики" }),
  img("/images/projects/landau-library/07.jpg", { az: "Yuxarıdan görünüş: masalar və puzzle oturacaqlar", en: "Top view of tables and puzzle seats", ru: "Вид сверху на столы и сиденья-пазлы" }),
  img("/images/projects/landau-library/08.jpg", { az: "Yuxarıdan görünüş: oxu yuvaları və masalar", en: "Top view of reading nooks and tables", ru: "Вид сверху на ниши для чтения и столы" }),
  img("/images/projects/landau-library/10.jpg", { az: "Fəlsəfə bölməsində divan və masalar", en: "Sofa and tables in the philosophy section", ru: "Диван и столы в разделе философии" }),
  img("/images/projects/landau-library/11.jpg", { az: "Uzun kitab rəfləri arasında keçid", en: "Aisle between tall bookshelves", ru: "Проход между высокими стеллажами" }),
  img("/images/projects/landau-library/12.jpg", { az: "Texnologiya və ədəbiyyat bölmələri", en: "Technology and literature sections", ru: "Разделы технологий и литературы" }),
  img("/images/projects/landau-library/13.jpg", { az: "Rəflər arasından tağlı nişlərə baxış", en: "View along the shelves to the arched alcoves", ru: "Вид вдоль стеллажей на арочные ниши" }),
  img("/images/projects/landau-library/14.jpg", { az: "Kitabxananın ümumi görünüşü", en: "Overview of the library", ru: "Общий вид библиотеки" }),
  img("/images/projects/landau-library/15.jpg", { az: "Terrakota tağlı nişlər və oxu masaları", en: "Terracotta arched alcoves and reading tables", ru: "Терракотовые арочные ниши и столы для чтения" }),
  img("/images/projects/landau-library/16.jpg", { az: "Tağlar önündə oxu zonası", en: "Reading area in front of the arches", ru: "Зона для чтения перед арками" }),
  img("/images/projects/landau-library/17.jpg", { az: "Dillər, texnologiya və ədəbiyyat rəfləri", en: "Languages, technology and literature shelves", ru: "Стеллажи языков, технологий и литературы" }),
  img("/images/projects/landau-library/18.jpg", { az: "Dillər bölməsi", en: "Languages section", ru: "Раздел языков" }),
  img("/images/projects/landau-library/19.jpg", { az: "Tarix bölməsi", en: "History section", ru: "Раздел истории" }),
  img("/images/projects/landau-library/20.jpg", { az: "Tarix bölməsindən ümumi görünüş", en: "Overview from the history section", ru: "Общий вид из раздела истории" }),
];

// The Marble Count and Landau Library are real projects. The other entries are PLACEHOLDER samples:
// replace them with your real work.
export const projects: Project[] = [
  {
    slug: "marble-count",
    category: "residential",
    featured: true,
    year: 2026,
    areaM2: 116,
    location: {
      az: "«Qraf Orlov» rezidensiyası, Sankt-Peterburq",
      en: "Graf Orlov residence, St Petersburg",
      ru: "Резиденция «Граф Орлов», Санкт-Петербург",
    },
    title: { az: "Mərmər Qraf", en: "The Marble Count", ru: "Мраморный граф" },
    summary: {
      az: "Əsas rolu mərmərin oynadığı Peterburq klassikası.",
      en: "St Petersburg classicism with marble in the leading role.",
      ru: "Петербургская классика, где главную роль играет мрамор.",
    },
    description: {
      az: "Peterburqdakı Mərmər saray qraf Orlov üçün tikilirdi. «Qraf Orlov» rezidensiyasındakı bu mənzildə də əsas material mərmərdir: mətbəxdə yaşıl, holdakı şahmat döşəmədə və vannada tünd qırmızı-ağ. Divar bəzəkləri, küknar naxışlı parket və latun onları bir məkanda birləşdirir.",
      en: "The Marble Palace in St Petersburg was built for Count Orlov. In this apartment at the Graf Orlov residence marble leads again: green in the kitchen, burgundy and white in the chequered hall and the bathroom. Mouldings, chevron parquet and brass tie it all together.",
      ru: "Мраморный дворец в Петербурге строили для графа Орлова. В этой квартире в резиденции «Граф Орлов» мрамор тоже главный: зелёный на кухне, бордово-белый в шахматном полу холла и в ванной. Лепнина, паркет ёлкой и латунь собирают всё в одно целое.",
    },
    scope: {
      az: "Dizayn layihəsi, işçi layihə, 3D vizualizasiya",
      en: "Interior design, working drawings, 3D visualisation",
      ru: "Дизайн-проект, рабочий проект, 3D-визуализация",
    },
    renders: true,
    sketch: {
      drawing: img("/images/projects/marble-count/sketch.jpg", { az: "Qonaq otağı və mətbəxin eskizi", en: "Drawing of the living room and kitchen", ru: "Рисунок гостиной и кухни" }),
      render: img("/images/projects/marble-count/sketch-render.jpg", { az: "Həmin məkanın 3D görüntüsü", en: "The same view in 3D", ru: "Тот же вид в 3D" }),
    },
    cover: img("/images/projects/marble-count/01.jpg", MARBLE_ALTS[0]),
    images: MARBLE_ALTS.map((alt, i) => img(`/images/projects/marble-count/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/marble-count/plan.svg",
      width: 734,
      height: 520,
      alt: { az: "116 m² mənzilin mebel planı", en: "Furniture plan of the 116 m² apartment", ru: "План квартиры 116 м² с мебелью" },
      rooms: [
        { name: { az: "Hol", en: "Hall", ru: "Холл" }, areaM2: 12.4 },
        { name: { az: "Qonaq otağı, mətbəx, yemək zonası", en: "Living room, kitchen, dining", ru: "Гостиная, кухня, столовая" }, areaM2: 42 },
        { name: { az: "Yataq otağı", en: "Bedroom", ru: "Спальня" }, areaM2: 22.1 },
        { name: { az: "Qarderob", en: "Dressing room", ru: "Гардеробная" }, areaM2: 4.2 },
        { name: { az: "Vanna otağı", en: "Bathroom", ru: "Ванная" }, areaM2: 6.2 },
        { name: { az: "İkinci yataq otağı", en: "Second bedroom", ru: "Вторая спальня" }, areaM2: 20 },
        { name: { az: "Camaşırxana", en: "Laundry", ru: "Постирочная" }, areaM2: 3 },
        { name: { az: "Duş otağı", en: "Shower room", ru: "Душевая" }, areaM2: 6 },
      ],
    },
  },
  {
    slug: "landau-library",
    category: "commercial",
    featured: true,
    kind: { az: "kitabxana", en: "library", ru: "библиотека" },
    title: { az: "Landau Library", en: "Landau Library", ru: "Landau Library" },
    summary: {
      az: "Gənclər üçün rəngli, işıqlı və rahat kitabxana-oxu məkanı.",
      en: "A bright, colourful and welcoming library and study space for young readers.",
      ru: "Светлое, яркое и уютное пространство библиотеки для юных читателей.",
    },
    description: {
      az: "Kitabxananı fənlər üzrə zonalara böldük: riyaziyyat, fizika, kimya, tarix, dillər və ədəbiyyat. Açıq rəngli taxta rəflər sakit fon yaradır, xardal, firuzəyi və terrakota mebel isə məkana enerji verir. Divardakı dəyirmi oxu yuvaları, tağlı nişlər və puzzle formalı oturacaqlar uşaqları və gəncləri burada uzun müddət qalmağa həvəsləndirir.",
      en: "We organised the library into subject zones: mathematics, physics, chemistry, history, languages and literature. Light timber shelving forms a calm backdrop, while mustard, teal and terracotta furniture brings energy. Round reading nooks set into the walls, arched alcoves and puzzle-shaped seats invite children and teenagers to stay and read.",
      ru: "Мы разделили библиотеку на тематические зоны: математика, физика, химия, история, языки и литература. Светлые деревянные стеллажи создают спокойный фон, а мебель горчичного, бирюзового и терракотового цвета добавляет энергии. Круглые ниши для чтения в стенах, арочные альковы и сиденья в форме пазлов приглашают детей и подростков задержаться и почитать.",
    },
    scope: {
      az: "Konsepsiya, planlaşdırma, mebel seçimi, 3D vizualizasiya",
      en: "Concept, space planning, furniture selection, 3D visualisation",
      ru: "Концепция, планировка, подбор мебели, 3D-визуализация",
    },
    cover: img("/images/projects/landau-library/09.jpg", {
      az: "Divarda dəyirmi sarı oxu yuvaları və rəngli stullar",
      en: "Round yellow reading nooks in the wall and colourful chairs",
      ru: "Круглые жёлтые ниши для чтения в стене и яркие стулья",
    }),
    images: LANDAU_IMAGES,
  },
  {
    slug: "yasamal-residence",
    category: "residential",
    featured: true,
    year: 2025,
    areaM2: 145,
    location: { az: "Yasamal, Bakı", en: "Yasamal, Baku", ru: "Ясамал, Баку" },
    title: { az: "Yasamalda mənzil", en: "Yasamal Residence", ru: "Квартира в Ясамале" },
    summary: {
      az: "Gənc ailə üçün işıqlı, isti tonlarda üç otaqlı mənzil.",
      en: "A bright three-bedroom apartment in warm tones for a young family.",
      ru: "Светлая трёхкомнатная квартира в тёплых тонах для молодой семьи.",
    },
    description: {
      az: "Planlaşdırmanı açaraq qonaq otağı, mətbəx və yemək zonasını vahid məkanda birləşdirdik. Palıd döşəmə, əhəng suvağı və kətan parçalar sakit, isti fon yaradır, gizli saxlama sistemləri isə gündəlik əşyaları gözdən uzaq saxlayır.",
      en: "We opened up the plan to join the living room, kitchen and dining area into one generous space. Oak floors, lime plaster and linen create a calm, warm backdrop, while built-in storage keeps everyday clutter out of sight.",
      ru: "Мы открыли планировку, объединив гостиную, кухню и столовую в одно просторное пространство. Дубовый пол, известковая штукатурка и лён создают спокойный тёплый фон, а встроенные системы хранения убирают бытовые мелочи из виду.",
    },
    scope: {
      az: "Dizayn layihəsi, 3D vizualizasiya, müəllif nəzarəti, komplektasiya",
      en: "Design project, 3D visualisation, site supervision, furnishing",
      ru: "Дизайн-проект, 3D-визуализация, авторский надзор, комплектация",
    },
    cover: img("/images/projects/yasamal-residence/1.jpg", {
      az: "İsti tonlarda qonaq otağı, divan və böyük pəncərə",
      en: "Warm-toned living room with a sofa and a large window",
      ru: "Гостиная в тёплых тонах с диваном и большим окном",
    }),
    images: [
      img("/images/projects/yasamal-residence/2.jpg", { az: "Dəyirmi asma çıraqlı yemək zonası", en: "Dining area with a round pendant lamp", ru: "Столовая с круглым подвесным светильником" }),
      img("/images/projects/yasamal-residence/3.jpg", { az: "Yumşaq başlıqlı yataq otağı", en: "Bedroom with an upholstered headboard", ru: "Спальня с мягким изголовьем" }),
      img("/images/projects/yasamal-residence/4.jpg", { az: "Ada ilə açıq rəngli mətbəx", en: "Light kitchen with an island", ru: "Светлая кухня с островом" }),
    ],
  },
  {
    slug: "sea-breeze-penthouse",
    category: "residential",
    featured: true,
    year: 2024,
    areaM2: 260,
    location: { az: "Sea Breeze, Bakı", en: "Sea Breeze, Baku", ru: "Sea Breeze, Баку" },
    title: { az: "Dəniz kənarında penthaus", en: "Seaside Penthouse", ru: "Пентхаус у моря" },
    summary: {
      az: "Xəzərə baxan, şalfey və daş çalarlarında yay evi.",
      en: "A summer home overlooking the Caspian in sage and stone tones.",
      ru: "Летний дом с видом на Каспий в оттенках шалфея и камня.",
    },
    description: {
      az: "Dəniz mənzərəsini əsas mövzu etdik: aşağı mebel, təbii daş və şalfey rəngli tekstil baxışı üfüqə yönəldir. Hər otaq səhər işığından günbatımına qədər fərqli əhval yaradır.",
      en: "The sea view became the main theme: low furniture, natural stone and sage textiles draw the eye to the horizon. Every room changes mood from morning light to sunset.",
      ru: "Главной темой стал вид на море: низкая мебель, натуральный камень и текстиль цвета шалфея направляют взгляд к горизонту. Каждая комната меняет настроение от утреннего света до заката.",
    },
    scope: {
      az: "Tam dizayn layihəsi, təmirin idarə olunması",
      en: "Full design project, renovation management",
      ru: "Полный дизайн-проект, управление ремонтом",
    },
    cover: img("/images/projects/sea-breeze-penthouse/1.jpg", { az: "Şalfey çalarlarında qonaq otağı", en: "Sage-toned living room", ru: "Гостиная в оттенках шалфея" }),
    images: [
      img("/images/projects/sea-breeze-penthouse/2.jpg", { az: "Sakit yataq otağı", en: "Calm bedroom", ru: "Спокойная спальня" }),
      img("/images/projects/sea-breeze-penthouse/3.jpg", { az: "Tağlı güzgülü vanna otağı", en: "Bathroom with an arched mirror", ru: "Ванная с арочным зеркалом" }),
      img("/images/projects/sea-breeze-penthouse/4.jpg", { az: "Yemək zonası", en: "Dining area", ru: "Столовая" }),
    ],
  },
  {
    slug: "old-city-apartment",
    category: "residential",
    featured: true,
    year: 2024,
    areaM2: 95,
    location: { az: "İçərişəhər, Bakı", en: "Old City, Baku", ru: "Ичеришехер, Баку" },
    title: { az: "İçərişəhərdə mənzil", en: "Old City Apartment", ru: "Квартира в Старом городе" },
    summary: {
      az: "Tarixi binada terrakota çalarlarında tam yenidənqurma.",
      en: "A full renovation in terracotta tones inside a historic building.",
      ru: "Полная реконструкция в терракотовых тонах в историческом здании.",
    },
    description: {
      az: "Köhnə tağları və daş divarları qoruyaraq mühəndis sistemlərini tamamilə yenilədik. Terrakota, palıd və latun tarixi qabığa müasir, rahat həyat gətirir.",
      en: "We kept the original arches and stone walls while completely renewing the building services. Terracotta, oak and brass bring modern comfort into the historic shell.",
      ru: "Мы сохранили исторические арки и каменные стены, полностью обновив инженерные системы. Терракота, дуб и латунь добавляют современный комфорт историческим стенам.",
    },
    scope: {
      az: "Yenidənqurma, dizayn layihəsi, müəllif nəzarəti",
      en: "Renovation, design project, site supervision",
      ru: "Реконструкция, дизайн-проект, авторский надзор",
    },
    cover: img("/images/projects/old-city-apartment/1.jpg", { az: "Terrakota tonlarında qonaq otağı", en: "Terracotta-toned living room", ru: "Гостиная в терракотовых тонах" }),
    images: [
      img("/images/projects/old-city-apartment/2.jpg", { az: "Mətbəx", en: "Kitchen", ru: "Кухня" }),
      img("/images/projects/old-city-apartment/3.jpg", { az: "Yataq otağı", en: "Bedroom", ru: "Спальня" }),
      img("/images/projects/old-city-apartment/4.jpg", { az: "Vanna otağı", en: "Bathroom", ru: "Ванная" }),
    ],
    beforeAfter: {
      before: img("/images/projects/old-city-apartment/before.jpg", { az: "Təmirdən əvvəl boş otaq", en: "Empty room before renovation", ru: "Пустая комната до ремонта" }),
      after: img("/images/projects/old-city-apartment/after.jpg", { az: "Təmirdən sonra hazır qonaq otağı", en: "Finished living room after renovation", ru: "Готовая гостиная после ремонта" }),
    },
  },
  {
    slug: "port-baku-office",
    category: "commercial",
    featured: true,
    year: 2023,
    areaM2: 420,
    location: { az: "Port Baku, Bakı", en: "Port Baku, Baku", ru: "Port Baku, Баку" },
    title: { az: "Port Baku-da ofis", en: "Port Baku Office", ru: "Офис в Port Baku" },
    summary: {
      az: "Şüşə arakəsmələr və təbii işıqla 40 nəfərlik açıq ofis.",
      en: "An open office for 40 people with glass partitions and natural light.",
      ru: "Открытый офис на 40 человек со стеклянными перегородками и естественным светом.",
    },
    description: {
      az: "Komandanın iş axınını öyrənərək açıq iş yerləri, sakit fokus otaqları və qonaqları qarşılamaq üçün lounge zonası planlaşdırdıq. Akustik panellər və isti işıq gün boyu rahatlıq yaradır.",
      en: "After studying how the team works, we planned open desks, quiet focus rooms and a lounge for welcoming guests. Acoustic panels and warm lighting keep the space comfortable all day.",
      ru: "Изучив, как работает команда, мы спланировали открытые рабочие места, тихие комнаты для концентрации и лаунж для гостей. Акустические панели и тёплый свет делают пространство комфортным весь день.",
    },
    scope: {
      az: "Planlaşdırma, dizayn layihəsi, 3D vizualizasiya",
      en: "Space planning, design project, 3D visualisation",
      ru: "Планировка, дизайн-проект, 3D-визуализация",
    },
    cover: img("/images/projects/port-baku-office/1.jpg", { az: "Şüşə arakəsməli açıq ofis", en: "Open office with glass partitions", ru: "Открытый офис со стеклянными перегородками" }),
    images: [
      img("/images/projects/port-baku-office/2.jpg", { az: "Görüş otağı", en: "Meeting room", ru: "Переговорная" }),
      img("/images/projects/port-baku-office/3.jpg", { az: "İş yerləri", en: "Workstations", ru: "Рабочие места" }),
      img("/images/projects/port-baku-office/4.jpg", { az: "Lounge zonası", en: "Lounge area", ru: "Лаунж-зона" }),
    ],
  },
  {
    slug: "boutique-cafe",
    category: "hospitality",
    year: 2023,
    areaM2: 110,
    location: { az: "Nərimanov, Bakı", en: "Narimanov, Baku", ru: "Нариманов, Баку" },
    title: { az: "Butik kafe", en: "Boutique Café", ru: "Бутик-кафе" },
    summary: {
      az: "Tünd, intim atmosferli 40 yerlik kafe.",
      en: "A 40-seat café with a dark, intimate atmosphere.",
      ru: "Кафе на 40 мест с тёмной, камерной атмосферой.",
    },
    description: {
      az: "Tünd divarlar, isti işıq və yumşaq kreslolar qonaqları uzun söhbətlərə dəvət edir. Bar piştaxtası məkanın mərkəzinə çevrildi.",
      en: "Dark walls, warm light and soft seating invite guests to stay for long conversations. The bar counter became the heart of the space.",
      ru: "Тёмные стены, тёплый свет и мягкие кресла располагают к долгим разговорам. Барная стойка стала сердцем пространства.",
    },
    scope: {
      az: "Konsepsiya, dizayn layihəsi, mebel dizaynı",
      en: "Concept, design project, bespoke furniture",
      ru: "Концепция, дизайн-проект, авторская мебель",
    },
    cover: img("/images/projects/boutique-cafe/1.jpg", { az: "Asma çıraqlı tünd kafe zalı", en: "Dark café hall with a pendant lamp", ru: "Тёмный зал кафе с подвесным светильником" }),
    images: [
      img("/images/projects/boutique-cafe/2.jpg", { az: "Bar zonası", en: "Bar area", ru: "Барная зона" }),
      img("/images/projects/boutique-cafe/3.jpg", { az: "Yumşaq oturacaqlar", en: "Soft seating", ru: "Мягкие кресла" }),
      img("/images/projects/boutique-cafe/4.jpg", { az: "Masalar", en: "Tables", ru: "Столы" }),
    ],
  },
  {
    slug: "villa-mardakan",
    category: "residential",
    year: 2022,
    areaM2: 380,
    location: { az: "Mərdəkan, Bakı", en: "Mardakan, Baku", ru: "Мардакан, Баку" },
    title: { az: "Mərdəkanda villa", en: "Villa in Mardakan", ru: "Вилла в Мардакане" },
    summary: {
      az: "Bağa açılan, təbii materiallarla bəzədilmiş ailə villası.",
      en: "A family villa opening onto the garden, finished in natural materials.",
      ru: "Семейная вилла с выходом в сад, отделанная натуральными материалами.",
    },
    description: {
      az: "Evin bağla əlaqəsini gücləndirmək üçün böyük şüşə qapılar, daş döşəmə və açıq rəngli taxta seçdik. Uşaqlar və qonaqlar üçün ayrıca zonalar ailə həyatını rahatlaşdırır.",
      en: "To connect the house with the garden we used large glass doors, stone floors and pale timber. Separate zones for children and guests make family life easier.",
      ru: "Чтобы связать дом с садом, мы использовали большие стеклянные двери, каменный пол и светлое дерево. Отдельные зоны для детей и гостей делают семейную жизнь удобнее.",
    },
    scope: {
      az: "Yenidənqurma, tam dizayn layihəsi, komplektasiya",
      en: "Renovation, full design project, furnishing",
      ru: "Реконструкция, полный дизайн-проект, комплектация",
    },
    cover: img("/images/projects/villa-mardakan/1.jpg", { az: "Villanın qonaq otağı", en: "Villa living room", ru: "Гостиная виллы" }),
    images: [
      img("/images/projects/villa-mardakan/2.jpg", { az: "Mətbəx", en: "Kitchen", ru: "Кухня" }),
      img("/images/projects/villa-mardakan/3.jpg", { az: "Vanna otağı", en: "Bathroom", ru: "Ванная" }),
      img("/images/projects/villa-mardakan/4.jpg", { az: "Yataq otağı", en: "Bedroom", ru: "Спальня" }),
    ],
    beforeAfter: {
      before: img("/images/projects/villa-mardakan/before.jpg", { az: "Təmirdən əvvəl", en: "Before renovation", ru: "До ремонта" }),
      after: img("/images/projects/villa-mardakan/after.jpg", { az: "Təmirdən sonra", en: "After renovation", ru: "После ремонта" }),
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
