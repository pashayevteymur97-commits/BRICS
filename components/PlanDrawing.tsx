"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; alt: string; width: number; height: number };

/**
 * A floor plan that draws itself line by line, over and over. The animation lives inside the
 * SVG and starts when the picture loads, so it is only added once in view.
 */
export function PlanDrawing({ src, alt, width, height }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} role="img" aria-label={alt} style={{ aspectRatio: `${width} / ${height}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- vector drawing, nothing to optimise */}
      {shown ? <img src={src} alt="" width={width} height={height} className="h-auto w-full" /> : null}
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={width} height={height} className="h-auto w-full" />
      </noscript>
    </div>
  );
}
