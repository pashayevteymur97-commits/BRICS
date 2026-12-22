import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { instagramUrl, site, whatsappUrl } from "@/data/site";

/** The "business card" itself: big call to talk, then phone, WhatsApp, Instagram, e-mail. */
export function ContactBlock({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const rows = [
    { label: dict.common.whatsapp, value: site.phoneDisplay, href: whatsappUrl, external: true },
    { label: dict.common.instagram, value: `@${site.instagram}`, href: instagramUrl, external: true },
    site.email ? { label: dict.common.email, value: site.email, href: `mailto:${site.email}`, external: false } : null,
    {
      label: dict.common.address,
      value: [site.address.street, locale === "az" ? site.address.city : site.address.cityEn].filter(Boolean).join(", "),
      href: undefined,
      external: false,
    },
  ].filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <section className="container-page mt-28 lg:mt-40" aria-labelledby="contact-title">
      <h2 id="contact-title" className="display text-[2.1rem] sm:text-5xl lg:text-7xl">
        {dict.home.contactTitle}
      </h2>
      <dl className="mt-12 grid border-t border-ink/15 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {rows.map((r) => (
          <div key={r.label} className="border-b border-ink/15 py-6 sm:pr-6 lg:border-b-0">
            <dt className="text-xs tracking-[0.16em] text-muted uppercase">{r.label}</dt>
            <dd className="mt-2 text-lg">
              {r.href ? (
                <a
                  href={r.href}
                  {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="link-underline"
                >
                  {r.value}
                </a>
              ) : (
                r.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
