import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  headingLevel?: "h2" | "h3";
}

export function EmptyState({
  title,
  description,
  action,
  headingLevel = "h3",
}: EmptyStateProps) {
  const Heading = headingLevel;

  return (
    <div className="rounded-xl border border-dashed border-border bg-surface p-8 text-center">
      <Heading className="text-lg font-medium text-text">{title}</Heading>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">{description}</p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}
