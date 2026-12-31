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
  /** Interior style, shown last in the list of facts. */
  style?: Localized;
  title: Localized;
  summary: Localized;
  /** One short paragraph, or a longer text with a blank line between paragraphs. */
  description: Localized;
  scope?: Localized;
  cover: ProjectImage;
  /** Which part of the cover stays in view when it is cropped (CSS object-position), e.g. "50% 100%" for the bottom. */
  coverPosition?: string;
  /** The same for the large picture at the top of the project page. */
  headerPosition?: string;
  images: ProjectImage[];
  beforeAfter?: { before: ProjectImage; after: ProjectImage };
  /** Photos from before the works, shown small in one row. They do not open. Use four of one shape. */
  beforePhotos?: ProjectImage[];
  /** Set to true when the pictures are 3D renders, not photos; the gallery is then labelled so. */
  renders?: boolean;
  /** Optional floor plan: an animated SVG, shown alone in the middle of the page. */
  plan?: {
    /** Replaces the usual heading "Plan", e.g. for the drawing of a trade stand. */
    title?: Localized;
    src: string;
    width: number;
    height: number;
    alt: Localized;
    /** Nothing was taken down: the animation has three stages (before, new walls, after). */
    noDemolition?: boolean;
    /** Own names for the four stages of the animation, when the usual ones do not fit. */
    stages?: Localized[];
  };
};

const MODERN_CLASSIC: Localized = { az: "Müasir klassika", en: "Modern classic", ru: "Современная классика" };

const img = (src: string, alt: Localized): ProjectImage => ({ src, alt });

// Same for /images/projects/yasam-242/r01.jpg, r02.jpg, ...
const YASAM_ALTS: Localized[] = [
  { az: "Panoram pəncərələr qarşısında bej divan", en: "Beige sofa in front of panoramic windows", ru: "Бежевый диван у панорамных окон" },
  { az: "Qonaq otağı, künc divan və yemək zonası", en: "Living room with a corner sofa and dining area", ru: "Гостиная с угловым диваном и столовой зоной" },
  { az: "Tünd güzgülü divar, televizor və kamin", en: "Dark mirrored wall with a TV and fireplace", ru: "Тёмная зеркальная стена с телевизором и камином" },
  { az: "Kreslolar və işıqlandırılmış vitrinlər", en: "Armchairs and illuminated display cabinets", ru: "Кресла и витрины с подсветкой" },
  { az: "Yemək masası və akvarium", en: "Dining table and aquarium", ru: "Обеденный стол и аквариум" },
  { az: "Yemək masası və açıq bar şkafı", en: "Dining table and open bar cabinet", ru: "Обеденный стол и открытый барный шкаф" },
  { az: "Yaşıl mətbəx və qara mərmər ada", en: "Green kitchen with a black marble island", ru: "Зелёная кухня с островом из чёрного мрамора" },
  { az: "Mətbəx adası və xətti çilçıraq", en: "Kitchen island and a looped pendant light", ru: "Кухонный остров и подвесной светильник" },
  { az: "Mətbəxin iş zonası", en: "Kitchen worktop area", ru: "Рабочая зона кухни" },
  { az: "Mətbəxdə divan və yemək yeri", en: "Sofa and dining area in the kitchen", ru: "Диван и обеденная зона на кухне" },
  { az: "Giriş holu və işıqlı nişdə heykəl", en: "Entrance hall with a sculpture in a lit niche", ru: "Холл со скульптурой в нише с подсветкой" },
  { az: "Giriş holundan akvariuma baxış", en: "View from the hall to the aquarium", ru: "Вид из холла на аквариум" },
  { az: "Əsas yataq otağı, çarpayı arxasında mərmər", en: "Main bedroom with marble behind the bed", ru: "Главная спальня с мрамором за кроватью" },
  { az: "Yataq otağında televizor və kamin", en: "TV and fireplace in the bedroom", ru: "Телевизор и камин в спальне" },
  { az: "Pəncərə yanında kreslo", en: "Armchair by the window", ru: "Кресло у окна" },
  { az: "Qarderob və dəyirmi güzgü", en: "Dressing room with a round mirror", ru: "Гардеробная с круглым зеркалом" },
  { az: "Sərbəst dayanan vanna", en: "Freestanding bathtub", ru: "Отдельно стоящая ванна" },
  { az: "Dəyirmi güzgülü əlüzyuyan", en: "Washbasin with a round mirror", ru: "Умывальник с круглым зеркалом" },
  { az: "Tağvari başlıqlı uşaq çarpayısı", en: "Child's bed with an arched headboard", ru: "Детская кровать с полукруглым изголовьем" },
  { az: "Uşaq otağında iş masası", en: "Desk in the children's room", ru: "Письменный стол в детской" },
  { az: "Körpə otağı, tağ altında beşik", en: "Nursery with a cot under an arch", ru: "Детская малыша с кроваткой в арке" },
  { az: "Körpə otağında kreslo və puf", en: "Armchair and pouf in the nursery", ru: "Кресло и пуф в детской малыша" },
  { az: "Terrakota rəngli sanitar qovşaq", en: "Bathroom with terracotta cabinets", ru: "Санузел с терракотовой мебелью" },
  { az: "Qonaq sanitar qovşağı, mərmər əlüzyuyan", en: "Guest bathroom with a marble washbasin", ru: "Гостевой санузел с мраморным умывальником" },
  { az: "Eyvan, dəyirmi masa və yaşıllıq", en: "Balcony with a round table and greenery", ru: "Балкон с круглым столом и зеленью" },
  { az: "Eyvanda künc divan", en: "Corner sofa on the balcony", ru: "Угловой диван на балконе" },
];

// Same for /images/projects/admitt/01.jpg, 02.jpg, ...
const ADMITT_ALTS: Localized[] = [
  { az: "Resepsiya, daş divar və şüşə qapı", en: "Reception desk, stone wall and glass door", ru: "Стойка ресепшен, каменная стена и стеклянная дверь" },
  { az: "İkinci mərtəbənin açıq qalereyası olan qəbul zonası", en: "Reception area below the open second floor", ru: "Зона приёма с открытым вторым этажом" },
  { az: "Divarda taxta dünya xəritəsi", en: "Wooden world map on the wall", ru: "Деревянная карта мира на стене" },
  { az: "Giriş qapısı və gözləmə yeri", en: "Entrance door and waiting area", ru: "Входная дверь и зона ожидания" },
  { az: "Dəhliz və şüşə qapılar", en: "Corridor with glass doors", ru: "Коридор со стеклянными дверями" },
  { az: "Dəhlizdən girişə baxış", en: "View down the corridor to the entrance", ru: "Вид из коридора на вход" },
  { az: "İclas otağı, uzun masa və terrakota rəngli kreslolar", en: "Meeting room with a long table and terracotta chairs", ru: "Переговорная с длинным столом и терракотовыми креслами" },
  { az: "İclas otağından pəncərəyə baxış", en: "Meeting room towards the window", ru: "Переговорная с видом на окно" },
  { az: "İclas otağı və ikinci mərtəbənin şüşəli otağı", en: "Meeting room below the glazed office", ru: "Переговорная под застеклённым кабинетом" },
  { az: "Yaşıl görüş otağı", en: "Green meeting room", ru: "Зелёная переговорная" },
  { az: "Qum rəngli görüş otağı", en: "Sand-coloured meeting room", ru: "Песочная переговорная" },
  { az: "Mavi görüş otağı", en: "Blue meeting room", ru: "Синяя переговорная" },
  { az: "Fasad boyunca iş yerləri", en: "Desks along the glazed facade", ru: "Рабочие места вдоль фасада" },
  { az: "Metal karkaslı rəf", en: "Shelving with a steel frame", ru: "Стеллаж на металлическом каркасе" },
  { az: "İkiqat hündürlüklü iş zonası", en: "Double-height work area", ru: "Рабочая зона с двойной высотой" },
  { az: "Açıq iş zonası, kərpic sütunlar və rəf", en: "Open work area with brick columns and shelving", ru: "Открытая рабочая зона с кирпичными колоннами и стеллажом" },
  { az: "Tünd mavi divarlı iş zonası", en: "Work area with dark blue walls", ru: "Рабочая зона с тёмно-синими стенами" },
  { az: "Səs keçirməyən danışıq kabinəsi", en: "Soundproof meeting booth", ru: "Звукоизолированная кабина для встреч" },
  { az: "Lövhə və iki sıra iş masası", en: "Whiteboard and two rows of desks", ru: "Доска и два ряда рабочих столов" },
  { az: "Spiral pilləkən və rəf", en: "Spiral staircase and shelving", ru: "Винтовая лестница и стеллаж" },
  { az: "Spiral pilləkənin yaxından görünüşü", en: "Close view of the spiral staircase", ru: "Винтовая лестница крупным планом" },
  { az: "Yemək masası olan mətbəx", en: "Kitchen with a dining table", ru: "Кухня с обеденным столом" },
  { az: "Mətbəx mebeli və iki uzun masa", en: "Kitchen units and two long tables", ru: "Кухонный гарнитур и два длинных стола" },
  { az: "Mətbəxdən iş zonasına baxış", en: "View from the kitchen to the work area", ru: "Вид из кухни на рабочую зону" },
  { az: "Geyinmə otağı", en: "Locker room", ru: "Гардеробная" },
  { az: "Geyinmə otağında skamya və şkaflar", en: "Bench and lockers in the locker room", ru: "Скамья и шкафчики в гардеробной" },
  { az: "Dairəvi güzgülü sanitar qovşaq", en: "Washroom with a round mirror", ru: "Санузел с круглым зеркалом" },
  { az: "Mavi divarlı sanitar qovşaq", en: "Washroom with blue walls", ru: "Санузел с синими стенами" },
  { az: "İkinci mərtəbədə iş zonası", en: "Work area on the second floor", ru: "Рабочая зона на втором этаже" },
  { az: "İkinci mərtəbədə pilləkən və iş yerləri", en: "Staircase and desks on the second floor", ru: "Лестница и рабочие места на втором этаже" },
  { az: "İkinci mərtəbədə mavi divar yazısı", en: "Blue wall lettering on the second floor", ru: "Надпись на синей стене второго этажа" },
  { az: "İkinci mərtəbədə pəncərə boyunca iş yerləri", en: "Desks along the windows on the second floor", ru: "Рабочие места вдоль окон на втором этаже" },
  { az: "İkinci mərtəbədə iş masaları və rəflər", en: "Desks and shelving on the second floor", ru: "Рабочие столы и стеллажи на втором этаже" },
  { az: "Rəhbər otağı", en: "Executive office", ru: "Кабинет руководителя" },
  { az: "Rəhbər otağında kərpic divar və dəyirmi masa", en: "Brick wall and round table in an executive office", ru: "Кирпичная стена и круглый стол в кабинете" },
  { az: "Rəhbər otağından pəncərəyə baxış", en: "Executive office towards the window", ru: "Кабинет руководителя с видом на окно" },
];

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
  { az: "Yataq otağından hola baxış", en: "Bedroom looking towards the passage", ru: "Спальня, вид в сторону прохода" },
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
  { az: "Nanə rəngli kafelli sanitar qovşaq", en: "Guest WC with mint tiles", ru: "Санузел с мятной плиткой" },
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

