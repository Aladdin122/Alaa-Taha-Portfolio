import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PublicProject } from "@/lib/content/public-projection";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section } from "@/components/ui/Section";

interface FeaturedProjectsProps {
  projects: PublicProject[];
  totalCount: number;
}

export function FeaturedProjects({
  projects,
  totalCount,
}: FeaturedProjectsProps) {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title="Applied AI and production engineering systems"
      description="Selected flagship engagements. Each case study separates engineering contribution from reported business outcomes and scope limits."
      action={
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
        >
          View All Projects ({totalCount})
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      }
    >
      {featured.length > 0 ? (
        <div className="grid gap-5 lg:grid-cols-12">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featuredLayout={index === 0}
              className={
                index === 0 ? "lg:col-span-12" : "lg:col-span-6"
              }
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No featured projects published yet"
          description="Project entries remain in draft status until approved for public release."
        />
      )}
    </Section>
  );
}
