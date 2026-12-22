"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NavLink } from "./NavLink";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CloseIcon, InstagramIcon, MenuIcon, PhoneIcon, UserIcon, WhatsAppIcon } from "./Icons";
import { instagramUrl, site } from "@/data/site";
import type { Locale } from "@/i18n/config";

type Item = { href: string; label: string; exact?: boolean };

type Props = {
  locale: Locale;
  items: Item[];
  labels: { open: string; close: string; menu: string; language: string; whatsapp: string; login: string };
  whatsappUrl: string;
};

/** Full-screen menu used on every screen size: big numbered links, contacts on the side. */
export function MobileMenu({ locale, items, labels, whatsappUrl }: Props) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu after navigating to another page.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="-mr-2 inline-flex min-h-11 min-w-11 items-center justify-center gap-3 text-xs tracking-[0.2em] uppercase"
      >
        <span className="hidden lg:inline">{labels.menu}</span>
        <MenuIcon />
        <span className="sr-only">{labels.open}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={labels.menu}
        onClose={() => setOpen(false)}
        className="menu-panel m-0 h-dvh max-h-none w-screen max-w-none bg-paper p-0 text-ink backdrop:bg-black"
      >
        <div className="container-page flex h-full flex-col pb-8">
          <div className="flex h-16 items-center justify-between lg:h-20">
            <LanguageSwitcher current={locale} label={labels.language} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="-mr-2 inline-flex min-h-11 min-w-11 items-center justify-center gap-3 text-xs tracking-[0.2em] uppercase"
            >
              <span className="hidden lg:inline">{labels.close}</span>
              <CloseIcon />
            </button>
          </div>

          <div className="mt-8 grid flex-1 content-start gap-12 overflow-y-auto lg:mt-12 lg:grid-cols-12 lg:content-center">
            <nav aria-label={labels.menu} className="lg:col-span-8">
              <ul>
                {items.map((item, i) => (
                  <li key={item.href} className="menu-item border-b border-ink/10" style={{ "--d": `${120 + i * 70}ms` } as React.CSSProperties}>
                    <NavLink
                      href={item.href}
                      exact={item.exact}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-5 py-3 text-4xl font-light tracking-[-0.01em] uppercase sm:text-6xl lg:py-4 lg:text-7xl"
                    >
                      <span className="w-8 shrink-0 text-xs tracking-[0.2em] text-muted">0{i + 1}</span>
                      <span className="transition-transform duration-500 group-hover:translate-x-3">{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="menu-item space-y-6 text-sm lg:col-span-3 lg:col-start-10" style={{ "--d": "520ms" } as React.CSSProperties}>
              <a href={`tel:${site.phone}`} className="flex items-center gap-3 text-muted hover:text-ink">
                <PhoneIcon className="size-4" />
                {site.phoneDisplay}
              </a>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted hover:text-ink">
                <InstagramIcon className="size-4" />@{site.instagram}
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                <WhatsAppIcon className="size-5" />
                {labels.whatsapp}
              </a>
              <Link href="/admin" prefetch={false} onClick={() => setOpen(false)} className="btn-outline w-full">
                <UserIcon className="size-4" />
                {labels.login}
              </Link>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
