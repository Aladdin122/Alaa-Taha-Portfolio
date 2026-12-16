import Link from "next/link";
import type { PublicMetric } from "@/lib/content/public-projection";

interface MetricStripProps {
  metrics: PublicMetric[];
}

export function MetricStrip({ metrics }: MetricStripProps) {
  if (metrics.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Impact metrics"
      className="border-y border-border bg-surface-subtle"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border">
          {metrics.map((metric, idx) => {
            const mobileDivider =
              idx === 0
                ? "border-b border-r border-border lg:border-b-0 lg:border-r-0"
                : idx === 1
                  ? "border-b border-border lg:border-b-0"
                  : idx === 2
                    ? "border-r border-border lg:border-r-0"
                    : "";

            const content = (
              <div className="flex h-full flex-col items-center justify-start gap-2.5 px-4 py-7 text-center sm:px-6 lg:py-8">
                <p className="font-mono text-3xl font-semibold tracking-tight text-accent tabular-nums sm:text-4xl">
                  {metric.display}
                </p>
                <p className="max-w-[22ch] text-xs leading-relaxed text-muted sm:text-sm">
                  {metric.label}
                </p>
              </div>
            );

            return metric.linkedProjectSlug ? (
              <Link
                key={metric.id}
                href={`/projects/${metric.linkedProjectSlug}#results`}
                className={`block transition-colors hover:bg-surface/50 ${mobileDivider}`}
              >
                {content}
              </Link>
            ) : (
              <div key={metric.id} className={mobileDivider}>
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
