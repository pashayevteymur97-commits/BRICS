import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { instagramUrl, site, whatsappUrl } from "@/data/site";
import { navItems } from "./Header";
import { InstagramIcon, UserIcon, WhatsAppIcon } from "./Icons";
import { privacyLabel } from "@/data/privacy";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-ink/10 bg-sand text-ink/75 lg:mt-20">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div className="lg:col-span-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG */}
          <img src="/brand/logo-on-dark.svg" alt={site.name} width={602} height={152} loading="lazy" className="h-auto w-full max-w-sm" />
          <p className="mt-8 max-w-sm text-sm leading-relaxed">{dict.footer.tagline}</p>
        </div>

        <nav aria-label={dict.footer.navigation}>
          <h2 className="font-sans text-xs font-medium tracking-[0.2em] text-ink uppercase">{dict.footer.navigation}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navItems(locale, dict).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-xs font-medium tracking-[0.2em] text-ink uppercase">{dict.footer.contact}</h2>
          <address className="mt-5 space-y-3 text-sm not-italic">
            <p>
              {site.address.street ? `${site.address.street}, ` : ""}
              {locale === "az" ? site.address.city : site.address.cityEn}
            </p>
            <p>
              <a href={`tel:${site.phone}`} className="transition-colors hover:text-ink">
                {site.phoneDisplay}
              </a>
            </p>
            {site.email ? (
              <p>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-ink">
                  {site.email}
                </a>
              </p>
            ) : null}
            {site.openingHoursDisplay ? <p>{site.openingHoursDisplay[locale]}</p> : null}
            <p>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
                @{site.instagram}
              </a>
            </p>
          </address>
          <div className="mt-6 flex gap-2" aria-label={dict.footer.follow}>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center border border-ink/25 transition-colors hover:border-ink hover:text-ink"
            >
              <InstagramIcon className="size-5" />
              <span className="sr-only">Instagram @{site.instagram}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center border border-ink/25 transition-colors hover:border-ink hover:text-ink"
            >
              <WhatsAppIcon className="size-5" />
              <span className="sr-only">{dict.common.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-ink/10">
        <div className="container-page flex items-center justify-between gap-4 py-6 pr-20 text-xs text-ink/60 sm:pr-24">
          <p>
            © {year} {site.name}. {dict.footer.rights}{" "}
            <Link href={`/${locale}/privacy`} className="underline-offset-4 transition-colors hover:text-ink hover:underline">
              {privacyLabel[locale]}
            </Link>
          </p>
          <Link href="/admin" prefetch={false} className="inline-flex min-h-11 items-center gap-2 tracking-[0.16em] uppercase hover:text-ink">
            <UserIcon className="size-4" />
            {dict.nav.login}
          </Link>
        </div>
      </div>
    </footer>
  );
}
