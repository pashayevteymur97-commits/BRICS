import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { toCard } from "@/lib/project-cards";
import { categories, projects } from "@/data/projects";
import { SectionHeading } from "@/components/SectionHeading";
import { PortfolioGrid } from "@/components/PortfolioGrid";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/portfolio">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/portfolio",
    title: dict.meta.portfolioTitle,
    description: dict.meta.portfolioDescription,
  });
}

export default async function PortfolioPage({
  params,
}: PageProps<"/[lang]/portfolio">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  // Only show filters for categories that have at least one project.
  const used = categories.filter((c) => projects.some((p) => p.category === c));

  return (
    <>
      <section className="container-page pt-12 pb-20 lg:pt-20">
        <div className="mx-auto max-w-[1120px]">
          <SectionHeading as="h1" title={dict.portfolio.title}>
            {used.length > 1 ? <p>{dict.portfolio.intro}</p> : null}
          </SectionHeading>
          <div className="mt-12 lg:mt-16">
            <PortfolioGrid
              projects={projects.map((p) => toCard(p, lang, dict))}
              categories={used.map((id) => ({
                id,
                label: dict.portfolio.categories[id],
              }))}
              labels={{
                all: dict.portfolio.all,
                filter: dict.portfolio.filterLabel,
                empty: dict.portfolio.empty,
                viewProject: dict.common.viewProject,
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
