import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  action,
  children,
  className = "",
}: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={`border-t border-border py-14 md:py-20 ${className}`}
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {eyebrow || title || description || action ? (
          <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2">
              {eyebrow ? (
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  {eyebrow}
                </p>
              ) : null}
              {title ? (
                <h2
                  id={headingId}
                  className="text-2xl font-semibold tracking-tight text-text sm:text-3xl"
                >
                  {title}
                </h2>
              ) : null}
              {description ? (
                <p className="text-base text-muted">{description}</p>
              ) : null}
            </div>
            {action ? <div className="shrink-0">{action}</div> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
