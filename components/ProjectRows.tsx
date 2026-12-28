import Image from "next/image";
import Link from "next/link";
import type { ProjectCardData } from "./ProjectCard";

/**
 * Projects as full-width bands stacked one under another: number and name on
 * the left, "category — year" on the right. The image brightens and slowly
 * zooms on hover.
 */
export function ProjectRows({ projects }: { projects: ProjectCardData[] }) {
  return (
    <ul>
      {projects.map((p, i) => (
        <li key={p.slug} className="border-t border-black" data-reveal>
          <Link href={p.href} className="group relative block h-[62svh] min-h-[380px] overflow-hidden bg-sand lg:h-[78svh]">
            <Image
              {...p.image}
              alt={p.image.alt}
              style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
              sizes="100vw"
              className="absolute inset-0 h-full w-full object-cover opacity-80 transition-[opacity,scale] duration-[1.4s] ease-[var(--ease-soft)] group-hover:scale-[1.04] group-hover:opacity-100"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />
            <div className="absolute inset-x-0 bottom-0 flex px-5 sm:px-8 lg:px-10 flex-col gap-3 pb-8 text-white sm:flex-row sm:items-end sm:justify-between lg:pb-12">
              <div>
                <p className="text-xs tracking-[0.25em] text-white/55">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-3xl sm:text-5xl" lang={p.titleLang}>
                  {p.title}
                </h3>
              </div>
              <p className="text-xs tracking-[0.25em] text-white/60 uppercase sm:text-right">
                {p.caption ?? p.categoryLabel}
                {p.year ? ` — ${p.year}` : ""}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
