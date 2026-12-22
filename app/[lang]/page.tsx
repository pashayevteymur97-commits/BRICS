import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { toCard } from "@/lib/project-cards";
import { categories, featuredProjects, projects } from "@/data/projects";
import { site } from "@/data/site";
import { ProjectCard } from "@/components/ProjectCard";
import { HeroSlider } from "@/components/HeroSlider";
import { ContactBlock } from "@/components/ContactBlock";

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

  const slides = (featuredProjects.length ? featuredProjects : projects).slice(0, 5).map((p) => {
    const card = toCard(p, lang, dict);
    return { href: card.href, title: card.title, titleLang: card.titleLang, caption: card.caption, image: card.image };
  });
  const used = categories.filter((c) => projects.some((p) => p.category === c));

  return (
    <>
      <h1 className="sr-only">
        {site.name}: {dict.meta.homeTitle}
      </h1>

      <HeroSlider slides={slides} viewLabel={dict.common.viewProject} slideLabel={dict.portfolio.eyebrow} />

      {/* One big statement, as on a business card. */}
      <section className="container-page py-28 text-center lg:py-44">
        <p className="display mx-auto max-w-6xl text-[2.1rem] sm:text-5xl lg:text-7xl" data-reveal>
          {t.statement}
        </p>
      </section>

      {/* The whole portfolio right on the home page. */}
      <section className="container-page" aria-labelledby="work">
        <div className="flex items-baseline justify-between gap-6 border-b border-ink/15 pb-5">
          <h2 id="work" className="text-sm tracking-[0.16em]">
            {dict.portfolio.title}
          </h2>
          <span className="text-sm text-muted">{String(projects.length).padStart(2, "0")}</span>
        </div>
        <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-14 lg:gap-y-20">
          {projects.map((p, i) => (
            <li key={p.slug} data-reveal style={{ "--reveal-delay": `${(i % 2) * 120}ms` } as React.CSSProperties}>
              <ProjectCard
                project={toCard(p, lang, dict)}
                sizes="(min-width: 1440px) 680px, (min-width: 640px) 50vw, 100vw"
                linkLabel={dict.common.viewProject}
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Two lines about the studio and what it designs. */}
      <section className="container-page mt-28 grid gap-10 border-t border-ink/15 pt-12 lg:mt-40 lg:grid-cols-12">
        <p className="text-lg leading-relaxed lg:col-span-6 lg:text-xl">{t.intro}</p>
        <ul className="flex flex-col gap-3 lg:col-span-4 lg:col-start-9">
          {used.map((c) => (
            <li key={c}>
              <Link href={`/${lang}/portfolio`} className="text-sm font-medium tracking-[0.16em] uppercase transition-colors hover:text-muted">
                {dict.portfolio.categories[c]}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ContactBlock locale={lang} dict={dict} />
    </>
  );
}
