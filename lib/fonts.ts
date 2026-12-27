import { Montserrat } from "next/font/google";

// One variable font for the whole site keeps the first load light.
// Montserrat has every Azerbaijani letter, capitals included (Ə, Ğ, İ, Ş, Ç, Ö, Ü),
// and Cyrillic for Russian. Manrope, used before, has no capital "Ə", which
// showed up in the uppercase headings as a letter from another font.
export const sans = Montserrat({
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
  variable: "--font-manrope",
});
