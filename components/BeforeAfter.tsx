"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryImage } from "./Gallery";

type Props = {
  before: GalleryImage;
  after: GalleryImage;
  labels: { before: string; after: string; slider: string };
};

/** Before/after comparison. The range input makes it work with keyboard and touch. */
export function BeforeAfter({ before, after, labels }: Props) {
  const [position, setPosition] = useState(50);

  return (
    <figure className="relative select-none overflow-hidden bg-sand">
      <Image {...after} alt={after.alt} sizes="(min-width: 1440px) 1340px, 100vw" className="block w-full" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image {...before} alt={before.alt} sizes="(min-width: 1440px) 1340px, 100vw" className="block h-full w-full object-cover" />
      </div>

      <div className="pointer-events-none absolute inset-y-0 w-px bg-white" style={{ left: `${position}%` }} aria-hidden>
        <span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-md">
          ↔
        </span>
      </div>

      <span className="pointer-events-none absolute top-4 left-4 bg-black/60 px-3 py-1 text-xs tracking-[0.15em] text-white uppercase">
        {labels.before}
      </span>
      <span className="pointer-events-none absolute top-4 right-4 bg-black/60 px-3 py-1 text-xs tracking-[0.15em] text-white uppercase">
        {labels.after}
      </span>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={labels.slider}
        aria-valuetext={`${position}%`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
      <figcaption className="sr-only">
        {labels.before}: {before.alt}. {labels.after}: {after.alt}.
      </figcaption>
    </figure>
  );
}
