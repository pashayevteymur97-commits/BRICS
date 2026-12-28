"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; alt: string; width: number; height: number; stages: string[] };

/**
 * A floor plan that tells its story over and over: the flat as it was, the walls
 * taken down, the new walls, the finished layout. The drawing and all timings live
 * in the SVG file (its styles also move the stage labels below), so the SVG is
 * placed in the page itself. It loads when first in view and rests when out of view.
 */
export function PlanDrawing({ src, alt, width, height, stages }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [wanted, setWanted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setWanted(true);
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!wanted) return;
    const abort = new AbortController();
    fetch(src, { signal: abort.signal })
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error(String(res.status)))))
      .then(setSvg)
      .catch(() => {
        if (!abort.signal.aborted) setFailed(true);
      });
    return () => abort.abort();
  }, [wanted, src]);

  return (
    <div ref={ref} className={visible ? undefined : "plan-paused"}>
      <div role="img" aria-label={alt} style={{ aspectRatio: `${width} / ${height}` }}>
        {svg ? <div className="[&>svg]:block [&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} /> : null}
        {/* eslint-disable-next-line @next/next/no-img-element -- vector drawing, nothing to optimise */}
        {failed ? <img src={src} alt="" width={width} height={height} className="h-auto w-full" /> : null}
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" width={width} height={height} className="h-auto w-full" />
        </noscript>
      </div>
      <ol className={`plan-stages mt-6 grid ${stages.length === 3 ? "grid-cols-3" : "grid-cols-4"} gap-2 sm:gap-4 ${svg ? "" : "invisible"}`}>
        {stages.map((stage, i) => (
          <li key={stage} className={`plan-stage-${i + 1} relative border-t border-ink/20 pt-3 text-[0.7rem] leading-snug sm:text-sm`}>
            <i className="absolute inset-x-0 -top-px h-px origin-left bg-bronze" aria-hidden />
            {stage}
          </li>
        ))}
      </ol>
    </div>
  );
}
