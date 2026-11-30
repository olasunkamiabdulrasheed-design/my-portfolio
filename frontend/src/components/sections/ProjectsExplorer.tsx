"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(projects.map((project) => project.category.split(" / ")[0])),
      ),
    ],
    [projects],
  );

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category.startsWith(filter)),
    [filter, projects],
  );

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        {categories.map((category) => {
          const count =
            category === "All"
              ? projects.length
              : projects.filter((project) => project.category.startsWith(category)).length;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[0.6rem] uppercase tracking-[0.13em] transition",
                filter === category
                  ? "border-accent/45 bg-accent/15 text-accent-soft"
                  : "border-line text-muted hover:border-white/20 hover:text-white",
              )}
            >
              {category}
              <span className="text-[0.55rem] text-muted/60">{count}</span>
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} className="h-full" />
          ))}
        </div>
      ) : (
        <EmptyState
          className="mt-8"
          title="No projects in this category"
          description="The source portfolio does not contain a project for this filter yet."
          action={<Button onClick={() => setFilter("All")}>Show all projects</Button>}
        />
      )}
    </div>
  );
}