// Same for /images/projects/capital-44/01.jpg, 02.jpg, ...
const CAPITAL_ALTS: Localized[] = [
  { az: "Giriş, işıqlı yarımdairə güzgü", en: "Entrance with a backlit half-round mirror", ru: "Прихожая и зеркало-полукруг с подсветкой" },
  { az: "Girişdən mətbəxə baxış", en: "View from the entrance to the kitchen", ru: "Вид из прихожей на кухню" },
  { az: "Künc mətbəx və işıqlı rəf", en: "Corner kitchen and a backlit shelf unit", ru: "Угловая кухня и стеллаж с подсветкой" },
  { az: "Mərmər naxışlı işçi divarı olan mətbəx", en: "Kitchen with a marble-look splashback", ru: "Кухня с фартуком под мрамор" },
  { az: "Mətbəxdən girişə baxış", en: "View from the kitchen to the entrance", ru: "Вид из кухни на прихожую" },
  { az: "Girişdən qonaq otağına baxış", en: "View from the entrance to the living room", ru: "Вид из прихожей на гостиную" },
  { az: "Bej divan və abstrakt tablo", en: "Beige sofa and an abstract painting", ru: "Бежевый диван и абстрактная картина" },
  { az: "Qonaq otağı və yemək masası", en: "Living room and dining table", ru: "Гостиная и обеденный стол" },
  { az: "Pəncərə önündə yemək zonası", en: "Dining area by the window", ru: "Столовая зона у окна" },
  { az: "Haşiyəli TV divarı", en: "TV wall with mouldings", ru: "ТВ-стена с молдингами" },
  { az: "Yataq otağı, öndən görünüş", en: "The bedroom, front view", ru: "Спальня, вид спереди" },
  { az: "Yumşaq çarpayı və abstrakt tablo", en: "Upholstered bed and an abstract painting", ru: "Мягкая кровать и абстрактная картина" },
  { az: "İşıqlı güzgülü tualet masası", en: "Dressing table with a backlit mirror", ru: "Туалетный столик и зеркало с подсветкой" },
  { az: "Yataq otağında şkaf və TV", en: "Wardrobe and TV in the bedroom", ru: "Шкаф и телевизор в спальне" },
  { az: "Daş əlüzyuyan və işıqlı güzgü", en: "Stone basin and a backlit mirror", ru: "Каменная раковина и зеркало с подсветкой" },
  { az: "Əlüzyuyan və duş zonası", en: "Basin and shower area", ru: "Раковина и душевая зона" },
  { az: "Şüşə qapılı duş", en: "Shower behind a glass door", ru: "Душ за стеклянной дверью" },
  { az: "Sanitar qovşağın daş divarları", en: "Stone walls of the bathroom", ru: "Каменные стены санузла" },
];

// Same for /images/projects/bcr-197/01.jpg, 02.jpg, ...
const BCR_ALTS: Localized[] = [
  { az: "Dəhlizdə tağlı güzgü və konsol", en: "Arched mirror and console in the hall", ru: "Арочное зеркало и консоль в холле" },
  { az: "Dəhlizdən qonaq otağına baxış", en: "View along the hall to the living room", ru: "Вид из холла на гостиную" },
  { az: "Tünd ağac komod və heykəl", en: "Dark wood sideboard and a bust", ru: "Комод из тёмного дерева и бюст" },
  { az: "Dəhlizdə komod və relyefli tablo", en: "Sideboard and a relief artwork in the hall", ru: "Комод и рельефная картина в холле" },
  { az: "Dəhlizdə gömmə dolablar", en: "Built-in wardrobes in the hall", ru: "Встроенные шкафы в холле" },
  { az: "Qonaq otağı, divan və relyefli panno", en: "Living room with a sofa and a relief panel", ru: "Гостиная, диван и рельефное панно" },
  { az: "Ağac panelli TV divarı", en: "TV wall with wood panels", ru: "ТВ-стена с деревянными панелями" },
  { az: "Künc divan və kreslo", en: "Corner sofa and armchair", ru: "Угловой диван и кресло" },
  { az: "Qonaq otağının uzunluğu boyu görünüş", en: "View along the living room", ru: "Вид вдоль гостиной" },
  { az: "Yemək masası və qonaq otağı", en: "Dining table and the living room", ru: "Обеденный стол и гостиная" },
  { az: "Pəncərə önündə yemək zonası", en: "Dining area by the window", ru: "Столовая зона у окна" },
  { az: "Piano və şüşəli vitrin", en: "Piano and a glass cabinet", ru: "Пианино и стеклянная витрина" },
  { az: "Yemək masası, öndən görünüş", en: "Dining table, front view", ru: "Обеденный стол, вид спереди" },
  { az: "Ağac və açıq fasadlı mətbəx", en: "Kitchen with wood and pale fronts", ru: "Кухня с деревянными и светлыми фасадами" },
  { az: "Mətbəx, girişə baxış", en: "Kitchen, view to the door", ru: "Кухня, вид на вход" },
  { az: "Mətbəx, pəncərəyə baxış", en: "Kitchen, view to the window", ru: "Кухня, вид на окно" },
  { az: "Mətbəxdə yemək masası və TV", en: "Dining table and TV in the kitchen", ru: "Обеденный стол и телевизор на кухне" },
  { az: "Yataq otağı, bağ təsvirli divar kağızı", en: "Bedroom with garden wallpaper", ru: "Спальня с обоями в виде сада" },
  { az: "Çarpayı və kreslo", en: "Bed and armchair", ru: "Кровать и кресло" },
  { az: "Çarpayı və relyefli tablo", en: "Bed and a relief artwork", ru: "Кровать и рельефная картина" },
  { az: "Tualet masası, dairəvi güzgü və TV", en: "Dressing table, round mirror and TV", ru: "Туалетный столик, круглое зеркало и телевизор" },
  { az: "Tünd ağac qarderob, ayaqqabı və çanta rəfləri", en: "Dark wood dressing room with shoe and bag shelves", ru: "Гардеробная из тёмного дерева, полки для обуви и сумок" },
  { az: "İşıqlı rəflər və asılqanlar", en: "Lit shelves and hanging rails", ru: "Полки с подсветкой и штанги" },
  { az: "İki çarpayılı uşaq otağı", en: "Children's room with two beds", ru: "Детская с двумя кроватями" },
  { az: "Uşaq otağı, pəncərəyə baxış", en: "Children's room, view to the window", ru: "Детская, вид на окно" },
  { az: "Pəncərə önündə iki iş yeri", en: "Two desks by the window", ru: "Два рабочих места у окна" },
  { az: "Tağlı güzgü və TV", en: "Arched mirror and TV", ru: "Арочное зеркало и телевизор" },
  { az: "Açıq rəngli qarderob", en: "Pale dressing room", ru: "Светлая гардеробная" },
  { az: "Qarderobda işıqlı rəflər", en: "Lit shelves in the dressing room", ru: "Полки с подсветкой в гардеробной" },
  { az: "Dairəvi güzgü və duş", en: "Round mirror and shower", ru: "Круглое зеркало и душ" },
  { az: "Şüşə arakəsməli duş", en: "Shower behind glass", ru: "Душ за стеклом" },
  { az: "Kərpic divarlı uşaq otağı", en: "Children's room with a brick wall", ru: "Детская с кирпичной стеной" },
  { az: "İş yeri və çarpayı", en: "Desk and bed", ru: "Рабочее место и кровать" },
  { az: "Göy çarpayı və işıqlı rəf", en: "Blue bed and a lit shelf unit", ru: "Синяя кровать и стеллаж с подсветкой" },
  { az: "TV zonası və kərpic divar", en: "TV area and the brick wall", ru: "ТВ-зона и кирпичная стена" },
  { az: "Çarpayı və boz dolab", en: "Bed and a grey wardrobe", ru: "Кровать и серый шкаф" },
  { az: "İki əlüzyuyan və enli güzgü", en: "Double basin and a wide mirror", ru: "Двойная раковина и широкое зеркало" },
  { az: "Duş və asma unitaz", en: "Shower and wall-hung toilet", ru: "Душ и подвесной унитаз" },
  { az: "Camaşırxana, bağlı dolablar", en: "Laundry with closed cabinets", ru: "Постирочная с закрытыми шкафами" },
  { az: "Camaşırxana, dolabların içi", en: "Laundry, inside the cabinets", ru: "Постирочная, шкафы внутри" },
];

// Same for /images/projects/jeff/01.jpg, 02.jpg, ...
const JEFF_ALTS: Localized[] = [
  { az: "Sarı divanlı istirahət zonası", en: "Lounge with yellow sofas", ru: "Лаунж с жёлтыми диванами" },
  { az: "Yaşıl çıraqlar altında qəbul masası", en: "Reception desk under green lamps", ru: "Стойка приёма под зелёными светильниками" },
  { az: "Qəbul masası və istirahət zonası", en: "Reception desk and lounge", ru: "Стойка приёма и лаунж" },
  { az: "Qəbul zonası və istiqamət lövhəsi", en: "Reception area with a direction sign", ru: "Зона приёма с указателем" },
  { az: "Qəbul masasından istirahət zonasına baxış", en: "View from the reception to the lounge", ru: "Вид от стойки приёма на лаунж" },
  { az: "Qırmızı divar və sarı divanlar", en: "Red wall and yellow sofas", ru: "Красная стена и жёлтые диваны" },
  { az: "Sarı divanlar və auditoriya qapısı", en: "Yellow sofas and a classroom door", ru: "Жёлтые диваны и дверь аудитории" },
  { az: "Qəhvə nöqtəsi", en: "Coffee point", ru: "Кофейная стойка" },
  { az: "Qəhvə nöqtəsi və sarı divan", en: "Coffee point and a yellow sofa", ru: "Кофейная стойка и жёлтый диван" },
  { az: "İstirahət zonasından qəbula baxış", en: "View from the lounge to the reception", ru: "Вид из лаунжа на стойку приёма" },
  { az: "Qəbul zonası və dəhliz", en: "Reception area and corridor", ru: "Зона приёма и коридор" },
  { az: "Bitkili amfiteatr oturacaqları", en: "Tiered seating with plants", ru: "Амфитеатр с живыми растениями" },
  { az: "Amfiteatr və rəngli puflar", en: "Tiered seating and coloured poufs", ru: "Амфитеатр и цветные пуфы" },
  { az: "Auditoriyaların qarşısında rəngli puflar", en: "Coloured poufs by the classrooms", ru: "Цветные пуфы у аудиторий" },
  { az: "Sarı panelli otaq", en: "Room clad in yellow panels", ru: "Объём с жёлтыми панелями" },
  { az: "Lift holu", en: "Lift lobby", ru: "Лифтовый холл" },
  { az: "Liftlər və mərmər detallar", en: "Lifts with marble details", ru: "Лифты с мраморными деталями" },
  { az: "Neon balinalı sanitar qovşaq", en: "Washroom with a neon whale", ru: "Санузел с неоновым китом" },
  { az: "Mavi sanitar qovşaq", en: "Blue washroom", ru: "Синий санузел" },
  { az: "Neon pişikli sanitar qovşaq", en: "Washroom with a neon cat", ru: "Санузел с неоновой кошкой" },
  { az: "Çəhrayı sanitar qovşaq", en: "Pink washroom", ru: "Розовый санузел" },
];

// Same for /images/projects/oukitel/01.jpg, 02.jpg, ...
const OUKITEL_ALTS: Localized[] = [
  { az: "İşıqlı dalğa xətti olan piştaxta", en: "Counter with a glowing wave", ru: "Стойка со светящейся волной" },
  { az: "Piştaxtanın ön görünüşü", en: "Front view of the counter", ru: "Стойка, вид спереди" },
  { az: "Piştaxta və uzun ekran", en: "Counter with a long screen", ru: "Стойка с длинным экраном" },
  { az: "Piştaxtada telefonların düzülüşü", en: "Phones displayed on the counter", ru: "Выкладка телефонов на стойке" },
  { az: "Dairəvi stend və silindrik ekran", en: "Round stand with a cylinder screen", ru: "Круглый стенд с цилиндрическим экраном" },
  { az: "Dairəvi stenddə planşetlər və saatlar", en: "Tablets and watches on the round stand", ru: "Планшеты и часы на круглом стенде" },
  { az: "Dairəvi stendin ön görünüşü", en: "Front view of the round stand", ru: "Круглый стенд, вид спереди" },
  { az: "Dairəvi stendin yuxarıdan görünüşü", en: "Round stand from above", ru: "Круглый стенд, вид сверху" },
];

