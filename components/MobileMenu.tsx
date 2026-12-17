"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NavLink } from "./NavLink";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CloseIcon, MenuIcon, UserIcon, WhatsAppIcon } from "./Icons";
import type { Locale } from "@/i18n/config";

type Item = { href: string; label: string; exact?: boolean };

type Props = {
  locale: Locale;
  items: Item[];
  labels: { open: string; close: string; menu: string; language: string; whatsapp: string; login: string };
  whatsappUrl: string;
};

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

  // Close automatically if the window grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="-mr-2 inline-flex min-h-11 min-w-11 items-center justify-center"
      >
        <MenuIcon />
        <span className="sr-only">{labels.open}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={labels.menu}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-sm bg-paper p-0 text-ink backdrop:bg-black/60"
      >
        <div className="flex h-full flex-col px-6 pt-4 pb-8">
          <div className="flex items-center justify-between">
            <LanguageSwitcher current={locale} label={labels.language} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="-mr-2 inline-flex min-h-11 min-w-11 items-center justify-center"
            >
              <CloseIcon />
              <span className="sr-only">{labels.close}</span>
            </button>
          </div>
          <nav aria-label={labels.menu} className="mt-10 flex-1">
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    exact={item.exact}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-3xl font-light uppercase"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
            <WhatsAppIcon className="size-5" />
            {labels.whatsapp}
          </a>
          <Link href="/admin" prefetch={false} onClick={() => setOpen(false)} className="btn-outline mt-3 w-full">
            <UserIcon className="size-4" />
            {labels.login}
          </Link>
        </div>
      </dialog>
    </div>
  );
}
