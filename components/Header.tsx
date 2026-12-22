import Link from "next/link";
import { UserIcon } from "./Icons";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { site, whatsappUrl } from "@/data/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

export function navItems(locale: Locale, dict: Dictionary) {
  return [
    { href: `/${locale}`, label: dict.nav.home, exact: true },
    { href: `/${locale}/portfolio`, label: dict.nav.portfolio },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];
}

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = navItems(locale, dict);
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/35 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link href={`/${locale}`} className="text-xl font-light tracking-[0.35em] uppercase" aria-label={`${site.name}, ${dict.nav.home}`}>
          {site.shortName}
          <span className="ml-2 hidden text-xs font-sans tracking-[0.3em] text-muted uppercase sm:inline">Interior</span>
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden items-center gap-6 lg:flex">
          <LanguageSwitcher current={locale} label={dict.nav.language} />
          <Link
            href="/admin"
            prefetch={false}
            className="inline-flex min-h-11 items-center gap-2 text-xs tracking-[0.16em] text-muted uppercase transition-colors hover:text-ink"
          >
            <UserIcon className="size-4" />
            {dict.nav.login}
          </Link>
          <Link href={`/${locale}/contact`} className="btn-primary min-h-11 px-5">
            {dict.common.bookConsultation}
          </Link>
          </div>

        <MobileMenu
          locale={locale}
          items={items}
          whatsappUrl={whatsappUrl}
          labels={{
            open: dict.nav.openMenu,
            close: dict.nav.closeMenu,
            menu: dict.nav.menu,
            language: dict.nav.language,
            whatsapp: dict.common.whatsapp,
            login: dict.nav.login,
          }}
        />
        </div>
      </div>
    </header>
  );
}