// Same for /images/projects/badamdar-159/01.jpg, 02.jpg, ...
const BADAMDAR_ALTS: Localized[] = [
  { az: "Künc divanı olan qonaq otağı", en: "Living room with a corner sofa", ru: "Гостиная с угловым диваном" },
  { az: "İşıqlı ağac rəflər arasında televizor divarı", en: "TV wall between lit wooden shelves", ru: "ТВ-зона между деревянными полками с подсветкой" },
  { az: "Divan və yemək zonası", en: "Sofa and dining area", ru: "Диван и столовая зона" },
  { az: "Böyük yemək masası və güzgü", en: "Large dining table and a mirror", ru: "Большой обеденный стол и зеркало" },
  { az: "Ada və ağac fasadlı mətbəx", en: "Kitchen with an island and wooden fronts", ru: "Кухня с островом и деревянными фасадами" },
  { az: "Mətbəx və şüşəli sürüşən qapı", en: "Kitchen and glazed partition doors", ru: "Кухня и стеклянные двери-перегородки" },
  { az: "Girişdə konsol və güzgülər", en: "Console and mirrors by the entrance", ru: "Консоль и зеркала у входа" },
  { az: "Dəhlizdə relyefli rəsm", en: "Textured painting in the hall", ru: "Рельефная картина в холле" },
  { az: "Boz çarpayı və iş masası", en: "Grey bed and a desk", ru: "Серая кровать и рабочий стол" },
  { az: "Yataq otağında iş yeri", en: "Desk in the bedroom", ru: "Рабочее место в спальне" },
  { az: "Kreslo və qara kitab rəfi", en: "Armchair and a black bookcase", ru: "Кресло и чёрный стеллаж" },
  { az: "Televizor və bəzənmə masası", en: "TV and dressing table", ru: "ТВ-зона и туалетный столик" },
  { az: "Çarpayı və asma çıraq", en: "Bed and a pendant lamp", ru: "Кровать и подвесной светильник" },
  { az: "Uşaq otağında iş masası", en: "Desk in the children's room", ru: "Рабочий стол в детской" },
  { az: "Uşaq otağında televizor və yeşiklər", en: "TV and storage baskets in the children's room", ru: "ТВ-зона и ящики для хранения в детской" },
  { az: "Dovşan rəsmli uşaq otağı", en: "Children's room with a rabbit print", ru: "Детская с портретом кролика" },
  { az: "Sərbəst duran vanna və yaşıl kafel", en: "Freestanding bath and green tiles", ru: "Отдельностоящая ванна и зелёная плитка" },
  { az: "Oval güzgü və əlüzyuyan", en: "Oval mirror and washbasin", ru: "Овальное зеркало и раковина" },
];

// Same for /images/projects/rr-72/01.jpg, 02.jpg, ...
const RR_ALTS: Localized[] = [
  { az: "Açıq rəngli divan və mətbəx", en: "Light sofa and the kitchen", ru: "Светлый диван и кухня" },
  { az: "Kamin və kitab rəfləri", en: "Fireplace and bookshelves", ru: "Камин и книжные полки" },
  { az: "Kamin yanında kreslo", en: "Armchair by the fireplace", ru: "Кресло у камина" },
  { az: "Künc divan və dəyirmi masa", en: "Corner sofa and a round table", ru: "Угловой диван и круглый столик" },
  { az: "Mətbəx və şərab rəfli ada", en: "Kitchen and an island with a wine rack", ru: "Кухня и остров с винной полкой" },
  { az: "Adanın ön görünüşü", en: "Front view of the island", ru: "Остров, вид спереди" },
  { az: "Pəncərə qarşısında yemək masası", en: "Dining table by the window", ru: "Обеденный стол у окна" },
  { az: "Mətbəx adasından yemək zonasına baxış", en: "View from the island to the dining area", ru: "Вид от острова на столовую зону" },
  { az: "Girişdə konsol və dəyirmi güzgü", en: "Console and a round mirror by the entrance", ru: "Консоль и круглое зеркало у входа" },
  { az: "Dəhlizdə divar şkafı", en: "Built-in wardrobe in the hall", ru: "Встроенный шкаф в холле" },
  { az: "Relyefli rəsmli yataq otağı", en: "Bedroom with a relief painting", ru: "Спальня с рельефной картиной" },
  { az: "Çarpayı və şüşəli qapılar", en: "Bed and glazed doors", ru: "Кровать и остеклённые двери" },
  { az: "Yataq otağından qonaq otağına baxış", en: "Bedroom towards the living room", ru: "Спальня, вид на гостиную" },
  { az: "Bəzənmə masası və televizor", en: "Dressing table and TV", ru: "Туалетный столик и телевизор" },
  { az: "Ayaqqabı rəfləri olan qarderob", en: "Dressing room with shoe shelves", ru: "Гардеробная с полками для обуви" },
  { az: "İşıqlandırılmış qarderob", en: "Lit dressing room", ru: "Гардеробная с подсветкой" },
  { az: "Vanna və yaşıl kafel", en: "Bath and green tiles", ru: "Ванна и зелёная плитка" },
  { az: "Əlüzyuyan və bürünc güzgü", en: "Washbasin and a bronze mirror", ru: "Раковина и зеркало в бронзовой раме" },
  { az: "Yaşıl kafelli duş", en: "Shower with green tiles", ru: "Душ с зелёной плиткой" },
  { az: "Əlüzyuyanın ön görünüşü", en: "Front view of the washbasin", ru: "Раковина, вид спереди" },
  { az: "Camaşırxana", en: "Laundry", ru: "Постирочная" },
  { az: "Camaşırxanada şkaf", en: "Wardrobe in the laundry", ru: "Шкаф в постирочной" },
  { az: "Mozaik masalı eyvan", en: "Balcony with a mosaic table", ru: "Балкон с мозаичным столиком" },
  { az: "Eyvanda canlı bitkilər", en: "Living plants on the balcony", ru: "Живые растения на балконе" },
];

// Same for /images/projects/sahara/01.jpg, 02.jpg, ...
const SAHARA_ALTS: Localized[] = [
  { az: "Örtülü terrasda masalar", en: "Tables on the glazed terrace", ru: "Столики на крытой террасе" },
  { az: "Kafe zalının ümumi görünüşü", en: "The café hall", ru: "Общий вид зала кафе" },
  { az: "Taclı rəfləri olan bar piştaxtası", en: "Bar counter with arched shelves", ru: "Барная стойка с арочными полками" },
  { az: "İşıqlı dairəvi güzgülər və oturacaqlar", en: "Round lit mirrors above the seating", ru: "Круглые зеркала с подсветкой над диванами" },
  { az: "Ağac ətrafında dairəvi divan", en: "Round sofa with a tree", ru: "Круглый диван с деревом" },
  { az: "Asma kreslo və yaşıl divar", en: "Hanging chair and a green wall", ru: "Подвесное кресло и зелёная стена" },
  { az: "Bitkilər altında oturacaq", en: "Bench below the plants", ru: "Диван под живыми растениями" },
  { az: "Dairəvi güzgü və masalar", en: "Round mirror and tables", ru: "Круглое зеркало и столики" },
  { az: "Zalın bitkili divarı", en: "Hall wall with plants", ru: "Стена зала с растениями" },
  { az: "Masa və kağız çıraq", en: "Table and a paper lamp", ru: "Столик и бумажный светильник" },
  { az: "Kərpic taclı divar", en: "Wall with brick arches", ru: "Стена с кирпичными арками" },
  { az: "Qəhvə masası yuxarıdan", en: "Coffee table from above", ru: "Кофейный столик сверху" },
  { az: "Zaldan terrasa baxış", en: "View from the hall to the terrace", ru: "Вид из зала на террасу" },
  { az: "Terrasda masalar", en: "Tables on the terrace", ru: "Столики на террасе" },
  { az: "Terrasda istirahət guşəsi", en: "Lounge corner on the terrace", ru: "Лаунж-зона на террасе" },
  { az: "Giriş yanında iki nəfərlik masa", en: "Table for two by the entrance", ru: "Столик у входа" },
  { az: "Şüşə vitrin qarşısında masa", en: "Table by the glass front", ru: "Столик у витрины" },
  { az: "Kafenin fasadı", en: "Front of the café", ru: "Фасад кафе" },
  { az: "Terrasın küçədən görünüşü", en: "The terrace from the street", ru: "Терраса с улицы" },
];

// Same for /images/projects/roseville-206/01.jpg, 02.jpg, ...
const ROSEVILLE_ALTS: Localized[] = [
  { az: "Qonaq və yemək zonası", en: "Living and dining area", ru: "Гостиная и столовая зона" },
  { az: "Qonaq otağında divan", en: "Sofa in the living room", ru: "Диван в гостиной" },
  { az: "Kamin və televizor divarı", en: "Fireplace and TV wall", ru: "Камин и ТВ-стена" },
  { az: "Relyefli panel qarşısında yemək masası", en: "Dining table in front of a relief panel", ru: "Обеденный стол перед рельефным панно" },
  { az: "Qonaq otağının ümumi görünüşü", en: "Overall view of the living room", ru: "Общий вид гостиной" },
  { az: "Divan və kamin", en: "Sofa and fireplace", ru: "Диван и камин" },
  { az: "Adalı mətbəx", en: "Kitchen with an island", ru: "Кухня с островом" },
  { az: "Mətbəx dolabları", en: "Kitchen cabinets", ru: "Кухонный гарнитур" },
  { az: "Mətbəxdən yemək zonasına baxış", en: "View from the kitchen to the dining area", ru: "Вид из кухни на обеденную зону" },
  { az: "Mətbəxdə yemək masası", en: "Dining table in the kitchen", ru: "Обеденный стол на кухне" },
  { az: "Yemək masasının yaxın görünüşü", en: "The dining table up close", ru: "Обеденный стол крупнее" },
  { az: "Holl və taclı güzgü", en: "Hall with an arched mirror", ru: "Холл с арочным зеркалом" },
  { az: "Mərmər haşiyəli dəhliz", en: "Hallway with a marble border", ru: "Коридор с мраморным бордюром" },
  { az: "Holldə konsol və rəsm", en: "Console and painting in the hall", ru: "Консоль и картина в холле" },
  { az: "Əsas yataq otağı", en: "Main bedroom", ru: "Главная спальня" },
  { az: "Yataq və daş panel", en: "Bed and stone panel", ru: "Кровать и каменная панель" },
  { az: "Pəncərə yanında istirahət guşəsi", en: "Sitting corner by the window", ru: "Уголок отдыха у окна" },
  { az: "Qarderob otağı", en: "Dressing room", ru: "Гардеробная" },
  { az: "Əsas hamam otağı", en: "Main bathroom", ru: "Главная ванная" },
  { az: "Duş zonası", en: "Shower area", ru: "Душевая зона" },
  { az: "Oğlanın yataq otağı", en: "Son's bedroom", ru: "Комната сына" },
  { az: "Əlavə yataq otağı", en: "Second bedroom", ru: "Дополнительная спальня" },
  { az: "Qonaq hamamı", en: "Guest bathroom", ru: "Гостевой санузел" },
  { az: "Qonaq hamamında duş", en: "Shower in the guest bathroom", ru: "Душ в гостевом санузле" },
];

// Same for /images/projects/panorama-79/01.jpg, 02.jpg, ...
const PANORAMA_ALTS: Localized[] = [
  { az: "Qonaq otağı və yemək masası", en: "Living room and dining table", ru: "Гостиная и обеденный стол" },
  { az: "Televizor divarı", en: "TV wall", ru: "ТВ-зона" },
  { az: "Qonaq otağının uzununa görünüşü", en: "The living room lengthwise", ru: "Гостиная вдоль" },
  { az: "Dairəvi yemək masası", en: "Round dining table", ru: "Круглый обеденный стол" },
  { az: "Mətbəx", en: "Kitchen", ru: "Кухня" },
  { az: "Bar oturacaqlı ada", en: "Island with bar seating", ru: "Остров с барными стульями" },
  { az: "Mətbəxin uzununa görünüşü", en: "The kitchen lengthwise", ru: "Кухня вдоль" },
  { az: "Mətbəxdən qonaq otağına baxış", en: "View from the kitchen to the living room", ru: "Вид из кухни на гостиную" },
  { az: "İşıqlı dairəvi güzgü olan giriş", en: "Entrance with a round lit mirror", ru: "Прихожая с круглым зеркалом" },
  { az: "Dəhliz", en: "Hallway", ru: "Коридор" },
  { az: "Əsas yataq otağı", en: "Main bedroom", ru: "Главная спальня" },
  { az: "Yataq və divar panelləri", en: "Bed and wall panels", ru: "Кровать и стеновые панели" },
  { az: "Yataq otağında kreslo", en: "Armchair in the bedroom", ru: "Кресло в спальне" },
  { az: "Makiyaj masası və televizor", en: "Dressing table and TV", ru: "Туалетный столик и ТВ-зона" },
  { az: "Qarderob", en: "Dressing room", ru: "Гардеробная" },
  { az: "Qarderob rəfləri", en: "Dressing room shelves", ru: "Полки гардеробной" },
  { az: "İkinci yataq otağı", en: "Second bedroom", ru: "Вторая спальня" },
  { az: "İş masası", en: "Desk", ru: "Рабочий стол" },
  { az: "Çarpayı guşəsi", en: "Bed corner", ru: "Зона кровати" },
  { az: "Hamam otağı", en: "Bathroom", ru: "Ванная комната" },
  { az: "Duş zonası", en: "Shower area", ru: "Душевая зона" },
];

