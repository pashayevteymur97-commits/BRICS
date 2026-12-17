import { Manrope } from "next/font/google";

// One variable font for the whole site keeps the first load light.
// It covers Latin Extended (Azerbaijani "ə", "ğ", "ş") and Cyrillic (Russian).
export const sans = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
  variable: "--font-manrope",
});
