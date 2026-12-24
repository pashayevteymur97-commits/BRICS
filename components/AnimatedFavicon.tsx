"use client";

import { useEffect } from "react";

/**
 * Animated tab icon: the letters B, R, I, C, S draw themselves one after
 * another in bronze, then the cycle starts again. Browsers don't animate SVG
 * or GIF favicons reliably, so this swaps the icon between ready-made frames.
 * The static app/icon.svg stays as the fallback (no JS, reduced motion).
 */
type Letter = { d: string; cx: number; cy: number; scale: number };

// B is the logo mark; R, I, C, S come from the wordmark (components/Logo.tsx).
// The R leg is drawn as a line here so it can be animated with the rest.
const LETTERS: Letter[] = [
  { d: "M30 120 H9 V10 H62 A23 23 0 0 1 62 56 H9 M9 56 H62 A32 32 0 0 1 62 120 H56", cx: 51.5, cy: 65, scale: 0.41 },
  { d: "M122.8 3 H166.8 A23.5 23.5 0 0 1 166.8 50 H125.8 V100 M159.8 50 L199.8 100", cx: 162, cy: 51.5, scale: 0.48 },
  { d: "M251.61 0 V100", cx: 251.61, cy: 50, scale: 0.48 },
  { d: "M373.41 19.8 A47 47 0 1 0 373.41 80.2", cx: 333, cy: 50, scale: 0.48 },
  {
    d: "M478.21 12 C470.21 4 458.21 3 445.21 3 C426.21 3 416.21 13 416.21 26 C416.21 41 430.21 46 446.21 50 C464.21 54 480.21 60 480.21 75 C480.21 90 466.21 97 446.21 97 C430.21 97 418.21 92 410.21 84",
    cx: 445.2,
    cy: 50,
    scale: 0.48,
  },
];

function frame(l: Letter, progress: number, opacity = 1) {
  const tx = (32 - l.cx * l.scale).toFixed(2);
  const ty = (32 - l.cy * l.scale).toFixed(2);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#151515"/><g transform="translate(${tx} ${ty}) scale(${l.scale})" fill="none" stroke="#C4A273" stroke-width="10" opacity="${opacity}"><path d="${l.d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1 - progress).toFixed(3)}"/></g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// Per letter: 8 frames drawing, 6 holding, 2 fading (1.6 s at 100 ms); about 8 s for BRICS.
const FRAMES = LETTERS.flatMap((l) => [
  ...Array.from({ length: 8 }, (_, i) => frame(l, 1 - Math.pow(1 - (i + 1) / 8, 2))),
  ...Array.from({ length: 6 }, () => frame(l, 1)),
  ...Array.from({ length: 2 }, (_, i) => frame(l, 1, 1 - (i + 1) / 2)),
]);

export function AnimatedFavicon() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const links = [...document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]')].filter(
      (l) => !l.sizes.length || l.type === "image/svg+xml",
    );
    if (!links.length) return;
    const original = links.map((l) => [l.href, l.type] as const);
    links.forEach((l) => (l.type = "image/svg+xml"));
    let i = 0;
    const id = setInterval(() => {
      const href = FRAMES[i++ % FRAMES.length];
      links.forEach((l) => (l.href = href));
    }, 100);
    return () => {
      clearInterval(id);
      links.forEach((l, k) => {
        l.href = original[k][0];
        l.type = original[k][1];
      });
    };
  }, []);
  return null;
}