// Same for /images/projects/evim-116/01.jpg, 02.jpg, ...
const EVIM_ALTS: Localized[] = [
  { az: "Adalı ağ mətbəx", en: "White kitchen with an island", ru: "Белая кухня с островом" },
  { az: "Yemək masası və divar panosu", en: "Dining table and wall art", ru: "Обеденный стол и панно" },
  { az: "Yemək zonasından girişə baxış", en: "View from the dining area to the entrance", ru: "Вид из столовой на вход" },
  { az: "Künc divan", en: "Corner sofa", ru: "Угловой диван" },
  { az: "Mərmər televizor divarı", en: "Marble TV wall", ru: "ТВ-стена под мрамор" },
  { az: "Mətbəx adası", en: "Kitchen island", ru: "Кухонный остров" },
  { az: "Bar oturacaqları", en: "Bar stools", ru: "Барные стулья" },
  { az: "Taclı şüşə qapılar", en: "Arched glass doors", ru: "Арочные стеклянные двери" },
  { az: "Girişdə işıqlı güzgü", en: "Lit mirror in the entrance hall", ru: "Зеркало с подсветкой в прихожей" },
  { az: "Əsas yataq otağı", en: "Main bedroom", ru: "Главная спальня" },
  { az: "Yataq otağında iş guşəsi", en: "Desk in the bedroom", ru: "Рабочий уголок в спальне" },
  { az: "Makiyaj masası və televizor", en: "Dressing table and TV", ru: "Туалетный столик и ТВ-зона" },
  { az: "Yataq və iş guşəsi", en: "Bed and desk", ru: "Кровать и рабочий уголок" },
  { az: "Qarderob", en: "Dressing room", ru: "Гардеробная" },
  { az: "Qarderob rəfləri", en: "Dressing room shelves", ru: "Полки гардеробной" },
  { az: "Uşaq otağında iş masası", en: "Desk in the children's room", ru: "Рабочий стол в детской" },
  { az: "Uşaq otağında çarpayı", en: "Bed in the children's room", ru: "Кровать в детской" },
  { az: "Yaşıl kafelli əsas hamam", en: "Main bathroom with green tiles", ru: "Главный санузел с зелёной плиткой" },
  { az: "Duş zonası", en: "Shower area", ru: "Душевая зона" },
  { az: "Ümumi hamamda dairəvi güzgü", en: "Round mirror in the second bathroom", ru: "Круглое зеркало во втором санузле" },
  { az: "Ümumi hamamda duş", en: "Shower in the second bathroom", ru: "Душ во втором санузле" },
];

// Same for /images/projects/bayil-ofis/01.jpg, 02.jpg, ...
const BAYIL_OFFICE_ALTS: Localized[] = [
  { az: "Ay panosu olan qonaq zonası", en: "Lounge with a moon panel", ru: "Лаунж с панно «Луна»" },
  { az: "Akvarium və motosikl", en: "Aquarium and motorcycle", ru: "Аквариум и мотоцикл" },
  { az: "Daş haşiyəli televizor divarı", en: "TV wall framed with stone", ru: "ТВ-стена в каменной раме" },
  { az: "Qonaq zonasından iclas otağına baxış", en: "View from the lounge to the meeting room", ru: "Вид из лаунжа на переговорную" },
  { az: "İşıqlı güzgü və asılqan", en: "Lit mirror and coat rack", ru: "Зеркало с подсветкой и вешалка" },
  { az: "Ağac panelli divar", en: "Wood-panelled wall", ru: "Стена с деревянными панелями" },
  { az: "İclas masası", en: "Meeting table", ru: "Переговорный стол" },
  { az: "Bar divarı", en: "Bar wall", ru: "Барная стена" },
  { az: "Hamam otağı", en: "Bathroom", ru: "Санузел" },
  { az: "Duş zonası", en: "Shower area", ru: "Душевая зона" },
];

// Same for /images/projects/dinner-134/01.jpg, 02.jpg, ...
const DINNER_134_ALTS: Localized[] = [
  { az: "Terraslı fasad", en: "Front with the terrace", ru: "Фасад с террасой" },
  { az: "Açıq terras", en: "Open terrace", ru: "Открытая терраса" },
  { az: "Zal və satış piştaxtası", en: "The hall and the counter", ru: "Зал и стойка" },
  { az: "Zaldan terrasa baxış", en: "View from the hall to the terrace", ru: "Вид из зала на террасу" },
  { az: "Piştaxta və mətbəx pəncərəsi", en: "Counter and kitchen window", ru: "Стойка и окно на кухню" },
  { az: "Ağac reykalı blok", en: "Wood-slatted block", ru: "Блок с деревянными рейками" },
  { az: "Mətbəxə keçid", en: "Passage to the kitchen", ru: "Проход к кухне" },
  { az: "Mətbəx", en: "Kitchen", ru: "Кухня" },
  { az: "Taclı güzgü", en: "Arched mirror", ru: "Арочное зеркало" },
  { az: "Sanitar qovşağı", en: "Restroom", ru: "Санузел" },
];

// Same for /images/projects/dinner-176/01.jpg, 02.jpg, ...
const DINNER_176_ALTS: Localized[] = [
  { az: "Loqo divarı və masalar", en: "Logo wall and tables", ru: "Стена с логотипом и столики" },
  { az: "Satış piştaxtası", en: "The counter", ru: "Стойка заказа" },
  { az: "Girişdən zala baxış", en: "View of the hall from the entrance", ru: "Вид зала от входа" },
  { az: "Zaldan girişə baxış", en: "View from the hall to the entrance", ru: "Вид из зала на вход" },
  { az: "Divar boyu oturacaqlar", en: "Seating along the wall", ru: "Посадка вдоль стены" },
  { az: "Daş faktura və divan", en: "Stone texture and bench", ru: "Каменная фактура и диван" },
  { az: "Zalın mərkəzində masalar", en: "Tables in the middle of the hall", ru: "Столы в центре зала" },
  { az: "Ağac reykalı künc", en: "Corner with wood slats", ru: "Угол с деревянными рейками" },
  { az: "Ağac reykalı blok", en: "Wood-slatted block", ru: "Блок с деревянными рейками" },
  { az: "Pəncərə yanında masalar", en: "Tables by the window", ru: "Столы у окна" },
  { az: "Narıncı tac və içki guşəsi", en: "Orange arch and drinks corner", ru: "Оранжевая арка и зона напитков" },
  { az: "Açıq mətbəx pəncərəsi", en: "Open kitchen window", ru: "Окно открытой кухни" },
  { az: "İşıqlı oval güzgü", en: "Lit oval mirror", ru: "Овальное зеркало с подсветкой" },
  { az: "Sanitar qovşağı", en: "Restroom", ru: "Санузел" },
];

