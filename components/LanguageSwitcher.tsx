"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { Flag } from "./Flag";

// Short codes shown next to the flags.
const codes: Record<Locale, string> = { az: "AZ", ru: "RU", en: "ENG" };
// Order in the list: English, Russian, Azerbaijani.
const order: Locale[] = ["en", "ru", "az"];

type Props = { current: Locale; label: string; className?: string; align?: "left" | "right" };

/**
 * Compact language picker: one button with the current language ("RU ▾")
 * that opens a small list of the other languages. Closes on a click outside,
 * on Escape and after a choice.
 */
export function LanguageSwitcher({ current, label, className = "", align = "right" }: Props) {
  const pathname = usePathname();
  // "/az/portfolio" -> "/portfolio"
  const rest = pathname.replace(/^\/[^/]+/, "");
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        ref={button}
        type="button"
        aria-label={`${label}: ${localeNames[current]}`}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-10 items-center gap-2 px-1 text-xs font-medium tracking-[0.15em] text-ink uppercase transition-colors hover:text-bronze"
      >
        <Flag locale={current} />
        {codes[current]}
        <svg viewBox="0 0 10 6" className={`size-2.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden>
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
      <ul
        id={listId}
        hidden={!open}
        className={`absolute top-full z-50 mt-2 min-w-28 border border-ink/10 bg-[#151515] py-2 shadow-2xl ${align === "right" ? "right-0" : "left-0"}`}
      >
        {order.filter((l) => locales.includes(l)).map((locale) => (
          <li key={locale}>
            <Link
              href={`/${locale}${rest}`}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === current ? "true" : undefined}
              onClick={() => setOpen(false)}
              title={localeNames[locale]}
              className={`flex items-center gap-3 px-4 py-2 text-xs font-medium tracking-[0.15em] transition-colors ${
                locale === current ? "text-bronze" : "text-ink/75 hover:bg-white/5 hover:text-ink"
              }`}
            >
              <Flag locale={locale} />
              <span aria-hidden>{codes[locale]}</span>
              <span className="sr-only">{localeNames[locale]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
