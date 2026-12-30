// TEST PAGES: three designs for the contact page, at /contact/1, /contact/2 and
// /contact/3. Not linked anywhere and hidden from search engines. Delete this
// folder once one design is chosen and moved into ../page.tsx.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { imageProps } from "@/lib/images";
import { projects } from "@/data/projects";
import { instagramUrl, site, whatsappUrl } from "@/data/site";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { LiveClock } from "@/components/LiveClock";
import { ArrowRight, InstagramIcon } from "@/components/Icons";

const VARIANTS = ["1", "2", "3"] as const;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    VARIANTS.map((variant) => ({ lang, variant })),
  );
}

export const metadata: Metadata = { robots: { index: false, follow: false } };

const words = {
  talk: { az: "Gəlin danışaq", en: "Let's talk", ru: "Давайте обсудим" },
  call: { az: "Zəng edin", en: "Call", ru: "Позвонить" },
  mail: { az: "Poçt", en: "Email", ru: "Почта" },
  city: { az: "Bakı", en: "Baku", ru: "Баку" },
  latest: { az: "Son işlər", en: "Latest work", ru: "Последние работы" },
} satisfies Record<string, Record<Locale, string>>;

type Pic = { src: string; alt: string; href: string };

function pictures(lang: Locale): Pic[] {
  return projects.flatMap((p) =>
    [p.cover, ...p.images.slice(1, 3)].map((im) => ({
      src: im.src,
      alt: im.alt[lang],
      href: `/${lang}/portfolio/${p.slug}`,
    })),
  );
}

function contactRows(lang: Locale) {
  return [
    {
      label: "WhatsApp",
      value: site.phoneDisplay,
      href: whatsappUrl,
      external: true,
    },
    {
      label: words.call[lang],
      value: site.phoneDisplay,
      href: `tel:${site.phone}`,
    },
    {
      label: "Instagram",
      value: `@${site.instagram}`,
      href: instagramUrl,
      external: true,
    },
    ...(site.email
      ? [
          {
            label: words.mail[lang],
            value: site.email,
            href: `mailto:${site.email}`,
          },
        ]
      : []),
  ] as { label: string; value: string; href: string; external?: boolean }[];
}

const ext = (external?: boolean) =>
  external ? { target: "_blank", rel: "noopener noreferrer" } : {};

