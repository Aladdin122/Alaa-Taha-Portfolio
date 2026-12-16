import { ArrowUpRight, GraduationCap } from "lucide-react";
import type { PublicEducation } from "@/lib/content/public-projection";
import { Section } from "@/components/ui/Section";

const LAST_TWO_CERTIFICATIONS = [
  {
    id: "tr-365-transformation",
    title: "Leading AI Transformation: Skills, Culture, and Strategy",
    href: "https://learn.365datascience.com/certificates/CC-6F534D5339/",
  },
  {
    id: "tr-365-ecosystem",
    title:
      "Building Your AI Ecosystem: Technology, Infrastructure, and Partnerships",
    href: "https://learn.365datascience.com/certificates/CC-9485616DAE/",
  },
] as const;

interface EducationSectionProps {
  education: PublicEducation;
}

export function EducationSection({ education }: EducationSectionProps) {
  if (
    !education.degree &&
    education.trainings.length === 0 &&
    education.organizations.length === 0
  ) {
    return null;
  }

  return (
    <Section
      id="credentials"
      eyebrow="Education & Professional Development"
      title="Academic foundation and continuous learning"
    >
      <div className="space-y-10">
        {/* Static, non-clickable Education card */}
        {education.degree ? (
          <div className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-6">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 text-accent">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-text">
                {education.degree.title}
              </h3>
              <p className="text-sm text-muted">
                {education.degree.institution} · Graduation year: 2023 ·{" "}
                {education.degree.note.replace(/\.$/, "")}
              </p>
            </div>
          </div>
        ) : null}

        {/* Continuous Learning */}
        <div className="space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
            Continuous Learning
          </h3>
          <p className="max-w-3xl text-base leading-relaxed text-muted">
            Completed professional training in Artificial Intelligence, Machine
            Learning, Software Testing, Networking, Product Management, and AI
            Strategy, combining technical expertise with business-oriented
            thinking.
          </p>
        </div>

        {/* Training Providers & Accreditation Bodies */}
        {education.organizations.some((org) => org.logoPath) ? (
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
              Training Providers &amp; Accreditation Bodies
            </h3>

            <ul className="flex flex-wrap items-center justify-center gap-5 border-y border-border py-7 sm:gap-6 lg:flex-nowrap lg:justify-between lg:gap-5">
              {education.organizations
                .filter((org) => org.logoPath !== null)
                .map((org) => {
                  const roleLabel =
                    org.role === "accreditation-body"
                      ? "Accreditation Body"
                      : "Training Provider";
                  const fullLabel = `${org.name} — ${roleLabel}`;
                  const circleSurfaceClass =
                    org.id === "org-365"
                      ? "bg-[#017F8D]"
                      : org.id === "org-udacity"
                        ? "bg-[#01B3E3]"
                        : "bg-white";
                  const imageFitClass =
                    org.id === "org-365"
                      ? "h-full w-full object-cover scale-[1.03]"
                      : org.id === "org-udacity"
                        ? "h-full w-full object-contain p-1"
                        : org.id === "org-huawei"
                          ? "h-full w-full object-contain p-3.5"
                          : org.id === "org-eyouth" || org.id === "org-bue"
                            ? "h-full w-full object-contain p-2.5"
                            : "h-full w-full object-contain p-1.5";

                  return (
                    <li
                      key={org.id}
                      className="flex shrink-0 items-center justify-center"
                    >
                      <span
                        title={fullLabel}
                        className={`flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-border sm:h-24 sm:w-24 ${circleSurfaceClass}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={org.logoPath!}
                          alt={fullLabel}
                          width={96}
                          height={96}
                          className={imageFitClass}
                        />
                      </span>
                    </li>
                  );
                })}
            </ul>
          </div>
        ) : null}

        {/* Last 2 Certifications */}
        <div className="space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
            Last 2 Certifications
          </h3>
          <ul className="divide-y divide-border border-y border-border">
            {LAST_TWO_CERTIFICATIONS.map((cert) => (
              <li key={cert.id}>
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-accent"
                >
                  <span className="text-sm font-medium text-text transition-colors group-hover:text-accent sm:text-base">
                    {cert.title}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
