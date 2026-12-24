"use client";

import { useEffect, useRef, useState } from "react";
import { site, whatsappUrl } from "@/data/site";
import { CloseIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

/** Floating contact button: opens a small menu with WhatsApp and a phone call. */
export function WhatsAppButton({ label, callLabel }: { label: string; callLabel: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const item =
    "flex min-h-12 items-center gap-3 rounded-full bg-paper/95 py-2 pr-5 pl-2 text-sm text-ink shadow-lg ring-1 ring-ink/10 backdrop-blur transition-colors hover:bg-ink hover:text-paper";

  return (
    <div ref={ref} className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <div
        className={`flex flex-col items-end gap-2 transition-all duration-300 ${open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
        aria-hidden={!open}
      >
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={item} tabIndex={open ? 0 : -1}>
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-[#1f7a4d] text-white">
            <WhatsAppIcon className="size-5" />
          </span>
          WhatsApp
        </a>
        <a href={`tel:${site.phone}`} className={item} tabIndex={open ? 0 : -1}>
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-ink text-paper">
            <PhoneIcon className="size-4" />
          </span>
          {callLabel} · {site.phoneDisplay}
        </a>
      </div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex size-14 items-center justify-center rounded-full bg-[#1f7a4d] text-white shadow-lg shadow-black/30 transition-transform duration-300 hover:scale-105"
      >
        {open ? <CloseIcon className="size-6" /> : <WhatsAppIcon className="size-7" />}
        <span className="sr-only">{label}</span>
      </button>
    </div>
  );
}
