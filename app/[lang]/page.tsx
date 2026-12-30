import { HeroSlideshow, type HeroSlide } from "@/components/HeroSlideshow";
import { ScrollWords } from "@/components/ScrollWords";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { toCard } from "@/lib/project-cards";
import { categories, getProject, projects } from "@/data/projects";
import { site, instagramUrl } from "@/data/site";
import { ProjectRows } from "@/components/ProjectRows";
import { Wordmark } from "@/components/Logo";
import { ArrowRight, InstagramIcon } from "@/components/Icons";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    ...pageMetadata({ locale: lang, path: "", title: dict.meta.homeTitle, description: dict.meta.homeDescription }),
    title: { absolute: `${dict.meta.homeTitle} | ${site.shortName}` },
  };
}

const HERO_SLIDES = [
  { slug: "qraf-116", src: "/images/projects/qraf-116/02.jpg", position: "center 62%" },
  { slug: "zirve-171", src: "/images/projects/zirve-171/07.jpg" },
  { slug: "mirvari-151", src: "/images/projects/mirvari-151/29.jpg" },
  { slug: "qraf-116", src: "/images/projects/qraf-116/10.jpg", position: "center 55%" },
  { slug: "zirve-171", src: "/images/projects/zirve-171/12.jpg" },
  { slug: "mirvari-151", src: "/images/projects/mirvari-151/11.jpg" },
];

function heroSlides(lang: Locale): HeroSlide[] {
  return HERO_SLIDES.flatMap(({ slug, src, position }) => {
    const project = getProject(slug);
    return project ? [{ src, position, title: project.title[lang], href: `/${lang}/portfolio/${slug}` }] : [];
  });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.home;

  return (
    <>
      {/* Hero: centred wordmark over a slideshow of project renders */}
      <section className="relative -mt-16 flex min-h-[100svh] items-center justify-center overflow-hidden lg:-mt-20">
        <HeroSlideshow slides={heroSlides(lang)} />
        <div className="container-page relative flex flex-col items-center pt-24 pb-28 text-center text-white">
          <p className="rise text-[0.7rem] font-medium tracking-[0.35em] text-bronze uppercase" style={{ "--d": "300ms" } as React.CSSProperties}>
            {t.heroEyebrow}
          </p>
          <h1 className="rise mt-8 w-[78vw] max-w-[620px]" style={{ "--d": "450ms" } as React.CSSProperties}>
            <span className="sr-only">
              {site.name}. {t.heroTitle}
            </span>
            <Wordmark className="h-auto w-full text-white" />
          </h1>
          <p className="rise mt-8 max-w-xl text-base leading-relaxed text-white/75 normal-case sm:text-lg" style={{ "--d": "650ms" } as React.CSSProperties}>
            {t.heroText}
          </p>
          <div className="rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ "--d": "800ms" } as React.CSSProperties}>
            <Link href={`/${lang}/portfolio`} className="btn bg-bronze text-black hover:bg-white">
              {dict.common.viewProjects}
            </Link>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 text-white hover:border-white hover:bg-white hover:text-black">
              <InstagramIcon className="size-4" />
              Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Manifesto: the words light up one by one as you scroll */}
      <section className="py-24 lg:py-40">
        <div className="container-page">
          <ScrollWords
            text={dict.manifesto.text}
            className="max-w-6xl text-[1.7rem] leading-[1.2] font-light uppercase sm:text-4xl lg:text-[3.4rem]"
          />
        </div>
      </section>

      {/* Directions: large type list, one line per project category */}
      <section>
        <div className="container-page">
          <p className="eyebrow" data-reveal>
            {t.directionsEyebrow}
          </p>
          <ul className="mt-8 border-t border-ink/10">
            {categories.map((c, i) => (
              <li key={c} data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}>
                {/* A category with no projects yet is shown, but leads nowhere. */}
                {projects.some((p) => p.category === c) ? (
                  <Link
                    href={`/${lang}/portfolio?category=${c}`}
                    className="group flex items-baseline justify-between gap-6 border-b border-ink/10 py-6 transition-colors lg:py-8"
                  >
                    <span className="min-w-0 text-[1.7rem] font-light tracking-[-0.01em] break-words text-ink/80 uppercase transition-all duration-500 group-hover:translate-x-3 group-hover:text-ink sm:text-5xl lg:text-7xl">
                      {dict.portfolio.categories[c]}
                    </span>
                    <ArrowRight className="size-5 shrink-0 -translate-x-2 text-muted opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                ) : (
                  <span className="block border-b border-ink/10 py-6 text-[1.7rem] font-light tracking-[-0.01em] break-words text-ink/80 uppercase sm:text-5xl lg:py-8 lg:text-7xl">
                    {dict.portfolio.categories[c]}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* All projects: full-width bands */}
      {/* Same space above and below as between the manifesto and the directions (the footer adds its own top margin). */}
      <section className="pt-24 pb-8 lg:pt-40 lg:pb-20">
        <h2 className="sr-only">{dict.nav.portfolio}</h2>
        <ProjectRows projects={projects.map((p) => toCard(p, lang, dict))} />
      </section>

    </>
  );
}
