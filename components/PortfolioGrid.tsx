"use client";

import { useEffect, useState } from "react";
import { ProjectTile, type ProjectCardData } from "./ProjectCard";

type Props = {
  projects: ProjectCardData[];
  categories: { id: string; label: string }[];
  labels: { all: string; filter: string; empty: string; viewProject: string };
};

export function PortfolioGrid({ projects, categories, labels }: Props) {
  const [active, setActive] = useState<string>("all");

  // Open on the category named in the link (?category=residential), and keep
  // the address in step with the chosen filter so it can be shared or reloaded.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("category");
    // Reading the address must wait until after hydration (the page is static).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (wanted && categories.some((c) => c.id === wanted)) setActive(wanted);
  }, [categories]);

  function choose(id: string) {
    setActive(id);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", id);
    window.history.replaceState(null, "", url);
  }
  const visible =
    active === "all" ? projects : projects.filter((p) => p.category === active);
  const filters = [{ id: "all", label: labels.all }, ...categories];

  return (
    <div>
      {/* Filters only make sense with more than one category. */}
      {categories.length > 1 ? (
        <div
          role="group"
          aria-label={labels.filter}
          className="flex flex-wrap gap-2 pb-2"
        >
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => choose(f.id)}
              className={`min-h-11 shrink-0 border px-5 text-sm transition-colors ${
                active === f.id
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/20 text-muted hover:border-ink hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {visible.length}
      </p>

      {visible.length === 0 ? (
        <p className="mt-12 text-muted">{labels.empty}</p>
      ) : (
        <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-14">
          {visible.map((project, i) => (
            <li
              key={project.slug}
              className={i === 0 ? "sm:col-span-2" : undefined}
            >
              <ProjectTile
                project={project}
                feature={i === 0}
                priority={i < 3}
                linkLabel={labels.viewProject}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
