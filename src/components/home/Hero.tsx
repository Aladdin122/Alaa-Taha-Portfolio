import Link from "next/link";
import {
  ArrowRight,
  Download,
  Mail,
  Phone,
} from "lucide-react";
import { AtMonogramSvg } from "@/components/brand/AtLogo";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import type { PublicProfile } from "@/lib/content/public-projection";

const LIFECYCLE_STEPS = [
  { step: "01", label: "Business Requirements" },
  { step: "02", label: "AI & Software Engineering" },
  { step: "03", label: "Automation" },
  { step: "04", label: "Production" },
] as const;

interface HeroProps {
  profile: PublicProfile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-editorial-grid relative overflow-hidden py-10 md:py-14"
    >
      <div className="mx-auto max-w-[1200px] space-y-8 px-6 md:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
              <span
                className="h-2 w-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              {profile.eyebrow}
            </p>

            <div className="space-y-2">
              <h1
                id="hero-heading"
                className="text-3xl font-semibold tracking-tight text-text sm:text-5xl lg:text-[54px] lg:leading-[1.06]"
              >
                {profile.name}
              </h1>
              <p className="font-mono text-xl font-semibold tracking-tight text-accent sm:text-2xl">
                {profile.title}
              </p>
            </div>

            <div className="max-w-2xl space-y-2">
              <p className="text-lg font-medium leading-snug text-text sm:text-xl">
                {profile.positioningStatement}
              </p>
              <p className="text-base leading-relaxed text-muted">
                {profile.heroSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/#projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {profile.cvPath ? (
                <a
                  href={profile.cvPath}
                  download
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download CV
                </a>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-muted">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-text"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-text"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-text"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
              {profile.phone ? (
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs transition-colors hover:text-text"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{profile.phone}</span>
                </a>
              ) : null}
            </div>
          </div>

          {/* Portrait slot: displays real photo once supplied, or a clean reserved monogram frame */}
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            {profile.portraitPath ? (
              <div className="w-full max-w-[260px] overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-sm">
                <div className="overflow-hidden rounded-xl border border-border/80 bg-bg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={profile.portraitPath}
                    alt={`${profile.name} — ${profile.title}`}
                    width={240}
                    height={256}
                    className="h-60 w-full object-cover object-top"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1">
                  <span className="text-xs font-medium text-text">
                    {profile.shortName}
                  </span>
                  <span className="font-mono text-[11px] text-accent">
                    {profile.location}
                  </span>
                </div>
              </div>
            ) : (
              <div
                aria-label="Reserved portrait frame with AT brand monogram"
                className="flex w-full max-w-[260px] flex-col items-center justify-center rounded-2xl border border-border bg-surface/90 px-6 py-7 text-center"
              >
                <div className="flex h-20 w-24 items-center justify-center rounded-xl border border-border bg-bg p-3">
                  <AtMonogramSvg className="h-12 w-16" />
                </div>
                <p className="mt-4 text-sm font-semibold text-text">
                  {profile.shortName}
                </p>
                <p className="mt-0.5 font-mono text-xs text-accent">
                  {profile.location}
                </p>
                <p className="mt-2 font-mono text-[11px] text-muted">
                  Portrait asset reserved
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Compact horizontal engineering lifecycle visualization */}
        <div
          aria-label="Conceptual engineering lifecycle"
          className="rounded-xl border border-border bg-surface/90 px-4 py-3.5 md:px-6"
        >
          <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4 lg:gap-0">
            {LIFECYCLE_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="flex items-center justify-center px-3 py-0.5 lg:relative lg:px-4 lg:py-0"
              >
                <div className="inline-flex items-center justify-center gap-2.5 leading-none">
                  <span className="font-mono text-xs font-semibold leading-none text-accent">
                    {item.step}
                  </span>
                  <span className="text-sm font-medium leading-none text-text xl:whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
                {idx < LIFECYCLE_STEPS.length - 1 ? (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden h-4 w-4 shrink-0 text-accent/70 lg:pointer-events-none lg:absolute lg:right-0 lg:top-1/2 lg:block lg:-translate-y-1/2 lg:translate-x-1/2"
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
