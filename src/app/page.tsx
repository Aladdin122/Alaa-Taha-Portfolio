import Link from "next/link";
import { ContactSection } from "@/components/home/ContactSection";
import { CurrentRoleSection } from "@/components/home/CurrentRoleSection";
import { EducationSection } from "@/components/home/EducationSection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { MetricStrip } from "@/components/home/MetricStrip";
import { TechStackSection } from "@/components/home/TechStackSection";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { getPortfolioForPage } from "@/lib/content/public-projection";

export default function HomePage() {
  const portfolio = getPortfolioForPage();

  if (!portfolio.profile) {
    return (
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:px-10">
        <h1 className="sr-only">
          Alaa Eldeen Ahmed Taha — AI Automation Engineer
        </h1>
        <EmptyState
          headingLevel="h2"
          title="Portfolio content pending publication approval"
          description="Canonical profile and case-study records are currently marked as draft. Public pages remain hidden until reviewed and approved by the owner."
          action={
            <Link
              href="/privacy"
              className="inline-flex min-h-10 items-center rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text hover:border-accent hover:text-accent"
            >
              Read privacy &amp; governance notes
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <>
      <Hero profile={portfolio.profile} />

      <MetricStrip metrics={portfolio.profile.evidenceStrip} />

      <Reveal>
        <FeaturedProjects
          projects={portfolio.projects}
          totalCount={portfolio.projects.length}
        />
      </Reveal>

      <Reveal>
        <CurrentRoleSection experience={portfolio.experience} />
      </Reveal>

      <Reveal>
        <IndustriesSection industries={portfolio.profile.industries} />
      </Reveal>

      <Reveal>
        <TechStackSection skills={portfolio.skills} />
      </Reveal>

      <Reveal>
        <EducationSection education={portfolio.education} />
      </Reveal>

      <Reveal>
        <ContactSection profile={portfolio.profile} />
      </Reveal>
    </>
  );
}
