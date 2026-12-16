import Link from "next/link";
import { AtLogo } from "@/components/brand/AtLogo";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Privacy", href: "/privacy" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-6 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex flex-wrap items-center gap-3">
          <AtLogo variant="mark" className="h-6 w-8" />
          <p>© {year} Alaa Eldeen Ahmed Taha · AI Automation Engineer.</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-5">
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
