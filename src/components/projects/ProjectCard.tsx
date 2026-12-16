import Link from "next/link";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import type { PublicProject } from "@/lib/content/public-projection";
import type { Category } from "@/lib/content/schemas";
import { Tag } from "@/components/ui/Tag";
import { ProjectArtwork } from "./ProjectArtwork";

const CATEGORY_LABELS: Record<Category, string> = {
  ai: "Applied AI",
  software: "Software",
  automation: "Automation",
};

interface ProjectCardProps {
  project: PublicProject;
  featuredLayout?: boolean;
  className?: string;
}

export function ProjectCard({
  project,
  featuredLayout = false,
  className = "",
}: ProjectCardProps) {
  const leadMetric = project.metrics[0];
  const repoLink = project.links.find((l) => l.type === "repository");
  const hasVideo = project.videos.length > 0;

  const visual = project.screenshotPath ? (
    <div className="overflow-hidden rounded-lg border border-border bg-bg">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.screenshotPath}
        alt={`${project.title} preview`}
        className="h-auto w-full object-cover"
      />
    </div>
  ) : (
    <ProjectArtwork diagramId={project.diagramId} />
  );

  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent/70 ${className}`}
    >
      <div
        className={
          featuredLayout
            ? "grid gap-6 lg:grid-cols-12 lg:items-center"
            : "space-y-4"
        }
      >
        <div className={featuredLayout ? "lg:col-span-5" : undefined}>
          {visual}
        </div>

        <div className={`space-y-3 ${featuredLayout ? "lg:col-span-7" : ""}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-accent">
              {project.categories
                .map((cat) => CATEGORY_LABELS[cat])
                .join(" · ")}
            </span>
            <span className="font-mono text-xs text-muted">
              {project.status}
            </span>
          </div>

          <h3 className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-baseline gap-1.5 transition-colors group-hover:text-accent"
            >
              <span>{project.title}</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 translate-y-0.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </Link>
          </h3>

          <p className="text-sm leading-relaxed text-muted">
            <strong className="font-medium text-text">Problem:</strong>{" "}
            {project.problemHighlight}
          </p>
          <p className="text-sm leading-relaxed text-muted">
            <strong className="font-medium text-text">Contribution:</strong>{" "}
            {project.contributionSummary}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <ul className="flex flex-wrap gap-1.5" aria-label="Core stack">
            {project.stack.slice(0, 4).map((tech) => (
              <li key={tech}>
                <Tag variant="subtle">{tech}</Tag>
              </li>
            ))}
          </ul>
          {repoLink ? (
            <a
              href={repoLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-muted underline underline-offset-4 hover:text-accent"
            >
              GitHub
            </a>
          ) : null}
          {hasVideo ? (
            <Link
              href={`/projects/${project.slug}#walkthrough`}
              className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
            >
              <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Video
            </Link>
          ) : null}
        </div>

        <div className="flex items-center gap-4">
          {leadMetric ? (
            <p className="font-mono text-xs text-text">
              <span className="font-semibold text-accent">
                {leadMetric.display}
              </span>{" "}
              <span className="text-muted">{leadMetric.label}</span>
            </p>
          ) : null}
          <Link
            href={`/projects/${project.slug}`}
            className="font-mono text-xs font-medium text-accent hover:underline"
          >
            Case study →
          </Link>
        </div>
      </div>
    </article>
  );
}
