"use client";

import { useEffect } from "react";

/**
 * Animated tab icon: the bronze "B" draws itself, holds, fades and starts again.
 * Browsers don't animate SVG or GIF favicons reliably, so this swaps the icon
 * between ready-made frames. The static app/icon.svg stays as the fallback
 * (no JS, reduced motion, or before this runs).
 */
const PATH = "M30 120 H9 V10 H62 A23 23 0 0 1 62 56 H9 M9 56 H62 A32 32 0 0 1 62 120 H56";

function frame(progress: number, opacity = 1) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#151515"/><g transform="translate(12.3 5.4) scale(0.41)" fill="none" stroke="#C4A273" stroke-width="10" opacity="${opacity}"><path d="${PATH}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1 - progress).toFixed(3)}"/></g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// 18 frames drawing, 14 holding, 6 fading out, 3 empty: about 4 seconds at 100 ms.
const FRAMES = [
  ...Array.from({ length: 18 }, (_, i) => frame(1 - Math.pow(1 - (i + 1) / 18, 2))),
  ...Array.from({ length: 14 }, () => frame(1)),
  ...Array.from({ length: 6 }, (_, i) => frame(1, 1 - (i + 1) / 6)),
  ...Array.from({ length: 3 }, () => frame(0)),
];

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
