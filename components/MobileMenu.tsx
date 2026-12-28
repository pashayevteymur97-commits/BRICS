"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NavLink } from "./NavLink";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CloseIcon, InstagramIcon, MailIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { instagramUrl, site } from "@/data/site";
import type { Locale } from "@/i18n/config";

type Item = { href: string; label: string; exact?: boolean };

type Props = {
  locale: Locale;
  items: Item[];
  labels: { open: string; close: string; menu: string; language: string; whatsapp: string; login: string };
  whatsappUrl: string;
};

/** Menu panel that slides in from the right: links on top, contacts at the bottom. */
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
        // A click on the dimmed area outside the panel closes the menu.
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        className="menu-panel m-0 ml-auto h-dvh max-h-none w-full max-w-none bg-[#151515] p-0 text-ink shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-[2px] sm:w-[440px]"
      >
        <div className="flex h-full flex-col px-8 pb-10 sm:px-12">
          <div className="flex h-16 items-center justify-between lg:h-20">
            <LanguageSwitcher current={locale} label={labels.language} align="left" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="-mr-2 inline-flex min-h-11 min-w-11 items-center justify-center gap-3 text-xs tracking-[0.2em] uppercase transition-colors hover:text-bronze"
            >
              {labels.close}
              <CloseIcon className="size-5" />
            </button>
          </div>

          <nav aria-label={labels.menu} className="mt-10 flex-1 overflow-y-auto lg:mt-14">
            <ul className="space-y-1">
              {items.map((item, i) => (
                <li key={item.href} className="menu-item" style={{ "--d": `${150 + i * 60}ms` } as React.CSSProperties}>
                  <NavLink
                    href={item.href}
                    exact={item.exact}
                    onClick={() => setOpen(false)}
                    className="inline-block py-2 text-2xl font-normal tracking-[0.02em] uppercase transition-colors hover:text-bronze sm:text-3xl"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-item space-y-4 text-sm" style={{ "--d": "450ms" } as React.CSSProperties}>
            <a href={`tel:${site.phone}`} className="flex items-center gap-3 text-ink/70 transition-colors hover:text-ink">
              <PhoneIcon className="size-4" />
              {site.phoneDisplay}
            </a>
            {site.email ? (
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-ink/70 transition-colors hover:text-ink">
                <MailIcon className="size-4" />
                {site.email}
              </a>
            ) : null}
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-ink/70 transition-colors hover:text-ink">
              <InstagramIcon className="size-4" />@{site.instagram}
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full">
              <WhatsAppIcon className="size-5" />
              {labels.whatsapp}
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
