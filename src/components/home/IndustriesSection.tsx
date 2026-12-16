import {
  Building2,
  Car,
  HeartPulse,
  Home,
  Stethoscope,
  Zap,
} from "lucide-react";
import type { PublicIndustry } from "@/lib/content/public-projection";
import type { IndustryIcon } from "@/lib/content/schemas";
import { Section } from "@/components/ui/Section";

function IndustryBadgeIcon({ icon }: { icon: IndustryIcon }) {
  switch (icon) {
    case "nutrition":
      return <HeartPulse className="h-5 w-5 text-accent" aria-hidden="true" />;
    case "utilities":
      return <Zap className="h-5 w-5 text-accent" aria-hidden="true" />;
    case "automotive":
      return <Car className="h-5 w-5 text-accent" aria-hidden="true" />;
    case "insulation":
      return <Home className="h-5 w-5 text-accent" aria-hidden="true" />;
    case "real-estate":
      return <Building2 className="h-5 w-5 text-accent" aria-hidden="true" />;
    case "healthcare":
      return <Stethoscope className="h-5 w-5 text-accent" aria-hidden="true" />;
  }
}

interface IndustriesSectionProps {
  industries: PublicIndustry[];
}

export function IndustriesSection({ industries }: IndustriesSectionProps) {
  if (industries.length === 0) {
    return null;
  }

  return (
    <Section
      id="industries"
      eyebrow="Domain Breadth"
      title="Industries Served"
      description="Engineering AI and automation solutions across diverse business domains."
    >
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry) => (
          <li
            key={industry.id}
            className="flex items-center gap-3.5 rounded-xl border border-border bg-surface px-4 py-3.5 transition-colors hover:border-accent/60"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg">
              <IndustryBadgeIcon icon={industry.icon} />
            </span>
            <span className="text-sm font-medium text-text">
              {industry.name}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 font-mono text-xs text-muted">
        Scope note: Represents domain exposure across employment, consulting,
        and client engagements rather than one single employer.
      </p>
    </Section>
  );
}
