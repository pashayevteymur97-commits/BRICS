import Link from "next/link";
import { Logo, LogoMark } from "./Logo";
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
    // "About" is hidden for now; put this line back to show it again.
    // { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];
}

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = navItems(locale, dict);
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/40 backdrop-blur-md">
      <div className="container-page grid h-16 grid-cols-[1fr_auto] items-center gap-6 lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: the bronze "B" mark, then the main links (desktop) */}
        <div className="hidden items-center gap-10 lg:flex">
          <Link
            href={`/${locale}`}
            className="shrink-0"
            aria-label={`${site.name}, ${dict.nav.home}`}
          >
            <LogoMark className="h-10 w-auto text-bronze" />
          </Link>
          <nav aria-label={dict.nav.primary}>
            <ul className="flex items-center gap-8 text-xs tracking-[0.18em] uppercase">
              {items.slice(1, 3).map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} className="py-2">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Logo. On phones (no "B" there) it leads home; on desktop it is not a
            link, as the "B" on the left leads home. */}
        <Link href={`/${locale}`} aria-label={site.name} className="shrink-0 justify-self-start lg:hidden">
          <Logo />
        </Link>
        <span className="hidden shrink-0 justify-self-center lg:block" role="img" aria-label={site.name}>
          <Logo />
        </span>

        {/* Right: language and menu */}
        <div className="flex items-center justify-end gap-5">
          <div className="hidden items-center gap-5 lg:flex">
            <LanguageSwitcher current={locale} label={dict.nav.language} />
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
