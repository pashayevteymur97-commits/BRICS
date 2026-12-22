import Image from "next/image";
import Link from "next/link";

export type ProjectCardData = {
  slug: string;
  href: string;
  title: string;
  titleLang?: string;
  summary: string;
  categoryLabel: string;
  /** "Location, building type" line shown under the title when known. */
  caption?: string;
  category: string;
  year?: number;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    placeholder: "blur";
    blurDataURL: string;
  };
};

type Props = {
  project: ProjectCardData;
  sizes?: string;
  priority?: boolean;
  /** Visually hidden suffix, e.g. "View project", for screen-reader context. */
  linkLabel: string;
  headingLevel?: "h2" | "h3";
};

/** Picture first, then just the name and one short line: nothing else. */
export function ProjectCard({
  project,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  linkLabel,
  headingLevel: Heading = "h3",
}: Props) {
  return (
    <article className="group relative">
      <div className="overflow-hidden bg-sand" data-reveal="image">
        <Image
          {...project.image}
          alt={project.image.alt}
          sizes={sizes}
          preload={priority}
          className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <Heading className="text-lg sm:text-xl" lang={project.titleLang}>
          <Link href={project.href} className="after:absolute after:inset-0">
            {project.title}
            <span className="sr-only">, {linkLabel}</span>
          </Link>
        </Heading>
        <p className="text-xs tracking-[0.16em] text-muted uppercase">
          {project.caption ?? project.categoryLabel}
          {project.year ? ` · ${project.year}` : null}
        </p>
      </div>
    </article>
  );
}
