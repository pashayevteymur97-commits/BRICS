"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { format } from "@/lib/format";
import { ArrowLeft, ArrowRight, CloseIcon } from "./Icons";

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  placeholder: "blur";
  blurDataURL: string;
};

type Props = {
  images: GalleryImage[];
  labels: { open: string; close: string; previous: string; next: string; counter: string };
};

export function Gallery({ images, labels }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const total = images.length;

  const show = useCallback((i: number) => setIndex(((i % total) + total) % total), [total]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  const close = () => {
    const last = index;
    setIndex(null);
    if (last !== null) triggerRefs.current[last]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (index === null) return;
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "ArrowLeft") show(index - 1);
  };

  // Basic swipe support on touch screens.
  const touchX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null || index === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  const current = index !== null ? images[index] : null;
  // Only portrait pictures: two large ones in a row instead of three small ones,
  // all cut to one shape so that every row lines up (the full picture opens on click).
  const allPortrait = images.every((image) => image.height > image.width);

  return (
    <>
      <ul className={`grid gap-4 sm:grid-cols-2 lg:gap-6 ${allPortrait ? "" : "lg:grid-cols-3"}`}>
        {images.map((image, i) => {
          // Landscape photos span the full row; portrait photos sit side by side.
          const wide = image.width > image.height;
          return (
          <li key={image.src} className={wide ? "sm:col-span-2 lg:col-span-3" : ""} data-reveal>
            <button
              ref={(el) => {
                triggerRefs.current[i] = el;
              }}
              type="button"
              onClick={() => show(i)}
              className={`photo-dim group block w-full cursor-zoom-in overflow-hidden bg-sand ${allPortrait ? "sm:aspect-[6/7]" : ""}`}
            >
              <Image
                {...image}
                alt={image.alt}
                sizes={wide ? "(min-width: 1440px) 1340px, 100vw" : allPortrait ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.02]"
              />
              <span className="sr-only">
                {format(labels.open, { n: i + 1, total })}: {image.alt}
              </span>
            </button>
          </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current?.alt}
        onClose={close}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
      >
        {current ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <p className="text-sm text-white/70" aria-live="polite">
                {format(labels.counter, { n: (index ?? 0) + 1, total })}
              </p>
              <button type="button" onClick={close} className="inline-flex min-h-11 min-w-11 items-center justify-center" autoFocus>
                <CloseIcon />
                <span className="sr-only">{labels.close}</span>
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-6 sm:px-20">
              <Image
                key={current.src}
                {...current}
                alt={current.alt}
                sizes="100vw"
                className="max-h-full w-auto max-w-full object-contain"
              />
              {total > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => show((index ?? 0) - 1)}
                    className="absolute top-1/2 left-2 inline-flex size-12 -translate-y-1/2 items-center justify-center bg-black/50 hover:bg-black sm:left-4"
                  >
                    <ArrowLeft />
                    <span className="sr-only">{labels.previous}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => show((index ?? 0) + 1)}
                    className="absolute top-1/2 right-2 inline-flex size-12 -translate-y-1/2 items-center justify-center bg-black/50 hover:bg-black sm:right-4"
                  >
                    <ArrowRight />
                    <span className="sr-only">{labels.next}</span>
                  </button>
                </>
              ) : null}
            </div>
            <p className="px-4 pb-4 text-center text-sm text-white/70">{current.alt}</p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
