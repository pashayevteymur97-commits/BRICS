/**
 * Studio details used across the whole site (header, footer, contact page,
 * WhatsApp button, map and search-engine data).
 *
 * TODO: replace every value marked "PLACEHOLDER" with your real details.
 */
export const site = {
  name: "BRICS Interior", // PLACEHOLDER: studio name as it should appear on the site
  shortName: "BRICS",
  // Public URL of the site. Set NEXT_PUBLIC_SITE_URL in Vercel (e.g. https://brics.az).
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),

  // Phone in international format, digits only after "+". Used for tel: links.
  phone: "+994000000000", // PLACEHOLDER
  phoneDisplay: "+994 00 000 00 00", // PLACEHOLDER
  // WhatsApp number: digits only, with country code, no "+" (e.g. 994501234567).
  whatsapp: "994000000000", // PLACEHOLDER
  email: "hello@example.com", // PLACEHOLDER
  instagram: "brics.interior", // PLACEHOLDER: Instagram handle without "@"

  address: {
    street: "Nizami küçəsi 00", // PLACEHOLDER
    city: "Bakı",
    cityEn: "Baku",
    postalCode: "AZ1000", // PLACEHOLDER
    country: "AZ",
  },
  // Coordinates of the studio (used in search-engine data). PLACEHOLDER: centre of Baku.
  geo: { latitude: 40.3777, longitude: 49.892 },
  // What the Google Map shows. Use the full address once it is known.
  mapQuery: "Baku, Azerbaijan", // PLACEHOLDER

  // Opening hours in schema.org format and for display.
  openingHours: ["Mo-Fr 10:00-19:00", "Sa 11:00-16:00"],
  openingHoursDisplay: {
    az: "B.e.–C. 10:00–19:00, Ş. 11:00–16:00",
    en: "Mon–Fri 10:00–19:00, Sat 11:00–16:00",
    ru: "Пн–Пт 10:00–19:00, Сб 11:00–16:00",
  },
  priceRange: "$$$",
} as const;

export const whatsappUrl = `https://wa.me/${site.whatsapp}`;
export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
