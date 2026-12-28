import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { localeUrl, pageMetadata } from "@/lib/seo";
import { localizedImage } from "@/lib/project-cards";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { Gallery } from "@/components/Gallery";
import { BeforeAfter } from "@/components/BeforeAfter";
import { PlanDrawing } from "@/components/PlanDrawing";
import { ContactCta } from "@/components/ContactCta";
import { JsonLd } from "@/components/JsonLd";
import { ArrowLeft, ArrowRight } from "@/components/Icons";

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[lang]/portfolio/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) return {};
  return pageMetadata({
    locale: lang,
    path: `/portfolio/${slug}`,
    title: project.title[lang],
    description: project.summary[lang],
    image: { url: project.cover.src, alt: project.cover.alt[lang] },
  });
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/portfolio/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) notFound();
  const dict = await getDictionary(lang);
  const t = dict.project;

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  const facts: { label: string; value: string }[] = [
    ...(project.location ? [{ label: t.location, value: project.location[lang] }] : []),
    ...(project.kind ? [{ label: t.type, value: project.kind[lang] }] : []),
    ...(project.areaM2 ? [{ label: t.area, value: `${project.areaM2} m²` }] : []),
    ...(project.year ? [{ label: t.year, value: String(project.year) }] : []),
    { label: t.category, value: dict.portfolio.categories[project.category] },
    { label: t.services, value: project.scope[lang] },
  ];

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: localeUrl(lang) },
      { "@type": "ListItem", position: 2, name: dict.nav.portfolio, item: localeUrl(lang, "/portfolio") },
      { "@type": "ListItem", position: 3, name: project.title[lang], item: localeUrl(lang, `/portfolio/${slug}`) },
    ],
  };

  return (
    <>
      <article>
        {/* Full-screen cover with the title over it */}
        <header className="relative -mt-16 flex min-h-[88svh] items-end overflow-hidden lg:-mt-20">
          <Image
            {...localizedImage(project.cover, lang)}
            alt={project.cover.alt[lang]}
            preload
            fetchPriority="high"
            sizes="100vw"
            className="hero-zoom absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/50" aria-hidden />
          <div className="container-page relative pt-36 pb-12 text-white lg:pb-16">
            <Link
              href={`/${lang}/portfolio`}
              className="rise inline-flex min-h-11 items-center gap-2 text-xs tracking-[0.16em] text-white/75 uppercase hover:text-white"
            >
              <ArrowLeft className="size-4" />
              {t.back}
            </Link>
            <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="rise text-xs font-medium tracking-[0.3em] text-white/75 uppercase" style={{ "--d": "150ms" } as React.CSSProperties}>
                  {dict.portfolio.categories[project.category]}
                  {project.kind ? ` · ${project.kind[lang]}` : ""}
                </p>
                <h1
                  className="rise mt-4 text-5xl leading-[1.1] sm:text-6xl lg:text-8xl"
                  style={{ "--d": "300ms" } as React.CSSProperties}
                  lang={project.title.az === project.title.en ? "en" : undefined}
                >
                  {project.title[lang]}
                </h1>
              </div>
              <p
                className="rise text-base leading-relaxed text-white/80 sm:text-lg lg:col-span-4"
                style={{ "--d": "500ms" } as React.CSSProperties}
              >
                {project.summary[lang]}
              </p>
            </div>
          </div>
        </header>

        <section className="container-page mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12">
          <dl className="grid grid-cols-2 gap-6 self-start border-t border-ink/15 pt-6 lg:col-span-4 lg:grid-cols-1">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs tracking-[0.18em] text-muted uppercase">{f.label}</dt>
                <dd className="mt-1">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="font-light text-2xl leading-snug sm:text-3xl">{project.description[lang]}</p>
          </div>
        </section>

        {project.beforeAfter ? (
          <section className="container-page mt-20 lg:mt-28" aria-labelledby="before-after">
            <h2 id="before-after" className="text-4xl">
              {t.beforeAfter}
            </h2>
            <div className="mt-8">
              <BeforeAfter
                before={localizedImage(project.beforeAfter.before, lang)}
                after={localizedImage(project.beforeAfter.after, lang)}
                labels={{ before: t.before, after: t.after, slider: t.sliderLabel }}
              />
            </div>
          </section>
        ) : null}

        {project.sketch ? (
          <section className="container-page mt-20 lg:mt-28" aria-labelledby="sketch">
            <h2 id="sketch" className="text-4xl">
              {t.sketchTitle}
            </h2>
            <div className="mt-8">
              <BeforeAfter
                before={localizedImage(project.sketch.drawing, lang)}
                after={localizedImage(project.sketch.render, lang)}
                labels={{ before: t.sketch, after: "3D", slider: t.sketchSlider }}
              />
            </div>
          </section>
        ) : null}

        {project.plan ? (
          <section className="container-page mt-20 lg:mt-28" aria-labelledby="plan">
            <h2 id="plan" className="text-4xl">
              {t.plan}
            </h2>
            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <PlanDrawing
                  src={project.plan.src}
                  alt={project.plan.alt[lang]}
                  width={project.plan.width}
                  height={project.plan.height}
                />
              </div>
              <ol className="text-sm lg:col-span-4">
                {project.plan.rooms.map((room, i) => (
                  <li key={room.name.en} className="flex items-baseline gap-4 border-t border-ink/15 py-3">
                    <span className="w-4 shrink-0 text-bronze">{i + 1}</span>
                    <span className="grow">{room.name[lang]}</span>
                    <span className="shrink-0 text-muted">{room.areaM2.toLocaleString(lang)} m²</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        <section className="container-page mt-20 lg:mt-28" aria-labelledby="gallery">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 id="gallery" className="text-4xl">
              {t.gallery}
            </h2>
            {project.renders ? <p className="text-xs tracking-[0.18em] text-muted uppercase">{t.visualisation}</p> : null}
          </div>
          <div className="mt-8">
            <Gallery
              images={project.images.map((img) => localizedImage(img, lang))}
              labels={{
                open: t.openImage,
                close: t.close,
                previous: t.previous,
                next: t.next,
                counter: t.imageCounter,
              }}
            />
          </div>
        </section>

        {next && next.slug !== slug ? (
          <nav className="container-page mt-20 border-t border-ink/15 pt-10 lg:mt-28" aria-label={t.nextProject}>
            <Link href={`/${lang}/portfolio/${next.slug}`} className="group flex items-center justify-between gap-6">
              <span>
                <span className="eyebrow block">{t.nextProject}</span>
                <span className="mt-3 block font-light text-4xl sm:text-5xl">{next.title[lang]}</span>
              </span>
              <ArrowRight className="size-8 shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
          </nav>
        ) : null}
      </article>

      <div className="mt-20 lg:mt-28">
        <ContactCta locale={lang} dict={dict} title={t.ctaTitle} />
      </div>
      <JsonLd data={breadcrumbs} />
    </>
  );
}
