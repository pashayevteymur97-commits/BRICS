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
import { site, instagramUrl } from "@/data/site";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { ArrowRight, InstagramIcon } from "@/components/Icons";
import { ContactCta } from "@/components/ContactCta";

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
              <Link href={`/${lang}/contact`} className="btn bg-white text-black hover:bg-white/85">
                {dict.common.bookConsultation}
              </Link>
              <Link href={`/${lang}/portfolio`} className="btn border border-white/50 text-white hover:border-white hover:bg-white hover:text-black">
                {dict.common.viewProjects}
              </Link>
            </div>
          </div>
        </div>
        <span className="absolute bottom-0 left-1/2 hidden h-14 w-px -translate-x-1/2 bg-white/25 lg:block" aria-hidden>
          <span className="scroll-cue absolute inset-0 bg-white" />
        </span>
      </section>

      {/* About */}
      <section className="bg-sand py-20 lg:py-32">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={t.aboutEyebrow} title={t.aboutTitle}>
              <p>{t.aboutText}</p>
            </SectionHeading>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-ink/15 pt-8" data-reveal>
              {t.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-serif text-4xl sm:text-5xl">{s.value}</span>
                    <span className="mt-2 block text-xs leading-snug text-muted sm:text-sm" aria-hidden>
                      {s.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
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

      {/* Services */}
      <section className="py-20 lg:py-32">
        <div className="container-page">
          <SectionHeading eyebrow={t.servicesEyebrow} title={t.servicesTitle} />
          <ul className="mt-12 grid border-t border-ink/15 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
            {services.map((s, i) => (
              <li
                key={s.id}
                className="border-b border-ink/15 py-8 sm:px-6 sm:odd:pl-0 lg:border-r lg:border-b-0 lg:px-6 lg:first:pl-0 lg:last:border-r-0"
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              >
                <span className="font-serif text-lg text-sage-dark">0{i + 1}</span>
                <h3 className="mt-4 text-2xl">{s.title[lang]}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.short[lang]}</p>
              </li>
            ))}
          </ul>
          <Link href={`/${lang}/services`} className="link-underline mt-10 inline-flex items-center gap-2 text-sm">
            {dict.common.learnMore}
            <ArrowRight className="size-4" />
          </Link>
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
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-16">
            {featuredProjects.slice(0, 4).map((p, i) => (
              <li key={p.slug} data-reveal style={{ "--reveal-delay": `${(i % 2) * 150}ms` } as React.CSSProperties}>
                <ProjectCard
                  project={toCard(p, lang, dict)}
                  sizes="(min-width: 1440px) 680px, (min-width: 640px) 50vw, 100vw"
                  linkLabel={dict.common.viewProject}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-ink/10 bg-sand py-20 lg:py-32">
        <div className="container-page">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-medium tracking-[0.2em] text-stone uppercase">{t.processEyebrow}</p>
            <h2 className="mt-4 text-4xl leading-[1.12] sm:text-5xl">{t.processTitle}</h2>
          </div>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {t.process.map((step, i) => (
              <li
                key={step.title}
                className="border-t border-ink/20 pt-6"
                data-reveal
                style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
              >
                <span className="font-serif text-5xl text-stone" aria-hidden>
                  {i + 1}
                </span>
                <h3 className="mt-4 text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-32">
        <div className="container-page">
          <SectionHeading eyebrow={t.testimonialsEyebrow} title={t.testimonialsTitle} />
          <ul className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-12">
            {testimonials.map((item, i) => (
              <li key={item.name} data-reveal style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}>
                <figure className="flex h-full flex-col border-t border-ink/15 pt-8">
                  <blockquote className="flex-1 font-serif text-2xl leading-snug italic">“{item.quote[lang]}”</blockquote>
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

      {/* Instagram */}
      <section className="pb-20 lg:pb-32">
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

      <ContactCta locale={lang} dict={dict} />
    </>
  );
}
