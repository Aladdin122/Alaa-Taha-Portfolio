import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Work", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Ask AI", href: "/ask" },
  { label: "Privacy", href: "/privacy" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between md:px-10">
        <p>© {year} Alaa Eldeen Ahmed Taha. AI Automation Engineer.</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-5">
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={false}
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
