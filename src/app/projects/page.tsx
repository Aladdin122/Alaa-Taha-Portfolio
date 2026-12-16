import type { Metadata } from "next";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { EmptyState } from "@/components/ui/EmptyState";
import { getPortfolioForPage } from "@/lib/content/public-projection";

export const metadata: Metadata = {
  title: "Work & Case Studies | Alaa Eldeen Ahmed Taha",
  description:
    "Applied AI, full-stack software, and business automation case studies with documented architecture and scoped results.",
};

export default function ProjectsPage() {
  const portfolio = getPortfolioForPage();

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
      <header className="mb-10 max-w-2xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Case Studies
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">
          Selected engineering work
        </h1>
        <p className="text-base text-muted">
          Filter across Applied AI, Software Engineering, and Automation. Each
          case study separates verified implementation details from reported
          outcomes and known limitations.
        </p>
      </header>

      {portfolio.projects.length > 0 ? (
        <ProjectExplorer projects={portfolio.projects} />
      ) : (
        <EmptyState
          headingLevel="h2"
          title="No public projects available"
          description="Project entries remain in draft status until explicitly approved for publication."
        />
      )}
    </div>
  );
}
