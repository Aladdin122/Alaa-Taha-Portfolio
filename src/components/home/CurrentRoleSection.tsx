import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { PublicExperienceItem } from "@/lib/content/public-projection";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";

const ROLE_PILLARS = [
  "Applied AI engineering & feasibility assessment",
  "Full-stack software development & integrations",
  "End-to-end business automation workflows",
  "Testing, release management & cloud deployment",
  "Production support & reliability monitoring",
  "Collaboration with management & international teams",
] as const;

interface CurrentRoleSectionProps {
  experience: PublicExperienceItem[];
}

export function CurrentRoleSection({ experience }: CurrentRoleSectionProps) {
  const currentRole =
    experience.find((item) => item.id === "webgen-studio") ?? experience[0];

  if (!currentRole) {
    return null;
  }

  return (
    <Section
      id="experience"
      eyebrow="Current Professional Role"
      title={`${currentRole.company} — ${currentRole.role}`}
      description={`${currentRole.location} · ${currentRole.workType} · November 2025 – Present`}
      action={
        <Link
          href="/experience"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
        >
          View Full Experience
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      }
    >
      <div className="grid gap-6 rounded-2xl border border-border bg-surface p-6 md:p-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2">
            <Tag variant="accent">Active Role</Tag>
            <Tag variant="subtle">{currentRole.workType}</Tag>
          </div>
          <p className="text-sm leading-relaxed text-muted">
            Translating management and business requirements into production AI
            applications, automation workflows, and reliable cloud deployments
            while documenting systems and training Australian sales teams.
          </p>
          {currentRole.associatedProjects.length > 0 ? (
            <p className="font-mono text-xs text-muted">
              Associated systems:{" "}
              <span className="text-text">
                {currentRole.associatedProjects.join(" · ")}
              </span>
            </p>
          ) : null}
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {ROLE_PILLARS.map((pillar) => (
            <li
              key={pillar}
              className="flex items-start gap-2.5 rounded-lg border border-border bg-bg p-3.5 text-sm text-text"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span>{pillar}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
