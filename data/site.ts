/**
 * Studio details used across the whole site (header, footer, contact page,
 * WhatsApp button, map and search-engine data).
 *
 * Fill in the empty values when you have them. An empty value is simply not
 * shown on the site (no fake addresses or e-mails on a live site).
 */
export const site = {
  name: "BRICS Interior", // PLACEHOLDER: studio name as it should appear on the site
  shortName: "BRICS",
  // Public URL of the site. Set NEXT_PUBLIC_SITE_URL in Vercel (https://www.bricsinterior.com).
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),

  // Phone in international format, digits only after "+". Used for tel: links.
  phone: "+994552652000",
  phoneDisplay: "+994 55 265 20 00",
  // WhatsApp number: digits only, with country code, no "+" (e.g. 994501234567).
  whatsapp: "994552652000",
  email: "" as string, // e.g. "info@bricsinterior.com"
  instagram: "bricsinterior", // Instagram handle without "@"

  address: {
    street: "" as string, // e.g. "Nizami küçəsi 10"
    city: "Bakı",
    cityEn: "Baku",
    postalCode: "" as string, // e.g. "AZ1000"
    country: "AZ",
  },
  // Coordinates of the studio for search engines. Leave null until the office address is known.
  geo: null as { latitude: number; longitude: number } | null,
  // What the Google Map shows. Use the full address once it is known.
  mapQuery: "Baku, Azerbaijan", // replace with the full address

  // Opening hours in schema.org format and for display. Empty = not shown.
  // Example: ["Mo-Fr 10:00-19:00"] and { az: "B.e.–C. 10:00–19:00", en: "Mon–Fri 10:00–19:00", ru: "Пн–Пт 10:00–19:00" }
  openingHours: [] as string[],
  openingHoursDisplay: null as { az: string; en: string; ru: string } | null,
  priceRange: "$$$",
} as const;

export const whatsappUrl = `https://wa.me/${site.whatsapp}`;
export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
