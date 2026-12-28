import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./Icons";

export type ProjectCardData = {
  slug: string;
  href: string;
  title: string;
  titleLang?: string;
  summary: string;
  categoryLabel: string;
  /** "Location, building type" line shown above the title when known. */
  caption?: string;
  category: string;
  year?: number;
  /** CSS object-position for the cover when it is cropped. */
  imagePosition?: string;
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
  /** A single card across the whole page. */
  wide?: boolean;
};

/**
 * Gallery-style card: the picture, then one quiet line with the project name
 * on the left and its type on the right. `feature` makes a wide first card.
 */
export function ProjectTile({
  project,
  feature = false,
  priority = false,
  linkLabel,
  headingLevel: Heading = "h2",
}: {
  project: ProjectCardData;
  feature?: boolean;
  priority?: boolean;
  linkLabel: string;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article className="group relative">
      <div className="overflow-hidden bg-sand" data-reveal="image">
        <Image
          {...project.image}
          alt={project.image.alt}
          style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
          sizes={
            feature
              ? "(min-width: 1200px) 1120px, 100vw"
              : "(min-width: 1200px) 545px, (min-width: 640px) 50vw, 100vw"
          }
          preload={priority}
          className={`w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.03] ${
            feature ? "aspect-[4/3] sm:aspect-[5/2]" : "aspect-[4/3]"
          }`}
        />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <Heading
          className="min-w-0 truncate text-sm font-medium"
          lang={project.titleLang}
        >
          <Link href={project.href} className="after:absolute after:inset-0">
            {project.title}
            <span className="sr-only">, {linkLabel}</span>
          </Link>
        </Heading>
        <p className="shrink-0 text-[0.6rem] tracking-[0.16em] text-muted uppercase">
          {project.categoryLabel}
        </p>
      </div>
    </article>
  );
}

export function ProjectCard({
  project,
  sizes,
  priority = false,
  linkLabel,
  headingLevel: Heading = "h3",
  wide = false,
}: Props) {
  return (
    <article className="group relative">
      <div className="photo-dim overflow-hidden bg-sand" data-reveal="image">
        <Image
          {...project.image}
          alt={project.image.alt}
          style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
          sizes={
            sizes ??
            (wide
              ? "(min-width: 1440px) 1340px, 100vw"
              : "(min-width: 640px) 50vw, 100vw")
          }
          preload={priority}
          className={`aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.03] ${wide ? "lg:aspect-[2/1]" : ""}`}
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs tracking-[0.18em] text-muted uppercase">
            {project.categoryLabel}
            {project.year ? ` · ${project.year}` : null}
          </p>
          {project.caption ? (
            <p
              className="mt-2 truncate text-sm text-ink/80 first-letter:uppercase"
              title={project.caption}
            >
              {project.caption}
            </p>
          ) : null}
          <Heading
            className="mt-2 text-2xl sm:text-3xl"
            lang={project.titleLang}
          >
            <Link href={project.href} className="after:absolute after:inset-0">
              {project.title}
              <span className="sr-only">, {linkLabel}</span>
            </Link>
          </Heading>
          <p
            className="mt-2 truncate text-sm leading-relaxed text-muted"
            title={project.summary}
          >
            {project.summary}
          </p>
        </div>
        <ArrowRight className="mt-8 size-5 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" />
      </div>
    </article>
  );
}
