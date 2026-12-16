import { Mail, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import type { PublicProfile } from "@/lib/content/public-projection";

interface ContactSectionProps {
  profile: PublicProfile;
}

export function ContactSection({ profile }: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] space-y-8 px-6 md:px-10">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="text-3xl font-semibold tracking-tight text-text sm:text-4xl"
          >
            Let&apos;s Connect.
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <a
            href={`mailto:${profile.email}`}
            className="group flex min-h-[156px] flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface p-5 text-center transition-colors duration-200 hover:border-accent/70 hover:bg-surface-subtle"
          >
            <Mail
              className="h-7 w-7 text-accent transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-text">Email</p>
              <p className="break-all font-mono text-xs text-muted">
                {profile.email}
              </p>
            </div>
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[156px] flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface p-5 text-center transition-colors duration-200 hover:border-accent/70 hover:bg-surface-subtle"
          >
            <LinkedInIcon className="h-7 w-7 text-accent transition-transform duration-200 group-hover:-translate-y-0.5" />
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-text">LinkedIn</p>
              <p className="font-mono text-xs text-muted">Connect profile</p>
            </div>
          </a>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[156px] flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface p-5 text-center transition-colors duration-200 hover:border-accent/70 hover:bg-surface-subtle"
          >
            <GitHubIcon className="h-7 w-7 text-accent transition-transform duration-200 group-hover:-translate-y-0.5" />
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-text">GitHub</p>
              <p className="font-mono text-xs text-muted">Aladdin122</p>
            </div>
          </a>

          {profile.phone ? (
            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="group flex min-h-[156px] flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface p-5 text-center transition-colors duration-200 hover:border-accent/70 hover:bg-surface-subtle"
            >
              <Phone
                className="h-7 w-7 text-accent transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-text">Phone</p>
                <p className="font-mono text-xs text-muted">{profile.phone}</p>
              </div>
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
