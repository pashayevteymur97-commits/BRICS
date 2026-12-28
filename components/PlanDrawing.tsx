"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  stages: string[];
  /** Room outlines in the drawing's coordinates; the active one is lit up. */
  shapes?: string[];
  active?: number | null;
  onSelect?: (index: number | null) => void;
  roomLabels?: string[];
};

/**
 * A floor plan that tells its story over and over: the flat as it was, the walls
 * taken down, the new walls, the finished layout. The drawing and all timings live
 * in the SVG file (its styles also move the stage labels below), so the SVG is
 * placed in the page itself. It loads when first in view and rests when out of view.
 */
export function PlanDrawing({
  src,
  alt,
  width,
  height,
  stages,
  shapes,
  active = null,
  onSelect,
  roomLabels,
}: Props) {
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
      .then((res) =>
        res.ok ? res.text() : Promise.reject(new Error(String(res.status))),
      )
      .then(setSvg)
      .catch(() => {
        if (!abort.signal.aborted) setFailed(true);
      });
    return () => abort.abort();
  }, [wanted, src]);

  const viewBox = svg?.match(/viewBox="([^"]+)"/)?.[1];
  // Length of one animation cycle, read from the drawing's own styles. While a
  // room is chosen the drawing holds on the finished layout (80% into the cycle),
  // so a room only ever lights up on the final stage.
  const cycle = Number(svg?.match(/animation:plan-\d+ ([\d.]+)s/)?.[1] ?? 0);
  const holdFinal = active !== null && cycle > 0;

  return (
    <div
      ref={ref}
      className={[visible ? "" : "plan-paused", holdFinal ? "plan-final" : ""].join(" ").trim() || undefined}
      style={holdFinal ? ({ "--plan-final": `-${(cycle * 0.8).toFixed(2)}s` } as React.CSSProperties) : undefined}
    >
      <div className="relative" style={{ aspectRatio: `${width} / ${height}` }}>
        <div role="img" aria-label={alt} className="h-full">
          {svg ? (
            <div
              className="[&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          ) : null}
          {failed ? (
            // eslint-disable-next-line @next/next/no-img-element -- vector drawing, nothing to optimise
            <img
              src={src}
              alt=""
              width={width}
              height={height}
              className="h-auto w-full"
            />
          ) : null}
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              width={width}
              height={height}
              className="h-auto w-full"
            />
          </noscript>
        </div>
        {shapes && viewBox ? (
          <svg
            viewBox={viewBox}
            className="absolute inset-0 h-full w-full"
            aria-hidden
            onPointerLeave={() => onSelect?.(null)}
          >
            {shapes.map((d, i) => (
              <path
                key={i}
                d={d}
                onPointerEnter={() => onSelect?.(i)}
                onClick={() => onSelect?.(i)}
                className={`plan-room cursor-pointer ${active === i && holdFinal ? "is-active" : ""}`}
              >
                {roomLabels?.[i] ? <title>{roomLabels[i]}</title> : null}
              </path>
            ))}
          </svg>
        ) : null}
      </div>
      <ol
        className={`plan-stages mt-6 grid ${stages.length === 3 ? "grid-cols-3" : "grid-cols-4"} gap-2 sm:gap-4 ${svg ? "" : "invisible"}`}
      >
        {stages.map((stage, i) => (
          <li
            key={stage}
            className={`plan-stage-${i + 1} relative border-t border-ink/20 pt-3 text-[0.7rem] leading-snug sm:text-sm`}
          >
            <i
              className="absolute inset-x-0 -top-px h-px origin-left bg-bronze"
              aria-hidden
            />
            {stage}
          </li>
        ))}
      </ol>
    </div>
  );
}
