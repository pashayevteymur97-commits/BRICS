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
  const filters = [{ id: "all", label: labels.all }, ...categories];

  return (
    <div>
      <div role="group" aria-label={labels.filter} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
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

      <p className="sr-only" aria-live="polite">
        {visible.length}
      </p>

      {visible.length === 0 ? (
        <p className="mt-12 text-muted">{labels.empty}</p>
      ) : (
        <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {visible.map((project, i) => (
            <li key={project.slug}>
              <ProjectCard project={project} priority={i < 2} linkLabel={labels.viewProject} headingLevel="h2" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
