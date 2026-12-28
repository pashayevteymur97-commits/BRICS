"use client";

import { useState } from "react";
import { PlanDrawing } from "./PlanDrawing";

type Room = { name: string; area: string };

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  stages: string[];
  rooms: Room[];
  shapes?: string[];
  listTop?: string;
};

/**
 * The floor plan with its room list. When the plan has room outlines,
 * pointing at or tapping a room in the list (or on the plan) lights it up.
 */
export function PlanSection({ src, alt, width, height, stages, rooms, shapes, listTop }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const tall = height > width;
  const interactive = Boolean(shapes?.length);

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
      <div className={tall ? "lg:col-span-6" : "lg:col-span-8"}>
        <PlanDrawing
          src={src}
          alt={alt}
          width={width}
          height={height}
          stages={stages}
          shapes={shapes}
          active={active}
          onSelect={setActive}
          roomLabels={rooms.map((r) => r.name)}
        />
      </div>
      {/* The offset puts the first line level with the top of the outer wall in the drawing. */}
      <ol
        className={`text-sm lg:mt-[calc(var(--list-top)+1px)] ${tall ? "lg:col-span-5 lg:col-start-8" : "lg:col-span-4"}`}
        style={{ "--list-top": listTop ?? "0%" } as React.CSSProperties}
        onPointerLeave={interactive ? () => setActive(null) : undefined}
      >
        {rooms.map((room, i) => {
          const row = (
            <>
              <span className="w-5 shrink-0 text-bronze">{i + 1}</span>
              <span className="grow">{room.name}</span>
              <span className="shrink-0 text-muted">{room.area}</span>
            </>
          );
          return (
            <li key={i} className="border-t border-ink/15">
              {interactive ? (
                <button
                  type="button"
                  aria-pressed={active === i}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive((a) => (a === i ? null : i))}
                  className={`flex w-full items-baseline gap-4 py-3 text-left transition-colors ${active === i ? "bg-bronze/10 text-ink" : "hover:text-ink"}`}
                >
                  {row}
                </button>
              ) : (
                <div className="flex items-baseline gap-4 py-3">{row}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
