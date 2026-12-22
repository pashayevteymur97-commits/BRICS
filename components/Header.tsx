import Link from "next/link";
import { Logo } from "./Logo";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { site, whatsappUrl } from "@/data/site";
import { NavLink } from "./NavLink";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

/** A business-card site: only the portfolio and the contacts in the menu. */
export function navItems(locale: Locale, dict: Dictionary) {
  return [
    { href: `/${locale}`, label: dict.nav.home, exact: true },
    { href: `/${locale}/portfolio`, label: dict.nav.portfolio },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];
}

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = navItems(locale, dict);
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link href={`/${locale}`} className="text-ink" aria-label={`${site.name}, ${dict.nav.home}`}>
          <Logo showTagline />
        </Link>

        <div className="hidden items-center gap-10 lg:flex">
          <nav aria-label={dict.nav.primary}>
            <ul className="flex items-center gap-9 text-xs font-medium tracking-[0.16em] uppercase">
              {items.slice(1).map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} className="py-2">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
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
    </header>
  );
}
