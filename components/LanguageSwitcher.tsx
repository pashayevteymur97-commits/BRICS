"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeNames, type Locale } from "@/i18n/config";

type Props = { current: Locale; label: string; className?: string };

export function LanguageSwitcher({ current, label, className = "" }: Props) {
  const pathname = usePathname();
  // "/az/portfolio" -> "/portfolio"
  const rest = pathname.replace(/^\/[^/]+/, "");

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center gap-1 text-xs font-medium tracking-[0.15em] uppercase">
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={`/${locale}${rest}`}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === current ? "true" : undefined}
              title={localeNames[locale]}
              className={`inline-flex min-h-10 min-w-10 items-center justify-center px-1 transition-colors ${
                locale === current ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              <span className="sr-only">{localeNames[locale]}</span>
              <span aria-hidden>{locale}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
