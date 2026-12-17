import { Cormorant_Garamond, Manrope } from "next/font/google";

// Both fonts cover Latin Extended (Azerbaijani "ə", "ğ", "ş") and Cyrillic (Russian).
export const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

export const sans = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
  variable: "--font-manrope",
});
