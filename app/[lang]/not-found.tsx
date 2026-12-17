"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { notFoundText } from "@/i18n/not-found-text";

export default function NotFound() {
  // not-found.tsx receives no params, so take the language from the URL.
  const first = usePathname()?.split("/")[1] ?? "";
  const locale = hasLocale(first) ? first : defaultLocale;
  const t = notFoundText[locale];

  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-5xl sm:text-6xl">{t.title}</h1>
      <p className="mt-5 max-w-md text-lg text-muted">{t.text}</p>
      <Link href={`/${locale}`} className="btn-primary mt-10">
        {t.back}
      </Link>
    </section>
  );
}
