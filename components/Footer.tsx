import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { instagramUrl, site, whatsappUrl } from "@/data/site";
import { navItems } from "./Header";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-ink text-paper/80 lg:mt-32">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div className="lg:col-span-2">
          <p className="font-serif text-3xl text-paper">{site.name}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{dict.footer.tagline}</p>
        </div>

        <nav aria-label={dict.footer.navigation}>
          <h2 className="font-sans text-xs font-medium tracking-[0.2em] text-paper uppercase">{dict.footer.navigation}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navItems(locale, dict).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-xs font-medium tracking-[0.2em] text-paper uppercase">{dict.footer.contact}</h2>
          <address className="mt-5 space-y-3 text-sm not-italic">
            <p>
              {site.address.street}, {locale === "az" ? site.address.city : site.address.cityEn}
            </p>
            <p>
              <a href={`tel:${site.phone}`} className="transition-colors hover:text-paper">
                {site.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-paper">
                {site.email}
              </a>
            </p>
            <p>{site.openingHoursDisplay[locale]}</p>
          </address>
          <div className="mt-6 flex gap-2" aria-label={dict.footer.follow}>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center border border-paper/25 transition-colors hover:border-paper hover:text-paper"
            >
              <InstagramIcon className="size-5" />
              <span className="sr-only">Instagram @{site.instagram}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center border border-paper/25 transition-colors hover:border-paper hover:text-paper"
            >
              <WhatsAppIcon className="size-5" />
              <span className="sr-only">{dict.common.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <p className="container-page py-6 text-xs text-paper/60">
          © {year} {site.name}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
