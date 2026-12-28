"use client";

import { useState } from "react";
import { ProjectCard, type ProjectCardData } from "./ProjectCard";

type Props = {
  projects: ProjectCardData[];
  categories: { id: string; label: string }[];
  labels: { all: string; filter: string; empty: string; viewProject: string };
};

export function PortfolioGrid({ projects, categories, labels }: Props) {
  const [active, setActive] = useState<string>("all");
  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);
  // One project fills the row, two share it, more go three in a row.
  const columns = projects.length === 1 ? "" : projects.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  const filters = [{ id: "all", label: labels.all }, ...categories];

  return (
    <div>
      {/* Filters only make sense with more than one category. */}
      {categories.length > 1 ? (
        <div role="group" aria-label={labels.filter} className="flex flex-wrap gap-2 pb-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => setActive(f.id)}
              className={`min-h-11 shrink-0 border px-5 text-sm transition-colors ${
                active === f.id ? "border-ink bg-ink text-paper" : "border-ink/20 text-muted hover:border-ink hover:text-ink"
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
        <ul className={`mt-10 grid gap-x-8 gap-y-14 lg:mt-14 ${columns}`}>
          {visible.map((project, i) => (
            <li key={project.slug}>
              <ProjectCard
                project={project}
                wide={projects.length === 1}
                priority={i < 2}
                linkLabel={labels.viewProject}
                headingLevel="h2"
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
