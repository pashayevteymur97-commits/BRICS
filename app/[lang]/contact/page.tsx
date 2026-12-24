import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { instagramUrl, site, whatsappUrl } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";
import Image from "next/image";
import { imageProps } from "@/lib/images";
import { ClockIcon, InstagramIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({ locale: lang, path: "/contact", title: dict.meta.contactTitle, description: dict.meta.contactDescription });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.contact;

  const contacts = [
    // No office yet, so no address row. Add one back here when there is a studio to visit.
    { icon: PhoneIcon, label: dict.common.phone, value: site.phoneDisplay, href: `tel:${site.phone}` },
    ...(site.email ? [{ icon: MailIcon, label: dict.common.email, value: site.email, href: `mailto:${site.email}` }] : []),
    { icon: WhatsAppIcon, label: "WhatsApp", value: site.phoneDisplay, href: whatsappUrl, external: true },
    { icon: InstagramIcon, label: dict.common.instagram, value: `@${site.instagram}`, href: instagramUrl, external: true },
    ...(site.openingHoursDisplay ? [{ icon: ClockIcon, label: dict.common.hours, value: site.openingHoursDisplay[lang] }] : []),
  ] as { icon: typeof PhoneIcon; label: string; value: string; href?: string; external?: boolean }[];

  return (
    <>
      <section className="container-page grid gap-16 pt-12 pb-8 lg:grid-cols-12 lg:items-center lg:pt-20">
        <div className="lg:col-span-5">
          <SectionHeading as="h1" eyebrow={t.eyebrow} title={t.title}>
            <p>{t.intro}</p>
          </SectionHeading>
          <ul className="mt-12 space-y-6">
            {contacts.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label} className="flex gap-4">
                <Icon className="mt-0.5 size-5 shrink-0 text-sage-dark" />
                <div>
                  <p className="text-xs tracking-[0.18em] text-muted uppercase">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="link-underline mt-1 inline-block"
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden lg:col-span-6 lg:col-start-7" data-reveal="image">
          <Image
            {...imageProps("/images/projects/landau-library/06.jpg")}
            alt=""
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
      </section>
    </>
  );
}
