import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-center px-6 py-24 md:px-10">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        404 · Not Found
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-base text-muted">
        The requested route does not exist or is not publicly available.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
      >
        Return home
      </Link>
    </div>
  );
}
