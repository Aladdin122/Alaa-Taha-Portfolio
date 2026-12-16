import type { Metadata } from "next";
import Link from "next/link";
import { getPortfolioForPage } from "@/lib/content/public-projection";

export const metadata: Metadata = {
  title: "Privacy & Data Handling | Alaa Eldeen Ahmed Taha",
  description:
    "Plain-language disclosure on static portfolio browsing, browser theme storage, disabled AI assistant status, and contact links.",
};

export default function PrivacyPage() {
  const portfolio = getPortfolioForPage();
  const contactEmail = portfolio.profile?.email ?? null;

  return (
    <div className="mx-auto max-w-3xl px-6 py-14 md:px-10 md:py-20">
      <header className="space-y-3 border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Privacy &amp; Limitations
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">
          Data handling and release transparency
        </h1>
        <p className="text-base text-muted">
          How this static-first portfolio handles visitor browsing, theme
          preferences, and contact interactions in the current release.
        </p>
      </header>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-muted sm:text-base">
        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-text">
            Static portfolio browsing
          </h2>
          <p>
            Reading portfolio pages, project case studies, and experience records
            does not require an account and sets no third-party advertising or
            behavioral tracking cookies. Theme preference (dark or light) is
            stored solely in your browser&apos;s local storage.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-text">
            Portfolio Intelligence Assistant (Currently Unavailable)
          </h2>
          <p>
            Interactive AI Assistant and Retrieval-Augmented Generation (RAG)
            features are intentionally disabled and unavailable in this initial
            release. Neither <code>/ask</code> nor <code>/api/chat</code> is
            active, and no prompts are collected or transmitted to external AI
            providers when browsing this site.
          </p>
          <p>
            If an optional grounded assistant is introduced in a future release,
            this privacy disclosure will be updated prior to activation.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-text">
            External links &amp; walkthroughs
          </h2>
          <p>
            Links to external platforms such as GitHub, LinkedIn, 365 Data
            Science certificates, and Loom video walkthroughs open in a separate
            tab under those third-party services&apos; respective privacy policies
            only when clicked.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-text">Contact</h2>
          {contactEmail ? (
            <p>
              Opening the email link launches your own email client. For privacy
              questions or corrections, contact{" "}
              <a
                href={`mailto:${contactEmail}`}
                className="text-accent underline underline-offset-4"
              >
                {contactEmail}
              </a>
              .
            </p>
          ) : (
            <p>
              Direct contact links remain hidden until portfolio content is
              approved for public publication.
            </p>
          )}
        </section>

        <div className="border-t border-border pt-6">
          <Link
            href="/"
            className="font-mono text-xs text-accent hover:underline"
          >
            ← Return home
          </Link>
        </div>
      </div>
    </div>
  );
}
