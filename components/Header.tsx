import Link from "next/link";
import { UserIcon } from "./Icons";
import { Logo } from "./Logo";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { site, whatsappUrl } from "@/data/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";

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
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/40 backdrop-blur-md">
      <div className="container-page grid h-16 grid-cols-[1fr_auto] items-center gap-6 lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: main links (desktop) */}
        <nav aria-label={dict.nav.primary} className="hidden lg:block">
          <ul className="flex items-center gap-8 text-xs tracking-[0.18em] uppercase">
            {items.slice(1, 4).map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className="py-2">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Centre: logo */}
        <Link href={`/${locale}`} className="shrink-0 justify-self-start lg:justify-self-center" aria-label={`${site.name}, ${dict.nav.home}`}>
          <Logo />
        </Link>

        {/* Right: contact, language, login, menu */}
        <div className="flex items-center justify-end gap-5">
          <div className="hidden items-center gap-5 lg:flex">
            <Link href={`/${locale}/contact`} className="btn min-h-10 bg-bronze px-5 text-black hover:bg-white">
              {dict.nav.contact}
            </Link>
            <LanguageSwitcher current={locale} label={dict.nav.language} />
            <Link
              href="/admin"
              prefetch={false}
              aria-label={dict.nav.login}
              title={dict.nav.login}
              className="inline-flex min-h-11 min-w-8 items-center justify-center text-muted transition-colors hover:text-ink"
            >
              <UserIcon className="size-4" />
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