export const projects: Project[] = [
  {
    slug: "dinner-176",
    category: "hospitality",
    style: { az: "Loft elementli müasir üslub", en: "Modern with loft accents", ru: "Современный с элементами лофта" },
    featured: true,
    year: 2025,
    areaM2: 176.7,
    location: { az: "Ağ Şəhər, Bakı", en: "White City, Baku", ru: "Белый город, Баку" },
    title: { az: "DINNER 176", en: "DINNER 176", ru: "DINNER 176" },
    summary: { az: "Narıncı hava kanalları və açıq mətbəxi olan dönər restoranı.", en: "A döner restaurant with orange ducts and an open kitchen.", ru: "Ресторан дёнера с оранжевыми воздуховодами и открытой кухней." },
    description: {
      az: "Bakının Ağ Şəhər ərazisindəki restoran loft elementləri olan müasir üslubda tərtib olunub. Uzun zal boyunca davam edən oturacaq sırası qonaqları girişdən arxa hissəyə aparır, mətbəx isə iri pəncərələr vasitəsilə açıq qalır.\n\nBeton tavan, faktura daş və açıq döşəmə neytral fon yaradır, təbii ağac isə ona istilik qatır. Narıncı hava kanalları və eyni rəngli tac brendin rəngini interyerə daşıyır və məkanın əsas vurğusuna çevrilir.",
      en: "The restaurant in Baku's White City is designed in a modern style with loft accents. A long row of seating leads guests from the entrance to the back of the hall, while the kitchen stays open to view through large windows.\n\nThe concrete ceiling, textured stone and pale floor form a neutral background, and natural wood warms it. Orange ducts and an arch in the same shade bring the brand colour into the interior and become its main accent.",
      ru: "Ресторан в Белом городе в Баку оформлен в современном стиле с элементами лофта. Длинный ряд посадки ведёт гостей от входа вглубь зала, а кухня остаётся на виду благодаря большим окнам.\n\nБетонный потолок, фактурный камень и светлый пол создают нейтральный фон, а натуральное дерево добавляет тепла. Оранжевые воздуховоды и арка того же оттенка переносят в интерьер цвет бренда и становятся его главным акцентом.",
    },
    renders: true,
    cover: img("/images/projects/dinner-176/01.jpg", DINNER_176_ALTS[0]),
    images: DINNER_176_ALTS.map((alt, i) => img(`/images/projects/dinner-176/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/dinner-176/plan.svg",
      width: 462,
      height: 209,
      noDemolition: true,
      alt: { az: "Restoranın mebel planı", en: "Furniture plan of the restaurant", ru: "План ресторана с мебелью" },
    },
  },
  {
    slug: "dinner-134",
    category: "hospitality",
    style: { az: "Müasir", en: "Contemporary", ru: "Современный" },
    featured: true,
    year: 2024,
    areaM2: 134,
    location: { az: "Bakı", en: "Baku", ru: "Баку" },
    title: { az: "DINNER 134", en: "DINNER 134", ru: "DINNER 134" },
    summary: { az: "Açıq mətbəxi və terrası olan dönər restoranı.", en: "A döner restaurant with an open kitchen and a terrace.", ru: "Ресторан дёнера с открытой кухней и террасой." },
    description: {
      az: "Bakıdakı restoran işıqlı müasir üslubda tərtib olunub. Zal terrasdan şüşə vitrinlə ayrılır, buna görə hər iki hissə bir məkan kimi qəbul edilir. Mətbəx böyük pəncərə vasitəsilə qonaqların gözü qarşısında işləyir.\n\nAğ divarlar, təbii ağac reykalar, faktura daş və terrasso sakit fon yaradır. Yaşıl bitkilər və loqonun qızılı detalı bu fonda vurğuya çevrilir.",
      en: "The restaurant in Baku is designed in a light contemporary style. A glazed front separates the hall from the terrace, so both parts read as one space. The kitchen works in full view of the guests behind a large window.\n\nWhite walls, natural wood slats, textured stone and terrazzo create a calm background. Greenery and the golden detail of the logo stand out against it.",
      ru: "Ресторан в Баку оформлен в светлом современном стиле. Зал отделён от террасы стеклянной витриной, поэтому обе части воспринимаются как одно пространство. Кухня работает на глазах у гостей за большим окном.\n\nБелые стены, рейки из натурального дерева, фактурный камень и терраццо создают спокойный фон. Живая зелень и золотистая деталь логотипа выделяются на нём как акценты.",
    },
    renders: true,
    cover: img("/images/projects/dinner-134/01.jpg", DINNER_134_ALTS[0]),
    images: DINNER_134_ALTS.map((alt, i) => img(`/images/projects/dinner-134/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/dinner-134/plan.svg",
      width: 721,
      height: 465,
      noDemolition: true,
      alt: { az: "Restoranın və terrasın mebel planı", en: "Furniture plan of the restaurant and the terrace", ru: "План ресторана и террасы с мебелью" },
    },
  },
  {
    slug: "bayil-ofis",
    category: "commercial",
    style: { az: "Loft elementli müasir üslub", en: "Modern with loft accents", ru: "Современный с элементами лофта" },
    featured: true,
    year: 2024,
    location: { az: "Bakı", en: "Baku", ru: "Баку" },
    title: { az: "BAYIL OFFICE", en: "BAYIL OFFICE", ru: "BAYIL OFFICE" },
    summary: { az: "Qonaq zonası və iclas otağı olan şəxsi ofis.", en: "A private office with a lounge and a meeting room.", ru: "Частный офис с лаунжем и переговорной." },
    description: {
      az: "Bakıdakı ofis loft elementləri olan müasir üslubda tərtib olunub. Mərkəzdə qonaqların qarşılanması üçün geniş divan zonası, onun yanında isə bar divarı olan on nəfərlik iclas otağı yerləşir.\n\nQara tavan, açıq mühəndis xətləri və faktura suvaq xarakter yaradır, tünd ağac, mərmər və yaş yosunlu akvarium isə məkanı yumşaldır. Motosikllər və işıqlı ay panosu interyerin əsas vurğularıdır.",
      en: "The office in Baku is designed in a modern style with loft accents. A large sofa area for receiving guests is at its centre, with a ten-seat meeting room and a bar wall next to it.\n\nThe black ceiling, exposed services and textured plaster set the character, while dark wood, marble and a planted aquarium soften it. Motorcycles and a lit moon panel are the main accents of the interior.",
      ru: "Офис в Баку оформлен в современном стиле с элементами лофта. В центре находится просторная диванная зона для приёма гостей, рядом расположена переговорная на десять мест с барной стеной.\n\nЧёрный потолок, открытые коммуникации и фактурная штукатурка задают характер, а тёмное дерево, мрамор и аквариум с живыми растениями смягчают его. Мотоциклы и панно с луной стали главными акцентами интерьера.",
    },
    renders: true,
    cover: img("/images/projects/bayil-ofis/01.jpg", BAYIL_OFFICE_ALTS[0]),
    images: BAYIL_OFFICE_ALTS.map((alt, i) => img(`/images/projects/bayil-ofis/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/bayil-ofis/plan.svg",
      width: 880,
      height: 707,
      noDemolition: true,
      stages: [
        { az: "Məkan", en: "Space", ru: "Пространство" },
        { az: "Arakəsmələr", en: "Partitions", ru: "Перегородки" },
        { az: "Final", en: "Final", ru: "Финал" },
      ],
      alt: { az: "Ofisin mebel planı", en: "Furniture plan of the office", ru: "План офиса с мебелью" },
    },
  },
  {
    slug: "evim-116",
    category: "residential",
    style: MODERN_CLASSIC,
    featured: true,
    year: 2023,
    areaM2: 116.2,
    location: { az: "«Evim Residence» yaşayış kompleksi, Bakı", en: "Evim Residence, Baku", ru: "Жилой комплекс Evim Residence, Баку" },
    title: { az: "EVIM 116", en: "EVIM 116", ru: "EVIM 116" },
    summary: { az: "Açıq mətbəx-salonu olan işıqlı ailə mənzili.", en: "A light family apartment with an open kitchen and living room.", ru: "Светлая семейная квартира с открытой кухней-гостиной." },
    description: {
      az: "Bakıda ailə üçün nəzərdə tutulmuş mənzil müasir klassika üslubunda tərtib olunub. Mətbəx, yemək və qonaq zonaları bir açıq məkanda birləşib və holldan taclı şüşə qapılarla ayrılıb. Əsas yataq otağının öz qarderobu və hamamı, uşaq otağının isə iki yataq yeri və iş masası var.\n\nAğ və krem tonları, zərif divar panelləri və mərmər naxışlı səthlər məkanı işıqlı edir. Təbii ağac, bürünc detallar və yaşıl kafel ona istilik qatır.",
      en: "A family apartment in Baku designed in a modern classic style. The kitchen, dining and living areas share one open space, separated from the hall by arched glass doors. The main bedroom has its own dressing room and bathroom, and the children's room has two beds and a desk.\n\nWhite and cream tones, fine wall panels and marble-look surfaces keep the home light. Natural wood, brass details and green tiles add warmth.",
      ru: "Квартира для семьи в Баку, оформленная в стиле современной классики. Кухня, столовая и гостиная объединены в одно открытое пространство, отделённое от холла арочными стеклянными дверями. При главной спальне есть своя гардеробная и санузел, а в детской два спальных места и рабочий стол.\n\nБелые и кремовые тона, тонкие стеновые панели и поверхности под мрамор делают дом светлым. Натуральное дерево, латунные детали и зелёная плитка добавляют ему тепла.",
    },
    renders: true,
    cover: img("/images/projects/evim-116/01.jpg", EVIM_ALTS[0]),
    images: EVIM_ALTS.map((alt, i) => img(`/images/projects/evim-116/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/evim-116/plan.svg",
      width: 819,
      height: 260,
      alt: { az: "Mənzilin mebel planı", en: "Furniture plan of the apartment", ru: "План квартиры с мебелью" },
    },
  },
  {
    slug: "panorama-79",
    category: "residential",
    style: MODERN_CLASSIC,
    featured: true,
    year: 2024,
    areaM2: 79.8,
    location: { az: "«Panorama Residence» yaşayış kompleksi, Bakı", en: "Panorama Residence, Baku", ru: "Жилой комплекс Panorama Residence, Баку" },
    title: { az: "PANORAMA 79", en: "PANORAMA 79", ru: "PANORAMA 79" },
    summary: { az: "Açıq mətbəxi və isti bej tonları olan mənzil.", en: "An apartment with an open kitchen and warm beige tones.", ru: "Квартира с открытой кухней в тёплых бежевых тонах." },
    description: {
      az: "Bakıda yerləşən mənzil müasir klassika üslubunda tərtib olunub. Köhnə arakəsmələr sökülüb, mətbəx qonaq otağı ilə birləşib və sərhədi bar oturacaqlı ada müəyyən edir. Əsas yataq otağında ayrıca qarderob yaradılıb.\n\nİnteryer bej, süd rəngi və təbii ağacın sakit ahəngində qurulub. Divar panelləri, gizli işıqlandırma və güzgülər otaqları vizual olaraq genişləndirir. Nəticədə kompakt sahədə hər şeyin öz yeri olan işıqlı bir ev yaranıb.",
      en: "An apartment in Baku designed in a modern classic style. The old partitions were taken down, the kitchen was joined with the living room, and an island with bar seating marks the border between them. The main bedroom has its own dressing room.\n\nThe interior is built on a calm mix of beige, milky white and natural wood. Wall panels, concealed lighting and mirrors make the rooms look larger. The result is a light home where everything has its place in a compact area.",
      ru: "Квартира в Баку, оформленная в стиле современной классики. Старые перегородки демонтированы, кухня объединена с гостиной, а границу между ними обозначает остров с барными стульями. При главной спальне устроена отдельная гардеробная.\n\nИнтерьер построен на спокойном сочетании бежевого, молочного и натурального дерева. Стеновые панели, скрытая подсветка и зеркала зрительно расширяют комнаты. В результате на компактной площади получился светлый дом, где у каждой вещи есть своё место.",
    },
    renders: true,
    cover: img("/images/projects/panorama-79/01.jpg", PANORAMA_ALTS[0]),
    images: PANORAMA_ALTS.map((alt, i) => img(`/images/projects/panorama-79/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/panorama-79/plan.svg",
      width: 851,
      height: 646,
      alt: { az: "Mənzilin mebel planı", en: "Furniture plan of the apartment", ru: "План квартиры с мебелью" },
    },
  },
  {
    slug: "roseville-206",
    category: "residential",
    style: MODERN_CLASSIC,
    featured: true,
    year: 2024,
    areaM2: 206.7,
    location: { az: "«RoseVille Premium Residence» yaşayış kompleksi, Bakı", en: "RoseVille Premium Residence, Baku", ru: "Жилой комплекс RoseVille Premium Residence, Баку" },
    title: { az: "ROSEVILLE 206", en: "ROSEVILLE 206", ru: "ROSEVILLE 206" },
    summary: { az: "Kaminli geniş salonu və adalı mətbəxi olan mənzil.", en: "An apartment with a large living room, a fireplace and an island kitchen.", ru: "Квартира с просторной гостиной, камином и кухней с островом." },
    description: {
      az: "Bakıda yerləşən geniş mənzil müasir klassika üslubunda tərtib olunub. Qonaq və yemək zonası vahid məkanda birləşib, onun mərkəzində daş üzlüklü kamin yerləşir. Şəxsi hissədə üç yataq otağı, qarderob, iki hamam və ayrıca camaşırxana var.\n\nAçıq divarlar, karnizlər və gizli işıqlandırma otaqlara yüngüllük verir. Açıq döşəmədəki qara mərmər haşiyə, tünd panellər, metal detallar və bənövşəyi parça vurğu yaradır. Nəticədə təntənəli, eyni zamanda gündəlik həyat üçün rahat bir ev yaranıb.",
      en: "A large apartment in Baku designed in a modern classic style. The living and dining areas share one space, with a stone-clad fireplace at its centre. The private part has three bedrooms, a dressing room, two bathrooms and a separate laundry.\n\nLight walls, cornices and concealed lighting keep the rooms airy. A black marble border on the pale floor, dark panels, metal details and plum-coloured fabric add accents. The result is a formal home that is still comfortable for everyday life.",
      ru: "Просторная квартира в Баку, оформленная в стиле современной классики. Гостиная и столовая объединены в одно пространство, в центре которого расположен камин с каменной облицовкой. В приватной части находятся три спальни, гардеробная, два санузла и отдельная постирочная.\n\nСветлые стены, карнизы и скрытая подсветка делают комнаты лёгкими. Чёрный мраморный бордюр на светлом полу, тёмные панели, металлические детали и сливовая ткань расставляют акценты. В результате получился парадный и при этом удобный для повседневной жизни дом.",
    },
    renders: true,
    cover: img("/images/projects/roseville-206/01.jpg", ROSEVILLE_ALTS[0]),
    images: ROSEVILLE_ALTS.map((alt, i) => img(`/images/projects/roseville-206/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/roseville-206/plan.svg",
      width: 645,
      height: 547,
      alt: { az: "Mənzilin mebel planı", en: "Furniture plan of the apartment", ru: "План квартиры с мебелью" },
    },
  },
  {
    slug: "sahara",
    category: "hospitality",
    style: { az: "Vabi-sabi elementli müasir üslub", en: "Modern with wabi-sabi accents", ru: "Современный с элементами ваби-саби" },
    featured: true,
    year: 2024,
    location: { az: "Bakı", en: "Baku", ru: "Баку" },
    title: { az: "SAHARA", en: "SAHARA", ru: "SAHARA" },
    summary: {
      az: "Örtülü terrası və canlı bitkiləri olan kafe.",
      en: "A café with a glazed terrace and living plants.",
      ru: "Кафе с крытой террасой и живыми растениями.",
    },
    description: {
      az: "Bakıda yerləşən kafe səhra mövzusundan ilhamlanıb və vabi-sabi elementləri olan müasir üslubda tərtib olunub. Boş məkan üç zonaya bölünüb: bar, oturma zalı və şüşəli terras. Zalın mərkəzində canlı ağacın ətrafında dairəvi divan yerləşir və qonaqların diqqətini ilk baxışdan cəlb edir.\n\nQum rəngli suvaq, köhnə kərpic, təbii ağac və traverten isti fon yaradır. Taclar, işıqlı dairəvi güzgülər və hörmə çıraqlar mövzunu tamamlayır, yaşıllıq isə məkanı canlandırır. Şüşəli terrasda qızdırıcılar var, buna görə sərin havada da orada oturmaq rahatdır. Nəticədə bir fincan qəhvə üçün dayanıb uzun müddət qalmaq istədiyiniz sakit bir yer yaranıb.",
      en: "The café in Baku takes its inspiration from the desert and is designed in a modern style with wabi-sabi accents. An empty unit was divided into three zones: the bar, the hall and a glazed terrace. In the middle of the hall, a round sofa surrounds a living tree and catches the eye from the door.\n\nSand-coloured plaster, aged brick, natural wood and travertine create a warm background. Arches, round lit mirrors and woven lamps complete the theme, and greenery brings the space to life. The glazed terrace has heaters, so it stays comfortable in cool weather too. The result is a calm place where people come for a cup of coffee and stay for longer.",
      ru: "Кафе в Баку вдохновлено темой пустыни и оформлено в современном стиле с элементами ваби-саби. Пустое помещение разделено на три зоны: бар, зал и застеклённую террасу. В центре зала круглый диван окружает живое дерево и сразу притягивает взгляд гостей.\n\nШтукатурка песочного цвета, состаренный кирпич, натуральное дерево и травертин создают тёплый фон. Арки, круглые зеркала с подсветкой и плетёные светильники дополняют тему, а зелень оживляет пространство. На застеклённой террасе есть обогреватели, поэтому там комфортно и в прохладную погоду. В результате получилось спокойное место, куда заходят на чашку кофе и остаются надолго.",
    },
    renders: true,
    cover: img("/images/projects/sahara/01.jpg", SAHARA_ALTS[0]),
    images: SAHARA_ALTS.map((alt, i) => img(`/images/projects/sahara/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    beforePhotos: [
      img("/images/projects/sahara/before-1.jpg", { az: "İşlərdən əvvəl giriş və vitrin", en: "Entrance and window before the works", ru: "Вход и витрина до работ" }),
      img("/images/projects/sahara/before-2.jpg", { az: "Boş zal", en: "The empty hall", ru: "Пустой зал" }),
      img("/images/projects/sahara/before-3.jpg", { az: "Köhnə divar açırımları", en: "Old wall openings", ru: "Старые проёмы в стене" }),
      img("/images/projects/sahara/before-4.jpg", { az: "Zalın uzununa görünüşü", en: "The hall lengthwise", ru: "Зал вдоль" }),
    ],
    plan: {
      src: "/images/projects/sahara/plan.svg",
      width: 766,
      height: 554,
      noDemolition: true,
      alt: { az: "Kafenin və terrasın mebel planı", en: "Furniture plan of the café and the terrace", ru: "План кафе и террасы с мебелью" },
    },
  },
  {
    slug: "rr-72",
    category: "residential",
    style: MODERN_CLASSIC,
    featured: true,
    year: 2024,
    areaM2: 72.6,
    location: { az: "«RR Construction» yaşayış kompleksi, Bakı", en: "RR Construction residential complex, Baku", ru: "Жилой комплекс RR Construction, Баку" },
    title: { az: "RR 72", en: "RR 72", ru: "RR 72" },
    summary: {
      az: "Kaminli və açıq mətbəxli işıqlı mənzil.",
      en: "A light apartment with a fireplace and an open kitchen.",
      ru: "Светлая квартира с камином и открытой кухней.",
    },
    description: {
      az: "Bakıda yerləşən kompakt mənzil müasir klassika üslubunda tərtib olunub. Köhnə arakəsmələr sökülüb, bunun sayəsində qonaq otağı, mətbəx və yemək zonası bir işıqlı məkana çevrilib. Yataq otağı bu məkanla şüşəli qapılar vasitəsilə birləşir, onun arxasında ayrıca qarderob var.\n\nSüd rəngi, bej və təbii ağac interyerin əsasını təşkil edir. Kamin, kitab rəfləri, karnizlər və klassik fasadlar otaqlara rahatlıq verir, qara metal çıraqlar və yaşıl kafel isə vurğu yaradır. Nəticədə hər şeyin yerli-yerində olduğu işıqlı və isti bir ev yaranıb.",
      en: "A compact apartment in Baku designed in a modern classic style. The old partitions were taken down, and the living room, kitchen and dining area became one light space. Glazed doors connect it with the bedroom, which has a separate dressing room behind it.\n\nMilky white, beige and natural wood form the base of the interior. The fireplace, bookshelves, cornices and classic cabinet fronts make the rooms cosy, while black metal lamps and green tiles add accents. The result is a bright, warm home where everything has its place.",
      ru: "Компактная квартира в Баку, оформленная в стиле современной классики. Старые перегородки демонтированы, и гостиная, кухня и столовая стали одним светлым пространством. С ним остеклёнными дверями соединена спальня, за которой находится отдельная гардеробная.\n\nОснова интерьера: молочный цвет, беж и натуральное дерево. Камин, книжные полки, карнизы и классические фасады делают комнаты уютными, а чёрные металлические светильники и зелёная плитка расставляют акценты. В результате получился светлый и тёплый дом, где у каждой вещи есть своё место.",
    },
    renders: true,
    cover: img("/images/projects/rr-72/01.jpg", RR_ALTS[0]),
    images: RR_ALTS.map((alt, i) => img(`/images/projects/rr-72/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/rr-72/plan.svg",
      width: 682,
      height: 416,
      alt: { az: "72,6 m² mənzilin mebel planı", en: "Furniture plan of the 72.6 m² apartment", ru: "План квартиры 72,6 м² с мебелью" },
    },
  },
  {
    slug: "badamdar-159",
    category: "residential",
    style: { az: "Müasir minimalizm", en: "Modern minimalism", ru: "Современный минимализм" },
    featured: true,
    year: 2025,
    areaM2: 159.3,
    location: { az: "Badamdar, Bakı", en: "Badamdar, Baku", ru: "Бадамдар, Баку" },
    title: { az: "BADAMDAR 159", en: "BADAMDAR 159", ru: "BADAMDAR 159" },
    summary: {
      az: "Ailə üçün boz tonlarda, ağac və qara daşla mənzil.",
      en: "A family apartment in greys with wood and black stone.",
      ru: "Семейная квартира в серых тонах с деревом и чёрным камнем.",
    },
    description: {
      az: "Ailə mənzili müasir minimalizm üslubunda tərtib olunub. İnteryer boz rəngin yaxın çalarları üzərində qurulub: hamar fasadlar, alçaq mebel və sadə formalar məkanı sakit və yığcam göstərir. Qara daş, qrafit rəngli metal və tünd ağac bu fona dərinlik verir.\n\nQonaq otağı ilə mətbəx şüşəli qapılarla birləşir, mətbəxin mərkəzində isə qara daş ada yerləşir. Əsas yataq otağı açıq rəngli panellərlə, uşaq otağı yaşıl tonlarla seçilir. Hamam otağında daş fakturalı kafel yaşıl vurğu divarı ilə tamamlanır. Nəticədə gündəlik ailə həyatı üçün təmkinli və rahat bir məkan yaranıb.",
      en: "A family apartment designed in the style of modern minimalism. The interior is built on close shades of grey: smooth fronts, low furniture and simple forms keep the space calm and uncluttered. Black stone, graphite metal and dark wood give this background depth.\n\nGlazed doors link the living room and the kitchen, which is centred on a black stone island. The main bedroom is finished in light panels, while the children's room stands out with its green tones. In the bathroom, stone-effect tiles are complemented by a green feature wall. The result is a restrained and comfortable space for everyday family life.",
      ru: "Семейная квартира, оформленная в стиле современный минимализм. Интерьер построен на близких оттенках серого: гладкие фасады, низкая мебель и простые формы делают пространство спокойным и собранным. Чёрный камень, металл графитового цвета и тёмное дерево придают этому фону глубину.\n\nГостиную и кухню соединяют стеклянные двери, а центром кухни стал остров из чёрного камня. Главная спальня отделана светлыми панелями, детскую отличают зелёные тона. В ванной плитку под камень дополняет зелёная акцентная стена. В результате получилось сдержанное и удобное пространство для повседневной семейной жизни.",
    },
    renders: true,
    cover: img("/images/projects/badamdar-159/r01.jpg", BADAMDAR_ALTS[0]),
    headerPosition: "50% 70%",
    images: BADAMDAR_ALTS.map((alt, i) => img(`/images/projects/badamdar-159/r${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/badamdar-159/plan.svg",
      width: 491,
      height: 419,
      alt: { az: "159,3 m² mənzilin mebel planı", en: "Furniture plan of the 159.3 m² apartment", ru: "План квартиры 159,3 м² с мебелью" },
    },
  },
  {
    slug: "oukitel",
    category: "commercial",
    style: { az: "Müasir üslub", en: "Modern", ru: "Современный" },
    featured: true,
    year: 2024,
    title: { az: "OUKITEL", en: "OUKITEL", ru: "OUKITEL" },
    summary: {
      az: "Elektronika brendi üçün iki satış stendi.",
      en: "Two display stands for an electronics brand.",
      ru: "Два торговых стенда для бренда электроники.",
    },
    description: {
      az: "Smartfon brendi üçün iki satış stendi vahid üslubda hazırlanıb. Uzun piştaxtanın fasadını ağ və narıncı səthləri ayıran işıqlı dalğa bəzəyir, üstündə isə telefonlar hər iki tərəfdən ekran boyunca düzülür. İkinci stend dairəvidir: planşetlər və saatlar silindrik ekranın ətrafında yerləşir və alıcı onlara istənilən tərəfdən yaxınlaşa bilir.\n\nBrendin narıncı rəngi ağ səthlər və isti işıqla tarazlaşdırılıb. Dairəvi stendin şaquli reykaları formaya ritm verir, gizli işıqlandırma isə stendləri uzaqdan seçilən edir. Nəticədə məhsulu ön plana çıxaran və brendi dərhal tanıdan ticarət avadanlığı yaranıb.",
      en: "The two display stands for a smartphone brand share one design. A glowing wave separates the white and orange surfaces on the front of the long counter, and phones line both sides of the screen on top. The second stand is round: tablets and watches sit around a cylinder screen, so customers can approach from any side.\n\nThe brand's orange is balanced by white surfaces and warm light. Vertical slats give rhythm to the round stand, and concealed lighting makes both pieces stand out from a distance. The result is retail furniture that puts the product first and makes the brand easy to recognise.",
      ru: "Два торговых стенда для бренда смартфонов выполнены в едином стиле. Фасад длинной стойки украшает светящаяся волна, которая разделяет белую и оранжевую поверхности, а телефоны расположены с двух сторон вдоль экрана. Второй стенд круглый: планшеты и часы стоят вокруг цилиндрического экрана, и подойти к ним можно с любой стороны.\n\nФирменный оранжевый цвет уравновешивают белые поверхности и тёплый свет. Вертикальные рейки задают ритм круглому стенду, а скрытая подсветка делает оба стенда заметными издалека. В результате получилось торговое оборудование, которое выводит товар на первый план и делает бренд узнаваемым.",
    },
    renders: true,
    coverPosition: "50% 68%",
    headerPosition: "50% 66%",
    cover: img("/images/projects/oukitel/01.jpg", OUKITEL_ALTS[0]),
    images: OUKITEL_ALTS.map((alt, i) => img(`/images/projects/oukitel/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      title: { az: "Çertyoj", en: "Drawing", ru: "Чертёж" },
      src: "/images/projects/oukitel/drawing.svg",
      width: 906,
      height: 609,
      stages: [
        { az: "Kontur", en: "Outline", ru: "Контур" },
        { az: "Materiallar", en: "Materials", ru: "Материалы" },
        { az: "İşıqlandırma", en: "Lighting", ru: "Подсветка" },
      ],
      alt: { az: "İki stendin ön və yuxarıdan görünüşü", en: "Front and top views of the two stands", ru: "Вид двух стендов спереди и сверху" },
    },
  },
  {
    slug: "jeff",
    category: "commercial",
    style: { az: "Loft elementli müasir üslub", en: "Modern with loft accents", ru: "Современный с элементами лофта" },
    featured: true,
    year: 2024,
    location: { az: "Bakı", en: "Baku", ru: "Баку" },
    title: { az: "JEFF", en: "JEFF", ru: "JEFF" },
    summary: {
      az: "21 auditoriyalı təhsil mərkəzi: rəngli zonalar və açıq kommunikasiyalar.",
      en: "An education centre with 21 classrooms, colour zones and exposed ceilings.",
      ru: "Образовательный центр на 21 аудиторию: цветные зоны и открытый потолок.",
    },
    description: {
      az: "Təhsil mərkəzi loft elementli müasir üslubda tərtib olunub. 21 auditoriya fasad boyunca yerləşir, mərkəzdə isə qəbul zonası, sarı divanlı istirahət guşəsi, qəhvə nöqtəsi və amfiteatr formalı oturacaqlar var. Auditoriyaları şüşə arakəsmələr ayırır, buna görə gün işığı ümumi məkana da çatır.\n\nBeton tavan, açıq havalandırma boruları və boz döşəmə sakit fon yaradır. Yaşıl, qırmızı, sarı və mavi zonalar məkanı canlandırır, iri nömrələr və lövhələr isə lazımi auditoriyanı tez tapmağa kömək edir. Sanitar qovşaqlar da rəngi və neon fiquru ilə seçilir. Nəticədə tələbələrin dərsdən sonra da qalmaq istədiyi işıqlı və enerjili məkan yaranıb.",
      en: "The education centre is designed in a modern style with loft accents. Its 21 classrooms run along the facades, while the middle of the floor holds the reception, a lounge with yellow sofas, a coffee point and tiered seating. Glass partitions separate the classrooms, so daylight also reaches the shared areas.\n\nThe concrete ceiling, exposed air ducts and grey floor form a calm background. Green, red, yellow and blue zones bring the space to life, and large numbers and signs make it easy to find the right classroom. The washrooms, too, have their own colours and neon figures. The result is a bright, energetic place where students are happy to stay after class.",
      ru: "Образовательный центр оформлен в современном стиле с элементами лофта. 21 аудитория расположена вдоль фасадов, а в центре этажа находятся зона приёма, лаунж с жёлтыми диванами, кофейная стойка и места для сидения в форме амфитеатра. Аудитории отделены стеклянными перегородками, поэтому дневной свет попадает и в общие зоны.\n\nБетонный потолок, открытые воздуховоды и серый пол создают спокойный фон. Зелёная, красная, жёлтая и синяя зоны оживляют пространство, а крупные номера и указатели помогают быстро найти нужную аудиторию. Санузлы тоже отличаются цветом и неоновыми фигурами. В результате получилось светлое и энергичное место, где студентам хочется остаться и после занятий.",
    },
    renders: true,
    cover: img("/images/projects/jeff/01.jpg", JEFF_ALTS[0]),
    images: JEFF_ALTS.map((alt, i) => img(`/images/projects/jeff/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/jeff/plan.svg",
      width: 853,
      height: 690,
      noDemolition: true,
      alt: { az: "Təhsil mərkəzinin planı", en: "Floor plan of the education centre", ru: "План образовательного центра" },
    },
  },
  {
    slug: "bcr-197",
    category: "residential",
    style: { az: "Klassika elementləri ilə müasir", en: "Contemporary with classic details", ru: "Современный с элементами классики" },
    featured: true,
    year: 2024,
    areaM2: 197.3,
    location: { az: "«Baku City Residence» yaşayış kompleksi, Bakı", en: "Baku City Residence, Baku", ru: "Жилой комплекс Baku City Residence, Баку" },
    title: { az: "BCR 197", en: "BCR 197", ru: "BCR 197" },
    summary: {
      az: "Ailə üçün təbii tonlarda geniş mənzil.",
      en: "A spacious family apartment in natural tones.",
      ru: "Просторная семейная квартира в природных тонах.",
    },
    description: {
      az: "Bakıda yerləşən geniş ailə mənzili klassika elementləri olan müasir üslubda tərtib olunub. Haşiyəli fasadlar və qapılar interyerin klassik tərəfini göstərir, sadə formalı mebel, gizli işıqlandırma və düz xətlər isə onu müasir edir.\n\nQum rəngli divarlar, təbii ağac və zeytun yaşılı ümumi zonaları birləşdirir. Hər yataq otağının öz xarakteri var: əsas yataq otağında bağ təsvirli divar kağızı, uşaq otaqlarında isə yumşaq çəhrayı tonlar və tünd kərpic istifadə olunub. Qarderoblar və camaşırxana gündəlik əşyaları gözdən gizlədir. Nəticədə hər ailə üzvünün öz yeri olan sakit və rahat bir ev yaranıb.",
      en: "A spacious family apartment in Baku designed in a contemporary style with classic details. Panelled fronts and doors bring in the classic side, while simple furniture, concealed lighting and straight lines keep the interior modern.\n\nSand-coloured walls, natural wood and olive green connect the shared areas. Each bedroom has its own character: garden wallpaper in the main bedroom, soft pink tones and dark brick in the children's rooms. Dressing rooms and a laundry keep everyday things out of sight. The result is a calm, comfortable home where every member of the family has a place of their own.",
      ru: "Просторная семейная квартира в Баку, оформленная в современном стиле с элементами классики. Филёнчатые фасады и двери отсылают к классике, а мебель простых форм, скрытая подсветка и прямые линии делают интерьер современным.\n\nПесочные стены, натуральное дерево и оливковый цвет объединяют общие зоны. У каждой спальни свой характер: в главной спальне обои с изображением сада, в детских мягкие розовые тона и тёмный кирпич. Гардеробные и постирочная убирают повседневные вещи с глаз. В результате получился спокойный и удобный дом, где у каждого члена семьи есть своё место.",
    },
    renders: true,
    cover: img("/images/projects/bcr-197/06.jpg", BCR_ALTS[5]),
    images: BCR_ALTS.map((alt, i) => img(`/images/projects/bcr-197/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/bcr-197/plan.svg",
      width: 853,
      height: 535,
      noDemolition: true,
      alt: { az: "197,3 m² mənzilin mebel planı", en: "Furniture plan of the 197.3 m² apartment", ru: "План квартиры 197,3 м² с мебелью" },
    },
  },
  {
    slug: "yasam-242",
    category: "residential",
    style: { az: "Müasir lüks", en: "Modern luxury", ru: "Современный люкс" },
    featured: true,
    year: 2025,
    areaM2: 242.5,
    location: {
      az: "«Yasham Boulevard» yaşayış kompleksi, Bakı",
      en: "Yasham Boulevard, Baku",
      ru: "Жилой комплекс Yasham Boulevard, Баку",
    },
    title: { az: "YASHAM 242", en: "YASHAM 242", ru: "YASHAM 242" },
    summary: {
      az: "Mərmər, bürünc və tünd şüşə ilə müasir lüks üslubunda ailə mənzili.",
      en: "A modern luxury family apartment in marble, bronze and dark glass.",
      ru: "Семейная квартира в стиле современный люкс: мрамор, бронза и тёмное стекло.",
    },
    description: {
      az: "Geniş ailə mənzili müasir lüks üslubunda tərtib olunub. İnteryerin xarakterini iri naxışlı mərmər, tünd güzgülü səthlər, ağac və bürünc rəngli metal müəyyən edir. Yumşaq mebel, kaminlər və gizli işıqlandırma bu materiallara istilik qatır. Panoram pəncərələr qonaq və yemək zonalarını gün işığı ilə doldurur.\n\nÜmumi zonalar isti bej və qəhvəyi tonlarda həll olunub, mətbəxin yaşıl fasadları onların əsas rəng vurğusudur. Giriş holu ilə yemək zonası arasında yerləşən akvarium hər iki tərəfdən görünür. Uşaq otaqları açıq tonları və yumşaq xətləri ilə seçilir. Nəticədə həm qonaq qəbulu, həm də gündəlik ailə həyatı üçün rahat və bütöv bir məkan yaranıb.",
      en: "A spacious family apartment designed in a modern luxury style. Boldly veined marble, dark mirrored surfaces, wood and bronze-coloured metal define its character, while soft furniture, fireplaces and concealed lighting add warmth. Panoramic windows fill the living and dining areas with daylight.\n\nThe shared rooms are kept in warm beige and brown tones, and the green kitchen fronts are their main colour accent. An aquarium between the entrance hall and the dining area can be seen from both sides. The children's rooms stand out with light tones and soft lines. The result is a coherent space that is comfortable both for receiving guests and for everyday family life.",
      ru: "Просторная семейная квартира, оформленная в стиле современный люкс. Характер интерьера задают мрамор с крупным рисунком, тёмные зеркальные поверхности, дерево и металл бронзового оттенка. Мягкая мебель, камины и скрытая подсветка добавляют этим материалам тепла. Панорамные окна наполняют гостиную и столовую дневным светом.\n\nОбщие зоны выдержаны в тёплых бежевых и коричневых тонах, а зелёные фасады кухни стали их главным цветовым акцентом. Аквариум между холлом и столовой виден с обеих сторон. Детские отличаются светлыми тонами и мягкими линиями. В результате получилось цельное пространство, удобное и для приёма гостей, и для повседневной жизни семьи.",
    },
    renders: true,
    cover: img("/images/projects/yasam-242/r01.jpg", YASAM_ALTS[0]),
    coverPosition: "50% 95%",
    headerPosition: "50% 62%",
    images: YASAM_ALTS.map((alt, i) => img(`/images/projects/yasam-242/r${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/yasam-242/plan.svg",
      width: 884,
      height: 398,
      alt: { az: "242,5 m² mənzilin mebel planı", en: "Furniture plan of the 242.5 m² apartment", ru: "План квартиры 242,5 м² с мебелью" },
    },
  },
  {
    slug: "capital-44",
    category: "residential",
    style: MODERN_CLASSIC,
    featured: true,
    year: 2026,
    areaM2: 44,
    location: { az: "Bakı", en: "Baku", ru: "Баку" },
    title: { az: "CAPITAL 44", en: "CAPITAL 44", ru: "CAPITAL 44" },
    summary: {
      az: "Kiçik mənzildə sakit müasir klassika.",
      en: "Calm modern classic in a small apartment.",
      ru: "Спокойная современная классика в небольшой квартире.",
    },
    description: {
      az: "Bakıda yerləşən kiçik mənzil müasir klassika üslubunda tərtib olunub. Divarlardakı nazik haşiyələr və sakit nisbətlər klassikaya istinad edir, hamar fasadlar, gizli işıqlandırma və sadə formalı mebel isə interyerə müasir görünüş verir.\n\nGiriş, mətbəx və qonaq otağı bir-birinə açılır, buna görə mənzil daha geniş və işıqlı görünür. Bej və boz tonlar, daş fakturası və açıq rəngli ağac bütün otaqları birləşdirir, terrakota və qara detallar isə interyerə xarakter verir. Nəticədə hər kvadratmetrin düşünüldüyü sakit və bütöv bir məkan yaranıb.",
      en: "A small apartment in Baku designed in a modern classic style. Slim wall mouldings and calm proportions refer to the classic, while smooth cabinet fronts, concealed lighting and simple furniture give the interior a contemporary look.\n\nThe entrance, kitchen and living room open onto one another, which makes the apartment feel larger and brighter. Beige and grey tones, stone textures and pale wood connect all the rooms, and terracotta and black details give the interior its character. The result is a calm, coherent space in which every square metre is considered.",
      ru: "Небольшая квартира в Баку, оформленная в стиле современной классики. Тонкие молдинги на стенах и спокойные пропорции отсылают к классике, а гладкие фасады, скрытая подсветка и мебель простых форм придают интерьеру современный вид.\n\nПрихожая, кухня и гостиная открыты друг другу, поэтому квартира кажется просторнее и светлее. Бежевые и серые тона, фактура камня и светлое дерево объединяют все комнаты, а терракотовые и чёрные детали придают интерьеру характер. В результате получилось спокойное и цельное пространство, в котором продуман каждый квадратный метр.",
    },
    renders: true,
    cover: img("/images/projects/capital-44/08.jpg", CAPITAL_ALTS[7]),
    coverPosition: "50% 80%",
    headerPosition: "50% 80%",
    images: CAPITAL_ALTS.map((alt, i) => img(`/images/projects/capital-44/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/capital-44/plan.svg",
      width: 449,
      height: 365,
      alt: { az: "44 m² mənzilin mebel planı", en: "Furniture plan of the 44 m² apartment", ru: "План квартиры 44 м² с мебелью" },
    },
  },
  {
    slug: "mirvari-151",
    category: "residential",
    style: MODERN_CLASSIC,
    featured: true,
    year: 2026,
    areaM2: 151,
    location: {
      az: "«Mirvari Park» yaşayış kompleksi, Bakı",
      en: "Mirvari Park, Baku",
      ru: "Жилой комплекс Mirvari Park, Баку",
    },
    title: { az: "MIRVARI 151", en: "MIRVARI 151", ru: "MIRVARI 151" },
    summary: {
      az: "Bej tonlarda müasir klassika.",
      en: "Modern classic in warm beige.",
      ru: "Современная классика в бежевых тонах.",
    },
    description: {
      az: "Bakıda yerləşən mənzil müasir klassika üslubunda tərtib olunub. Divarlardakı dekorativ haşiyələr və sakit nisbətlər klassikaya istinad edir, hamar fasadlar, gizli işıqlandırma və sadə mebel isə interyerə müasir görünüş verir.\n\nRəng palitrasının əsasını isti bej tonlar, zərif naxışlı mərmər, ağac və latun təşkil edir. Zeytun rəngindən zümrüdə qədər yaşılın çalarları otaqdan otağa keçərək onları bir-birinə bağlayır. Nəticədə hər otağın ümumi ideyanı davam etdirdiyi isti və bütöv bir interyer yaranıb.",
      en: "An apartment in Baku designed in a modern classic style. Wall mouldings and calm proportions refer to the classic, while smooth cabinet fronts, concealed lighting and simple furniture give the interior a contemporary look.\n\nThe palette is based on warm beige tones, softly veined marble, wood and brass. Shades of green, from olive to emerald, move from room to room and tie them together. The result is a warm, coherent interior in which every room continues the same idea.",
      ru: "Квартира в Баку, оформленная в стиле современной классики. Молдинги на стенах и спокойные пропорции отсылают к классике, а гладкие фасады, скрытая подсветка и лаконичная мебель придают интерьеру современный вид.\n\nОснову палитры составляют тёплые бежевые тона, мрамор с мягким рисунком, дерево и латунь. Оттенки зелёного, от оливкового до изумрудного, переходят из комнаты в комнату и связывают их между собой. Получился тёплый и цельный интерьер, в котором каждая комната продолжает общую идею.",
    },
    renders: true,
    cover: img("/images/projects/mirvari-151/11.jpg", MIRVARI_ALTS[10]),
    images: MIRVARI_ALTS.map((alt, i) => img(`/images/projects/mirvari-151/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/mirvari-151/plan.svg",
      width: 572,
      height: 493,
      alt: { az: "151 m² mənzilin mebel planı", en: "Furniture plan of the 151 m² apartment", ru: "План квартиры 151 м² с мебелью" },
    },
  },
  {
    slug: "qraf-116",
    category: "residential",
    style: { az: "Müasir eklektika", en: "Modern eclectic", ru: "Современная эклектика" },
    featured: true,
    year: 2026,
    areaM2: 116,
    location: {
      az: "«Qraf Orlov» yaşayış kompleksi, Sankt-Peterburq",
      en: "Graf Orlov residence, St Petersburg",
      ru: "Жилой комплекс «Граф Орлов», Санкт-Петербург",
    },
    title: { az: "QRAF 116", en: "QRAF 116", ru: "QRAF 116" },
    summary: {
      az: "Yaşıl mərmərli müasir eklektika.",
      en: "Modern eclectic with green marble.",
      ru: "Современная эклектика с зелёным мрамором.",
    },
    description: {
      az: "Sankt-Peterburqda yerləşən mənzil müasir eklektika üslubunda tərtib olunub. Bu üslub müxtəlif dövrlərin elementlərini birləşdirir: divar və tavanların klassik dekorunu burada müasir mebel, təbii daş və ifadəli işıqlandırma tamamlayır.\n\nLayihənin əsasında tarazlıq dayanır. Neytral fon interyerə sakitlik, mərmər, ağac və dolğun rənglər isə xarakter verir. Nəticədə klassikanın müasir göründüyü bütöv bir məkan yaranıb.",
      en: "An apartment in St Petersburg designed in a modern eclectic style. The style brings together elements of different periods: here the classic decoration of walls and ceilings is complemented by contemporary furniture, natural stone and expressive lighting.\n\nThe project is built on balance. A neutral base keeps the interior calm, while marble, wood and rich colours give it character. The result is a coherent space in which the classic looks contemporary.",
      ru: "Квартира в Санкт-Петербурге, оформленная в стиле современной эклектики. Этот стиль соединяет элементы разных эпох: классический декор стен и потолков здесь дополняют современная мебель, натуральный камень и выразительный свет.\n\nПроект построен на балансе. Нейтральная основа делает интерьер спокойным, а мрамор, дерево и насыщенные цвета придают ему характер. В результате получилось цельное пространство, в котором классика выглядит современно.",
    },
    renders: true,
    cover: img("/images/projects/qraf-116/01.jpg", QRAF_ALTS[0]),
    images: QRAF_ALTS.map((alt, i) => img(`/images/projects/qraf-116/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/qraf-116/plan.svg",
      width: 734,
      height: 520,
      alt: { az: "116 m² mənzilin mebel planı", en: "Furniture plan of the 116 m² apartment", ru: "План квартиры 116 м² с мебелью" },
    },
  },
  {
    slug: "zirve-171",
    category: "residential",
    style: { az: "Müasir neoklassika", en: "Modern neoclassical", ru: "Современная неоклассика" },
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
      az: "Açıq tonlarda, mərmər döşəməli neoklassika.",
      en: "Pale neoclassical interior with a marble floor.",
      ru: "Светлая неоклассика с мраморным полом.",
    },
    description: {
      az: "Bakıda yerləşən mənzil müasir neoklassika üslubunda tərtib olunub. Simmetriya, dekorativ gəc bəzəklər və açıq rəngli divarlar interyerin klassik əsasını yaradır, sadə formalı mebel və təmkinli xətlər isə ona müasir görünüş verir.\n\nSakit boz-bej tonlar bütün otaqları birləşdirir. Həndəsi naxışlı mərmər döşəmə, tünd ağac və latun interyerə xarakter verir, yaşıl kafel və terrakota rəngli stullar isə rəng qatır. Nəticədə işıqlı, təntənəli və gündəlik həyat üçün rahat bir məkan yaranıb.",
      en: "An apartment in Baku designed in a modern neoclassical style. Symmetry, wall mouldings and pale walls form the classic base, while simple furniture and restrained lines keep it contemporary.\n\nCalm greige tones connect all the rooms. A marble floor with a geometric pattern, dark wood and brass give the interior its character, and green tiles and terracotta chairs add colour. The result is a bright, elegant space that is comfortable for everyday life.",
      ru: "Квартира в Баку, оформленная в стиле современной неоклассики. Симметрия, лепнина и светлые стены создают классическую основу, а мебель простых форм и сдержанные линии делают интерьер современным.\n\nСпокойные серо-бежевые тона объединяют все комнаты. Мраморный пол с геометрическим рисунком, тёмное дерево и латунь придают интерьеру характер, а зелёная плитка и терракотовые стулья добавляют цвет. В результате получилось светлое, торжественное пространство, удобное для повседневной жизни.",
    },
    renders: true,
    cover: img("/images/projects/zirve-171/07.jpg", ZIRVE_ALTS[6]),
    images: ZIRVE_ALTS.map((alt, i) => img(`/images/projects/zirve-171/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    plan: {
      src: "/images/projects/zirve-171/plan.svg",
      width: 557,
      height: 471,
      noDemolition: true,
      alt: { az: "171,6 m² mənzilin mebel planı", en: "Furniture plan of the 171.6 m² apartment", ru: "План квартиры 171,6 м² с мебелью" },
    },
  },
  {
    slug: "admitt",
    category: "commercial",
    style: { az: "Loft elementli müasir üslub", en: "Modern with loft accents", ru: "Современный с элементами лофта" },
    featured: true,
    year: 2026,
    areaM2: 462.2,
    location: { az: "Ağ Şəhər, Bakı", en: "White City, Baku", ru: "Белый город, Баку" },
    title: { az: "ADMITT", en: "ADMITT", ru: "ADMITT" },
    summary: {
      az: "Birmərtəbəli obyektdən yaradılmış ikimərtəbəli ofis.",
      en: "A two-storey office made from a single-storey unit.",
      ru: "Двухэтажный офис, созданный из одноэтажного помещения.",
    },
    description: {
      az: "Xaricdə təhsil sahəsində çalışan şirkətin ofisi loft elementli müasir üslubda tərtib olunub. Hündür tavanlı birmərtəbəli obyekt ikimərtəbəli məkana çevrilib: ikinci mərtəbə metal karkas üzərində qurulub, mərtəbələri spiral pilləkən birləşdirir. Fasad boyunca ikiqat hündürlük saxlanılıb, buna görə iri pəncərələrdən gələn gün işığı hər iki mərtəbəyə çatır.\n\nSakit boz-bej tonları qara metal, ağ kərpic, təbii daş fakturası və ağac tamamlayır. Görüş otaqları rənginə görə fərqlənir: terrakota, yaşıl, qum rəngi və mavi ofisdə istiqaməti asanlaşdırır. Qəbul zonasındakı dünya xəritəsi və müxtəlif şəhərlərin vaxtını göstərən saatlar şirkətin fəaliyyətini xatırladır. Nəticədə həm komanda, həm də qonaqlar üçün işıqlı və rahat iş məkanı yaranıb.",
      en: "An office for a company that works in education abroad, designed in a modern style with loft accents. A single-storey unit with high ceilings has become a two-storey space: the second floor stands on a steel frame, and a spiral staircase connects the levels. The full height is kept along the facade, so daylight from the large windows reaches both floors.\n\nCalm greige tones are combined with black metal, white brick, stone texture and wood. The meeting rooms differ in colour: terracotta, green, sand and blue make it easy to find the way around. A world map and clocks set to different cities in the reception area recall what the company does. The result is a bright, well-organised workspace that is comfortable for the team and for visitors.",
      ru: "Офис компании, которая работает в сфере образования за рубежом, оформлен в современном стиле с элементами лофта. Одноэтажное помещение с высокими потолками превращено в двухэтажное пространство: второй этаж опирается на металлический каркас, а уровни соединяет винтовая лестница. Вдоль фасада сохранена полная высота, поэтому дневной свет из больших окон попадает на оба этажа.\n\nСпокойные серо-бежевые тона дополняют чёрный металл, белый кирпич, фактура камня и дерево. Переговорные различаются по цвету: терракотовый, зелёный, песочный и синий помогают ориентироваться в офисе. Карта мира и часы с временем разных городов в зоне приёма напоминают о деятельности компании. В результате получилось светлое рабочее пространство, удобное для команды и посетителей.",
    },
    renders: true,
    cover: img("/images/projects/admitt/01.jpg", ADMITT_ALTS[0]),
    images: ADMITT_ALTS.map((alt, i) => img(`/images/projects/admitt/${String(i + 1).padStart(2, "0")}.jpg`, alt)),
    beforePhotos: [
      img("/images/projects/admitt/before-1.jpg", { az: "Giriş və fasad pəncərələri", en: "Entrance and facade windows", ru: "Вход и окна фасада" }),
      img("/images/projects/admitt/before-2.jpg", { az: "Gələcək iclas otağının yeri", en: "Site of the future meeting room", ru: "Место будущей переговорной" }),
      img("/images/projects/admitt/before-3.jpg", { az: "Beton sütunlar və tirlər", en: "Concrete columns and beams", ru: "Бетонные колонны и балки" }),
      img("/images/projects/admitt/before-4.jpg", { az: "Hündür tavanlı boş məkan", en: "Empty space with a high ceiling", ru: "Пустое помещение с высоким потолком" }),
    ],
    plan: {
      src: "/images/projects/admitt/plan.svg",
      width: 806,
      height: 646,
      stages: [
        { az: "Mövcud", en: "Existing", ru: "До" },
        { az: "Metal karkas", en: "Steel frame", ru: "Каркас" },
        { az: "İki mərtəbə", en: "Two floors", ru: "Два этажа" },
        { az: "Final", en: "Final", ru: "Финал" },
      ],
      alt: { az: "Ofisin iki mərtəbəsinin mebel planı", en: "Furniture plan of both office floors", ru: "План двух этажей офиса с мебелью" },
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
