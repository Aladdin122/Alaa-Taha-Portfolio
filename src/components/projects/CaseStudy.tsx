import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, PlayCircle } from "lucide-react";
import type { PublicProject } from "@/lib/content/public-projection";
import { Tag } from "@/components/ui/Tag";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

interface CaseStudyProps {
  project: PublicProject;
  nextProject: PublicProject | null;
}

export function CaseStudy({ project, nextProject }: CaseStudyProps) {
  const displayTitle = project.publicTitle ?? project.title;

  return (
    <article className="mx-auto max-w-[1200px] px-6 py-12 md:px-10 md:py-16">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
          <li>
            <Link href="/" className="hover:text-text">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/projects" className="hover:text-text">
              Projects
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-accent" aria-current="page">
            {project.title}
          </li>
        </ol>
      </nav>

      <header className="border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <Tag variant="accent">{project.status}</Tag>
          <Tag variant="subtle">{project.context}</Tag>
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-text sm:text-4xl md:text-5xl">
          {displayTitle}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {project.summary}
        </p>

        <dl className="mt-6 grid gap-4 rounded-xl border border-border bg-surface p-5 sm:grid-cols-2">
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-muted">
              Role &amp; Scope
            </dt>
            <dd className="mt-1 text-sm text-text">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-muted">
              Technology Stack
            </dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Tag key={tech} variant="subtle">
                  {tech}
                </Tag>
              ))}
            </dd>
          </div>
        </dl>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav
            aria-label="Case study sections"
            className="sticky top-24 rounded-xl border border-border bg-surface p-4"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Sections
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {project.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded px-2 py-1 text-muted transition-colors hover:bg-bg hover:text-text"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
              {project.videos.length > 0 ? (
                <li>
                  <a
                    href="#walkthrough"
                    className="block rounded px-2 py-1 text-accent transition-colors hover:bg-bg"
                  >
                    Video Walkthrough
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>
        </aside>

        <div className="space-y-12 lg:col-span-9">
          {project.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`heading-${section.id}`}
              className="scroll-mt-24 space-y-4"
            >
              <h2
                id={`heading-${section.id}`}
                className="text-2xl font-semibold tracking-tight text-text"
              >
                {section.title}
              </h2>

              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="text-base leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}

              {section.id === "architecture" ? (
                <div className="pt-2">
                  <ArchitectureDiagram
                    diagramId={project.diagramId}
                    title={project.title}
                    steps={project.diagramSteps}
                  />
                </div>
              ) : null}

              {section.id === "results" && project.metrics.length > 0 ? (
                <div className="grid gap-4 pt-2 sm:grid-cols-2">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.id}
                      className="rounded-xl border border-border bg-surface p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-2xl font-semibold text-accent">
                          {metric.display}
                        </span>
                        <Tag variant="subtle">{metric.evidenceType}</Tag>
                      </div>
                      <p className="mt-2 text-sm font-medium text-text">
                        {metric.label}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        {metric.qualification}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}

              {section.id === "evidence" && project.links.length > 0 ? (
                <div className="flex flex-wrap gap-3 pt-2">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
                    >
                      {link.label}
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              ) : null}
            </section>
          ))}

          {project.videos.length > 0 ? (
            <section
              id="walkthrough"
              aria-labelledby="heading-walkthrough"
              className="scroll-mt-24 space-y-4 border-t border-border pt-10"
            >
              <h2
                id="heading-walkthrough"
                className="text-2xl font-semibold tracking-tight text-text"
              >
                Video Walkthrough
              </h2>
              <div className="grid gap-4">
                {project.videos.map((video) => (
                  <div
                    key={video.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1.5">
                      <p className="font-mono text-xs uppercase tracking-wider text-accent">
                        Loom Walkthrough · On-Demand Link
                      </p>
                      <h3 className="text-lg font-semibold text-text">
                        {video.title}
                      </h3>
                      {video.note ? (
                        <p className="text-xs leading-relaxed text-muted">
                          {video.note}
                        </p>
                      ) : null}
                    </div>

                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
                    >
                      <PlayCircle className="h-4 w-4" aria-hidden="true" />
                      Watch Demo
                    </a>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>

      <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All projects
        </Link>

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
          >
            Next: {nextProject.title}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : null}
      </footer>
    </article>
  );
}
