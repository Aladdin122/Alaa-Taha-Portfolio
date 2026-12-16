import Link from "next/link";
import { AtLogo } from "@/components/brand/AtLogo";
import { MobileNav, type NavItem } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          aria-label="Alaa Eldeen Taha — Home"
          className="rounded-md py-1 transition-opacity hover:opacity-90"
        >
          <AtLogo variant="compact" />
        </Link>

        <div className="flex items-center gap-3 md:gap-6">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-5">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-muted transition-colors hover:text-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ThemeToggle />
          <MobileNav items={PRIMARY_NAV_ITEMS} />
        </div>
      </div>
    </header>
  );
}
