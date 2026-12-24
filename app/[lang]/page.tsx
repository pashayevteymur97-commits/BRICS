import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { imageProps } from "@/lib/images";
import { toCard } from "@/lib/project-cards";
import { categories, featuredProjects, projects } from "@/data/projects";
import { site, instagramUrl, whatsappUrl } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectSlider } from "@/components/ProjectSlider";
import { ScrollWords } from "@/components/ScrollWords";
import { LiveClock } from "@/components/LiveClock";
import { ArrowRight, InstagramIcon, WhatsAppIcon } from "@/components/Icons";

// Square tiles for the Instagram block. Swap for your latest posts' photos.
const instagramTiles = ["03", "06", "13", "15", "18", "19"].map(
  (n) => `/images/projects/landau-library/${n}.jpg`,
);

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    ...pageMetadata({ locale: lang, path: "", title: dict.meta.homeTitle, description: dict.meta.homeDescription }),
    title: { absolute: `${site.name} | ${dict.meta.homeTitle}` },
  };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.home;

  return (
    <>
      {/* Hero */}
      <section className="relative -mt-16 flex min-h-[100svh] items-end overflow-hidden lg:-mt-20">
        <Image
          {...imageProps("/images/projects/landau-library/15.jpg")}
          alt=""
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hero-zoom absolute inset-0 h-full w-full object-cover object-[center_62%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/45" aria-hidden />
        <div className="container-page relative pt-40 pb-14 text-white lg:pb-20">
          <p className="rise text-xs font-medium tracking-[0.3em] text-white/80 uppercase" style={{ "--d": "300ms" } as React.CSSProperties}>
            {t.heroEyebrow}
          </p>
          <h1 style={{ "--d": "450ms" } as React.CSSProperties} className="rise mt-6 max-w-5xl text-[2.4rem] leading-[1.1] sm:text-6xl lg:text-7xl xl:text-[5.5rem]">{t.heroTitle}</h1>
          <div className="rise mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between" style={{ "--d": "700ms" } as React.CSSProperties}>
            <p className="max-w-md text-base leading-relaxed text-white/80 sm:text-lg">{t.heroText}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href={`/${lang}/portfolio`} className="btn bg-white text-black hover:bg-white/85">
                {dict.common.viewProjects}
              </Link>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="btn border border-white/50 text-white hover:border-white hover:bg-white hover:text-black">
                <InstagramIcon className="size-4" />
                Instagram
              </a>
            </div>
          </div>
        </div>
        <span className="absolute bottom-0 left-1/2 hidden h-14 w-px -translate-x-1/2 bg-white/25 lg:block" aria-hidden>
          <span className="scroll-cue absolute inset-0 bg-white" />
        </span>
      </section>

      {/* Manifesto */}
      <section className="py-24 lg:py-40">
        <div className="container-page">
          <ScrollWords
            text={dict.manifesto.text}
            className="max-w-6xl text-[1.7rem] leading-[1.2] font-light uppercase sm:text-4xl lg:text-[3.4rem]"
          />
        </div>
      </section>

      {/* Featured projects */}
      <section className="pb-20 lg:pb-32">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow={t.featuredEyebrow} title={t.featuredTitle} />
            <Link href={`/${lang}/portfolio`} className="btn-outline shrink-0">
              {dict.common.viewAll}
            </Link>
          </div>
        </div>
        <div className="mt-12 lg:mt-16" data-reveal>
          <ProjectSlider
            projects={featuredProjects.map((p) => toCard(p, lang, dict))}
            labels={{ previous: dict.project.previous, next: dict.project.next, view: t.featuredTitle }}
          />
        </div>
      </section>

      {/* Directions: large type list, one line per project category */}
      <section className="pt-20 lg:pt-32">
        <div className="container-page">
          <p className="eyebrow" data-reveal>
            {t.directionsEyebrow}
          </p>
          <ul className="mt-8 border-t border-ink/10">
            {categories.map((c, i) => (
              <li key={c} data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}>
                <Link
                  href={`/${lang}/portfolio`}
                  className="group flex items-baseline justify-between gap-6 border-b border-ink/10 py-6 transition-colors lg:py-8"
                >
                  <span className="text-4xl font-light tracking-[-0.01em] text-ink/80 uppercase transition-all duration-500 group-hover:translate-x-3 group-hover:text-ink sm:text-6xl lg:text-7xl">
                    {dict.portfolio.categories[c]}
                  </span>
                  <span className="flex items-center gap-4 text-sm text-muted">
                    {String(projects.filter((p) => p.category === c).length).padStart(2, "0")}
                    <ArrowRight className="size-5 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About */}
      <section className="bg-sand py-20 lg:py-32">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={t.aboutEyebrow} title={t.aboutTitle}>
              <p>{t.aboutText}</p>
            </SectionHeading>
            <Link href={`/${lang}/about`} className="link-underline mt-10 inline-flex items-center gap-2 text-sm">
              {dict.common.learnMore}
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="overflow-hidden lg:col-span-5 lg:col-start-8" data-reveal="image">
            <Image
              {...imageProps("/images/about.jpg")}
              alt=""
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Testimonials: shown once data/testimonials.ts holds real client quotes. */}
      {testimonials.length ? (
        <section className="py-20 lg:py-32">
          <div className="container-page">
            <SectionHeading eyebrow={t.testimonialsEyebrow} title={t.testimonialsTitle} />
            <ul className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-12">
              {testimonials.map((item, i) => (
                <li key={item.name} data-reveal style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}>
                  <figure className="flex h-full flex-col border-t border-ink/15 pt-8">
                    <blockquote className="flex-1 font-light text-2xl leading-snug italic">“{item.quote[lang]}”</blockquote>
                    <figcaption className="mt-6 text-sm">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-muted"> · {item.project[lang]}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Instagram */}
      <section className="py-20 lg:py-32">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow={t.instagramEyebrow} title={t.instagramTitle} />
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-outline" data-reveal>
              <InstagramIcon className="size-4" />@{site.instagram}
            </a>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-1 sm:grid-cols-3 lg:mt-16">
            {instagramTiles.map((src, i) => (
              <li key={src} data-reveal="image" style={{ "--reveal-delay": `${(i % 3) * 120}ms` } as React.CSSProperties}>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block overflow-hidden bg-sand"
                >
                  <Image
                    {...imageProps(src)}
                    alt=""
                    sizes="(min-width: 1440px) 450px, (min-width: 640px) 33vw, 50vw"
                    className="aspect-square w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.04]"
                  />
                  <span className="sr-only">{t.instagramCta}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contacts, large type */}
      <section className="border-t border-ink/10 py-20 lg:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="flex items-baseline gap-5 text-5xl font-light uppercase sm:text-7xl lg:text-8xl">
              {dict.manifesto.city}
              <span className="text-base tracking-[0.2em] text-muted sm:text-xl">
                <LiveClock />
              </span>
            </p>
          </div>
          <div className="space-y-3 text-sm tracking-[0.12em] uppercase lg:col-span-4 lg:col-start-9" data-reveal>
            <p>
              <span className="text-muted">{dict.manifesto.phone} </span>
              <a href={`tel:${site.phone}`} className="link-underline">
                {site.phoneDisplay}
              </a>
            </p>
            <p>
              <span className="text-muted">IG. </span>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
                @{site.instagram}
              </a>
            </p>
            <div className="flex flex-wrap gap-3 pt-5">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <WhatsAppIcon className="size-5" />
                {dict.common.whatsapp}
              </a>
              <Link href={`/${lang}/contact`} className="btn-outline">
                {dict.manifesto.write}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
