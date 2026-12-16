import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Not Found | Alaa Eldeen Ahmed Taha",
  robots: {
    index: false,
    follow: false,
  },
};

/**
 * The Ask AI assistant is deferred until after the recruitment event release.
 * Existing assistant architecture, bilingual (EN/AR) RAG plan, rate-limiting specs,
 * and suggested recruiter prompts remain documented in docs/master-spec.md and
 * docs/phase2-2-backlog.md for Phases 3–5.
 */
export default function AskPage() {
  notFound();
}
