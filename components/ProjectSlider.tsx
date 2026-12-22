"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ProjectCardData } from "./ProjectCard";
import { ArrowLeft, ArrowRight } from "./Icons";

type Props = {
  projects: ProjectCardData[];
  labels: { previous: string; next: string; view: string };
};

/** Large horizontal project slider: drag/swipe or use the arrows; slides snap into place. */
export function ProjectSlider({ projects, labels }: Props) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  // Track which slide is in view to update the counter.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset.index));
      },
      { root: track, threshold: 0.6 },
    );
    track.querySelectorAll("li").forEach((li) => observer.observe(li));
    return () => observer.disconnect();
  }, []);

  const go = (dir: 1 | -1) => {
    const track = trackRef.current;
    const slide = track?.querySelector("li");
    if (!track || !slide) return;
    track.scrollBy({ left: dir * (slide.getBoundingClientRect().width + 16), behavior: "smooth" });
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div>
      <ul
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 [scrollbar-width:none] sm:px-8 lg:px-12 [&::-webkit-scrollbar]:hidden"
        aria-label={labels.view}
      >
        {projects.map((p, i) => (
          <li
            key={p.slug}
            data-index={i}
            className="relative h-[68svh] min-h-[420px] w-[86vw] shrink-0 snap-center overflow-hidden bg-sand sm:w-[72vw] lg:w-[62vw]"
          >
            <Image
              {...p.image}
              alt={p.image.alt}
              sizes="(min-width: 1024px) 62vw, (min-width: 640px) 72vw, 86vw"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-soft)] hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 text-white lg:p-10">
              <div>
                <p className="text-xs tracking-[0.25em] text-white/70 uppercase">
                  {p.caption ?? p.categoryLabel}
                  {p.year ? ` · ${p.year}` : ""}
                </p>
                <h3 className="mt-3 text-3xl sm:text-5xl" lang={p.titleLang}>
                  <Link href={p.href} className="after:absolute after:inset-0">
                    {p.title}
                  </Link>
                </h3>
              </div>
              <span className="hidden size-14 shrink-0 items-center justify-center rounded-full border border-white/40 sm:inline-flex">
                <ArrowRight className="size-5" />
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="container-page mt-8 flex items-center justify-between">
        <p className="text-sm tracking-[0.2em] text-muted" aria-live="polite">
          <span className="text-ink">{pad(current + 1)}</span> / {pad(projects.length)}
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            className="inline-flex size-12 items-center justify-center rounded-full border border-ink/25 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            <ArrowLeft className="size-5" />
            <span className="sr-only">{labels.previous}</span>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="inline-flex size-12 items-center justify-center rounded-full border border-ink/25 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            <ArrowRight className="size-5" />
            <span className="sr-only">{labels.next}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
