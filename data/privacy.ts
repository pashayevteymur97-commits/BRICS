import type { Localized } from "@/i18n/config";

/**
 * Privacy policy text, shown at /[lang]/privacy and linked from the footer.
 * Meta lead forms need a link to it. Update `updated` when the text changes.
 */

export const privacyLabel: Localized = {
  az: "Məxfilik siyasəti",
  en: "Privacy policy",
  ru: "Политика конфиденциальности",
};

export const privacyUpdated: Localized = {
  az: "Son yenilənmə: 29 dekabr 2026",
  en: "Last updated: 29 December 2026",
  ru: "Обновлено: 29 декабря 2026",
};

export const privacyIntro: Localized = {
  az: "Bu siyasət BRICS Interior-un sizinlə əlaqə saxlamaq üçün hansı məlumatları topladığını, onlardan necə istifadə etdiyini və hüquqlarınızı izah edir.",
  en: "This policy explains what information BRICS Interior collects to get in touch with you, how we use it and what your rights are.",
  ru: "Эта политика объясняет, какие данные BRICS Interior собирает, чтобы связаться с вами, как мы их используем и какие у вас есть права.",
};

export type PrivacySection = { title: Localized; text: Localized };

export const privacySections: PrivacySection[] = [
  {
    title: { az: "Kim məlumatları emal edir", en: "Who processes the data", ru: "Кто обрабатывает данные" },
    text: {
      az: "Məlumatları Bakıda fəaliyyət göstərən interyer dizaynı studiyası BRICS Interior emal edir. Suallarınız üçün bu səhifənin sonundakı əlaqə vasitələrindən istifadə edin.",
      en: "The data is processed by BRICS Interior, an interior design studio based in Baku. For any questions, use the contact details at the end of this page.",
      ru: "Данные обрабатывает BRICS Interior, студия дизайна интерьера в Баку. По любым вопросам используйте контакты в конце этой страницы.",
    },
  },
  {
    title: { az: "Hansı məlumatları toplayırıq", en: "What we collect", ru: "Какие данные мы собираем" },
    text: {
      az: "Bizim reklam formalarımızı (məsələn, Instagram və Facebook-da) doldurduqda və ya bizə zəng etdikdə, WhatsApp, Instagram və ya e-poçt vasitəsilə yazdıqda göndərdiyiniz məlumatları alırıq: ad və soyad, telefon nömrəsi, e-poçt, şirkətin adı, vəzifə və formadakı suallara cavablar.\n\nSaytın özündə forma yoxdur və biz reklam və ya analitika üçün cookie faylları istifadə etmirik. Saytın hostinq provayderi saytın işləməsi və təhlükəsizliyi üçün IP ünvanı kimi texniki məlumatları qısa müddət saxlaya bilər.",
      en: "When you fill in one of our ad forms (for example on Instagram or Facebook), call us, or write to us on WhatsApp, Instagram or by email, we receive what you send: your name, phone number, email, company name, job title and your answers to the form's questions.\n\nThe website itself has no forms, and we do not use advertising or analytics cookies. The site's hosting provider may briefly keep technical data such as IP addresses to run and protect the site.",
      ru: "Когда вы заполняете нашу рекламную форму (например, в Instagram или Facebook), звоните нам или пишете в WhatsApp, Instagram или на e-mail, мы получаем то, что вы отправили: имя и фамилию, телефон, e-mail, название компании, должность и ответы на вопросы формы.\n\nНа самом сайте форм нет, и мы не используем рекламные и аналитические cookie. Хостинг-провайдер сайта может недолго хранить технические данные, например IP-адреса, чтобы сайт работал и был защищён.",
    },
  },
  {
    title: { az: "Məlumatlardan necə istifadə edirik", en: "How we use it", ru: "Как мы используем данные" },
    text: {
      az: "Məlumatlarınızdan yalnız müraciətinizə cavab vermək, əməkdaşlıq imkanlarını müzakirə etmək və sizə portfolio və təkliflər göndərmək üçün istifadə edirik. Təbliğat xarakterli mesajları yalnız buna razılıq verdikdə göndəririk.",
      en: "We use your data only to reply to your request, discuss working together and send you our portfolio and proposals. We send promotional messages only if you have agreed to receive them.",
      ru: "Мы используем ваши данные только чтобы ответить на ваш запрос, обсудить сотрудничество и отправить вам портфолио и предложения. Рекламные сообщения мы отправляем, только если вы на это согласились.",
    },
  },
  {
    title: { az: "Məlumatları kimlə bölüşürük", en: "Who we share it with", ru: "С кем мы делимся данными" },
    text: {
      az: "Məlumatlarınızı satmırıq. Onlar yalnız xidmətlərindən istifadə etdiyimiz şirkətlərdə saxlanıla bilər: formanı doldurduğunuz Meta (Instagram, Facebook, WhatsApp) və saytın hostinq provayderi.",
      en: "We do not sell your data. It may only be stored with the companies whose services we use: Meta (Instagram, Facebook, WhatsApp), where you fill in the form, and the site's hosting provider.",
      ru: "Мы не продаём ваши данные. Они могут храниться только у компаний, чьими услугами мы пользуемся: у Meta (Instagram, Facebook, WhatsApp), где вы заполняете форму, и у хостинг-провайдера сайта.",
    },
  },
  {
    title: { az: "Nə qədər saxlayırıq", en: "How long we keep it", ru: "Как долго мы храним данные" },
    text: {
      az: "Məlumatları əməkdaşlıq müzakirəsi üçün lazım olduğu müddətdə və ya siz onları silməyimizi istəyənədək saxlayırıq.",
      en: "We keep the data for as long as we need it to discuss working together, or until you ask us to delete it.",
      ru: "Мы храним данные, пока они нужны для обсуждения сотрудничества, или пока вы не попросите их удалить.",
    },
  },
  {
    title: { az: "Hüquqlarınız", en: "Your rights", ru: "Ваши права" },
    text: {
      az: "İstənilən vaxt bizdə hansı məlumatlarınızın olduğunu soruşa, onları düzəltməyi və ya silməyi xahiş edə, mesaj almağa verdiyiniz razılığı geri götürə bilərsiniz. Bunun üçün bizə yazın və ya zəng edin.",
      en: "At any time you can ask what data we hold about you, ask us to correct or delete it, or withdraw your consent to receive messages. Just write to us or call us.",
      ru: "В любой момент вы можете узнать, какие ваши данные у нас есть, попросить их исправить или удалить, а также отозвать согласие на получение сообщений. Для этого напишите или позвоните нам.",
    },
  },
];

export const privacyContactTitle: Localized = { az: "Əlaqə", en: "Contact", ru: "Контакты" };
