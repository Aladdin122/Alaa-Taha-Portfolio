"use client";

import { useState } from "react";
import type { PublicProject } from "@/lib/content/public-projection";
import type { Category } from "@/lib/content/schemas";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProjectCard } from "./ProjectCard";

type FilterValue = "all" | Category;

const FILTERS: ReadonlyArray<{ value: FilterValue; label: string }> = [
  { value: "all", label: "All" },
  { value: "ai", label: "Applied AI" },
  { value: "software", label: "Software" },
  { value: "automation", label: "Automation" },
];

// Asymmetric editorial bento rhythm on desktop when viewing all 6 projects
const ASYMMETRIC_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
] as const;

interface ProjectExplorerProps {
  projects: PublicProject[];
}

export function ProjectExplorer({ projects }: ProjectExplorerProps) {
  const [selected, setSelected] = useState<FilterValue>("all");

  const filtered =
    selected === "all"
      ? projects
      : projects.filter((p) => p.categories.includes(selected));

  const useAsymmetric = selected === "all" && filtered.length >= 4;

  return (
    <div className="space-y-8">
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {FILTERS.map((filter) => {
          const isPressed = selected === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              aria-pressed={isPressed}
              onClick={() => setSelected(filter.value)}
              className={`min-h-10 rounded-lg border px-4 py-2 font-mono text-xs font-medium transition-colors ${
                isPressed
                  ? "border-accent bg-accent text-on-accent"
                  : "border-border bg-surface text-text hover:border-accent hover:text-accent"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {filtered.map((project, index) => {
            const spanClass = useAsymmetric
              ? ASYMMETRIC_SPANS[index] ?? "lg:col-span-6"
              : "lg:col-span-6";

            return (
              <ProjectCard
                key={project.slug}
                project={project}
                featuredLayout={useAsymmetric && (index === 0 || index === 3)}
                className={spanClass}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No projects match this category"
          description="Select another discipline filter or reset to view all available case studies."
          action={
            <button
              type="button"
              onClick={() => setSelected("all")}
              className="min-h-10 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-on-accent"
            >
              Show all projects
            </button>
          }
        />
      )}
    </div>
  );
}