export default async function ContactTest({
  params,
}: {
  params: Promise<{ lang: string; variant: string }>;
}) {
  const { lang, variant } = await params;
  if (
    !hasLocale(lang) ||
    !VARIANTS.includes(variant as (typeof VARIANTS)[number])
  )
    notFound();
  const dict = await getDictionary(lang);
  const pics = pictures(lang);
  const rows = contactRows(lang);

  // 1: contacts on the left, endless columns of renders on the right
  if (variant === "1") {
    const cols = [0, 1, 2].map((c) => pics.filter((_, i) => i % 3 === c));
    return (
      <section className="container-page grid gap-12 pt-12 pb-8 lg:h-[calc(100svh-5rem)] lg:grid-cols-12 lg:items-center lg:overflow-hidden lg:pt-0 lg:pb-0">
        <div className="lg:col-span-5">
          <p className="eyebrow">{dict.contact.eyebrow}</p>
          <h1 className="mt-4 text-[2.4rem] leading-[1.05] uppercase sm:text-6xl lg:text-7xl">
            {words.talk[lang]}
          </h1>
          <p className="mt-6 max-w-md text-muted">{dict.contact.intro}</p>
          <ul className="mt-10 border-t border-ink/10">
            {rows.map((r) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  {...ext(r.external)}
                  className="group flex items-baseline justify-between gap-4 border-b border-ink/10 py-4"
                >
                  <span className="text-xs tracking-[0.2em] text-muted uppercase">
                    {r.label}
                  </span>
                  <span className="flex items-center gap-3 text-lg transition-colors group-hover:text-bronze">
                    {r.value}
                    <ArrowRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="marquee-wrap relative -mx-5 grid h-[70svh] grid-cols-2 gap-3 overflow-hidden sm:mx-0 sm:grid-cols-3 lg:col-span-7 lg:h-full">
          {cols.map((col, c) => (
            <div
              key={c}
              className={`marquee-col ${c % 2 ? "marquee-down" : "marquee-up"} ${c === 2 ? "hidden sm:block" : ""}`}
            >
              {[...col, ...col].map((p, i) => (
                <Link
                  key={i}
                  href={p.href}
                  className="mb-3 block overflow-hidden"
                  tabIndex={i < col.length ? 0 : -1}
                  aria-hidden={i >= col.length || undefined}
                >
                  <Image
                    {...imageProps(p.src)}
                    alt={i < col.length ? p.alt : ""}
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </Link>
              ))}
            </div>
          ))}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-paper to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper to-transparent" />
        </div>
      </section>
    );
  }

  // 2: full-screen slideshow with huge contact lines on top
  if (variant === "2") {
    const slides = projects
      .slice(0, 6)
      .map((p) => ({
        src: p.cover.src,
        title: p.title[lang],
        href: `/${lang}/portfolio/${p.slug}`,
      }));
    return (
      <section className="relative -mt-16 flex min-h-[100svh] items-end overflow-hidden lg:-mt-20">
        <HeroSlideshow slides={slides} />
        <div className="pointer-events-none absolute inset-0 bg-black/60" />
        <div className="container-page relative pt-32 pb-16 lg:pb-24">
          <h1 className="text-[2.6rem] leading-none text-white uppercase sm:text-7xl lg:text-[7rem]">
            {words.talk[lang]}
          </h1>
          <ul className="mt-10 border-t border-white/20 lg:mt-14">
            {rows.map((r) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  {...ext(r.external)}
                  className="group flex flex-col gap-1 border-b border-white/20 py-4 text-white sm:flex-row sm:items-baseline sm:justify-between lg:py-5"
                >
                  <span className="text-2xl uppercase transition-transform duration-500 group-hover:translate-x-3 sm:text-4xl lg:text-5xl">
                    {r.label}
                  </span>
                  <span className="text-sm tracking-[0.15em] text-white/60 transition-colors group-hover:text-bronze sm:text-base">
                    {r.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  // 3: big BAKU with the live time, phone and mail, then six recent renders
  const latest = projects
    .slice(0, 6)
    .map((p) => ({
      src: p.cover.src,
      alt: p.cover.alt[lang],
      href: `/${lang}/portfolio/${p.slug}`,
    }));
  return (
    <section className="container-page pt-12 pb-8 lg:pt-20">
      <p className="eyebrow">{dict.contact.eyebrow}</p>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-b border-ink/10 pb-8">
        <h1 className="text-[4.5rem] leading-[0.85] font-light uppercase sm:text-[9rem] lg:text-[13rem]">
          {words.city[lang]}
        </h1>
        <p className="pb-3 text-3xl font-light tabular-nums text-bronze sm:text-5xl">
          <LiveClock />
        </p>
      </div>
      <div className="grid gap-8 py-10 sm:grid-cols-2 lg:py-14">
        <a
          href={`tel:${site.phone}`}
          className="text-2xl transition-colors hover:text-bronze sm:text-4xl"
        >
          {site.phoneDisplay}
        </a>
        {site.email ? (
          <a
            href={`mailto:${site.email}`}
            className="text-2xl transition-colors hover:text-bronze sm:text-right sm:text-4xl"
          >
            {site.email}
          </a>
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-4 pt-4">
        <p className="eyebrow">{words.latest[lang]}</p>
        <a
          href={instagramUrl}
          {...ext(true)}
          className="flex items-center gap-2 text-sm tracking-[0.15em] uppercase hover:text-bronze"
        >
          <InstagramIcon className="size-4" /> @{site.instagram}
        </a>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {latest.map((p) => (
          <li key={p.src}>
            <Link href={p.href} className="group block overflow-hidden">
              <Image
                {...imageProps(p.src)}
                alt={p.alt}
                sizes="(min-width: 640px) 33vw, 50vw"
                className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
