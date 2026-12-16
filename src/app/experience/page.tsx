import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/EmptyState";
import { Tag } from "@/components/ui/Tag";
import { getPortfolioForPage } from "@/lib/content/public-projection";

export const metadata: Metadata = {
  title: "Experience | Alaa Eldeen Ahmed Taha",
  description:
    "Professional career timeline across remote AI automation, consulting, volunteer engineering leadership, and operational roles.",
};

export default function ExperiencePage() {
  const portfolio = getPortfolioForPage();
  const { experience } = portfolio;

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
      <header className="mb-12 max-w-2xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Career History
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">
          Professional Experience
        </h1>
        <p className="text-base text-muted">
          Complete professional timeline distinguishing contracting, full-time
          employment, consulting partnerships, volunteer leadership, and earlier
          operational roles.
        </p>
      </header>

      <section aria-labelledby="timeline-heading" className="space-y-6">
        <h2 id="timeline-heading" className="sr-only">
          Career Timeline
        </h2>

        {experience.length > 0 ? (
          <div className="relative ml-2 border-l border-border pl-6 md:ml-4 md:pl-8">
            <div className="space-y-8">
              {experience.map((item) => {
                const isCurrent = /Present/i.test(item.period);
                return (
                  <article
                    key={item.id}
                    id={item.id}
                    className="relative scroll-mt-24 rounded-xl border border-border bg-surface p-6"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border md:-left-[39px] ${
                        isCurrent
                          ? "border-accent bg-accent/25"
                          : "border-border bg-bg"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isCurrent ? "bg-accent" : "bg-muted"
                        }`}
                      />
                    </span>

                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-semibold text-text">
                          {item.company}
                        </h3>
                        <p className="mt-0.5 text-base font-medium text-accent">
                          {item.role}
                        </p>
                        <p className="mt-1 font-mono text-xs text-muted">
                          {item.location} · {item.period}
                        </p>
                      </div>
                      <Tag variant={isCurrent ? "accent" : "subtle"}>
                        {item.workType}
                      </Tag>
                    </div>

                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                      {item.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>

                    {item.associatedProjects.length > 0 ? (
                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                        <span className="font-mono text-xs text-muted">
                          Associated work:
                        </span>
                        {item.associatedProjects.map((proj) => (
                          <Tag key={proj} variant="subtle">
                            {proj}
                          </Tag>
                        ))}
                      </div>
                    ) : null}

                    {item.note ? (
                      <p className="mt-3 rounded-lg border border-border bg-bg p-3 text-xs text-muted">
                        Scope note: {item.note}
                      </p>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          <EmptyState
            headingLevel="h3"
            title="Experience timeline pending approval"
            description="Professional history records remain in draft status until owner review."
          />
        )}
      </section>
    </div>
  );
}
