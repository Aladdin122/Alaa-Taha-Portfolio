import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  variant?: "default" | "accent" | "subtle";
}

export function Tag({ children, variant = "default" }: TagProps) {
  const styles =
    variant === "accent"
      ? "border-accent/40 bg-accent/10 text-accent"
      : variant === "subtle"
        ? "border-border bg-bg text-muted"
        : "border-border bg-surface text-text";

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs leading-none ${styles}`}
    >
      {children}
    </span>
  );
}
