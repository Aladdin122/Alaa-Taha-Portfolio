export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
      <div className="max-w-3xl space-y-6">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Phase 1 Foundation · Static Scaffold
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-text sm:text-5xl md:text-6xl">
          Alaa Eldeen Ahmed Taha
        </h1>
        <p className="text-xl font-medium text-muted">AI Automation Engineer</p>
        <p className="text-base leading-relaxed text-muted sm:text-lg">
          Foundation layout, design tokens, accessible navigation, theme
          persistence, and health endpoint are active. Canonical portfolio
          content, case studies, and the RAG assistant are scheduled for Phases
          2–5.
        </p>
      </div>

      <section
        aria-labelledby="scaffold-status-heading"
        className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <h2 id="scaffold-status-heading" className="sr-only">
          Foundation verification checkpoints
        </h2>
        <div className="rounded-xl border border-border bg-surface p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Architecture
          </p>
          <p className="mt-2 text-base font-medium text-text">
            Next.js App Router + TypeScript strict
          </p>
          <p className="mt-1 text-sm text-muted">
            Static-first server rendering with zero AI credentials required.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Design System
          </p>
          <p className="mt-2 text-base font-medium text-text">
            Dark-default tokens &amp; WCAG-oriented contrast
          </p>
          <p className="mt-1 text-sm text-muted">
            Supports dark/light toggle, reduced motion, and 320px–1440px grids.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6 sm:col-span-2 lg:col-span-1">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Liveness
          </p>
          <p className="mt-2 text-base font-medium text-text">
            Non-sensitive health endpoint
          </p>
          <p className="mt-1 text-sm text-muted">
            <code className="font-mono text-xs text-accent">/api/health</code>{" "}
            returns liveness status without external calls.
          </p>
        </div>
      </section>
    </div>
  );
}
