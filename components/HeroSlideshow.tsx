"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { imageProps } from "@/lib/images";

export type HeroSlide = { src: string; title: string; href: string; position?: string };

const INTERVAL = 6000;

/**
 * Full-screen cross-fade of project renders behind the hero. Each slide fades
 * in over the last one while slowly zooming (a "Ken Burns" move). The project
 * name of the current slide sits in the bottom-right corner and links to it.
 * Autoplay stops for visitors who ask for reduced motion and while the tab is
 * hidden.
 */
export function HeroSlideshow({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // While the opening intro plays, wait for it before the first change.
    const startDelay = document.documentElement.classList.contains("intro-on") ? 4800 : 0;
    let timer: number | undefined;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        if (!document.hidden) setActive((i) => (i + 1) % slides.length);
      }, INTERVAL);
    }, startDelay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, [slides.length]);

  const current = slides[active];

  return (
    <>
      <div className="absolute inset-0" aria-hidden>
        {slides.map((s, i) => (
          <div key={s.src} className={`hero-slide absolute inset-0 ${i === active ? "is-active" : ""}`}>
            <Image
              {...imageProps(s.src)}
              alt=""
              sizes="100vw"
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : "auto"}
              loading={i === 0 ? undefined : "lazy"}
              className="hero-slide-img h-full w-full object-cover"
              style={{ objectPosition: s.position ?? "center" }}
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,10,0.5),rgba(10,10,10,0.86))]" aria-hidden />
      {current ? (
        <div className="absolute right-28 bottom-10 z-10 hidden items-center gap-5 text-white lg:flex">
          <Link
            href={current.href}
            key={current.src}
            className="hero-caption text-[0.65rem] tracking-[0.35em] text-white/80 uppercase transition-colors hover:text-bronze"
          >
            {current.title}
          </Link>
          <span className="flex gap-1.5" aria-hidden>
            {slides.map((s, i) => (
              <span key={s.src} className={`h-px w-6 transition-colors duration-700 ${i === active ? "bg-bronze" : "bg-white/30"}`} />
            ))}
          </span>
        </div>
      ) : null}
    </>
  );
}
