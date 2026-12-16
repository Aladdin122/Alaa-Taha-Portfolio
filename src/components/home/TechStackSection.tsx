import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  Cloud,
  Code2,
  SquareTerminal,
  Workflow,
} from "lucide-react";
import type { PublicSkillGroup } from "@/lib/content/public-projection";

interface TechStackSectionProps {
  skills: PublicSkillGroup[];
}

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "software-engineering": Code2,
  "ai-machine-learning": BrainCircuit,
  "cloud-data-infrastructure": Cloud,
  "automation-integrations": Workflow,
  "devops-engineering-tools": SquareTerminal,
};

export function TechStackSection({ skills }: TechStackSectionProps) {
  if (skills.length === 0) {
    return null;
  }

  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-heading"
      className="border-t border-border py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2
            id="toolkit-heading"
            className="text-2xl font-semibold tracking-tight text-text sm:text-3xl"
          >
            Technical Skills
          </h2>
          <p className="mt-2.5 text-sm text-muted sm:text-base">
            Technologies, frameworks, and engineering capabilities
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
          {skills.map((group, index) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Code2;
            const isCenteredFifth =
              skills.length % 2 === 1 && index === skills.length - 1;

            return (
              <div
                key={group.id}
                className={`flex flex-col items-center text-center ${
                  isCenteredFifth ? "md:col-span-2 md:mx-auto md:max-w-lg" : ""
                }`}
              >
                <div
                  className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-full bg-accent/12 text-accent"
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mb-4 text-base font-semibold tracking-tight text-text sm:text-lg">
                  {group.label}
                </h3>

                <ul className="flex flex-wrap justify-center gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium text-text sm:text-sm"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
