"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export type HeroSlide = {
  href: string;
  title: string;
  titleLang?: string;
  caption?: string;
  image: { src: string; alt: string; width: number; height: number; placeholder: "blur"; blurDataURL: string };
};

/**
 * Full-screen slideshow of the best projects. Changes slide every 6 s,
 * but stays still when the visitor has asked for reduced motion.
 */
export function HeroSlider({ slides, viewLabel, slideLabel }: { slides: HeroSlide[]; viewLabel: string; slideLabel: string }) {
  const [index, setIndex] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (still || slides.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => window.clearInterval(id);
  }, [still, slides.length]);

  const current = slides[index];

  return (
    <section className="relative h-[calc(100svh-4rem)] min-h-[480px] overflow-hidden bg-ink lg:h-[calc(100svh-5rem)]">
      {slides.map((s, i) => (
        <Image
          key={s.href}
          {...s.image}
          alt={i === index ? s.image.alt : ""}
          aria-hidden={i !== index}
          preload={i === 0}
          fetchPriority={i === 0 ? "high" : "low"}
          sizes="100vw"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1.6s] ease-[var(--ease-soft)] ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" aria-hidden />

      <div className="container-page absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pr-24 pb-6 text-white sm:pr-28 lg:pb-8">
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-1 text-xs font-medium tracking-[0.16em] uppercase" aria-live="polite">
          <span lang={current.titleLang}>{current.title}</span>
          {current.caption ? <span className="text-white/75">{current.caption}</span> : null}
        </div>
        <div className="flex items-center gap-6">
          {slides.length > 1 ? (
            <div className="flex gap-1">
              {slides.map((s, i) => (
                <button
                  key={s.href}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`${slideLabel} ${i + 1}: ${s.title}`}
                  aria-current={i === index}
                  className="group inline-flex min-h-11 min-w-8 items-center justify-center"
                >
                  <span className={`h-px w-6 transition-colors ${i === index ? "bg-white" : "bg-white/40 group-hover:bg-white/80"}`} />
                </button>
              ))}
            </div>
          ) : null}
          <Link href={current.href} className="btn min-h-11 bg-white/90 px-5 whitespace-nowrap text-ink hover:bg-white">
            {viewLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
