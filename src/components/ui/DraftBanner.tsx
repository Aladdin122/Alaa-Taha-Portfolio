export function DraftBanner() {
  return (
    <div
      role="status"
      className="border-b border-accent/40 bg-surface px-6 py-2.5 text-center font-mono text-xs text-accent md:px-10"
    >
      LOCAL DRAFT PREVIEW — Canonical entries are currently marked draft
      pending Phase 3 owner approval. Not enabled in production builds.
    </div>
  );
}
