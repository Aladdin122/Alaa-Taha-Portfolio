import type { NextConfig } from "next";

/**
 * Report-Only CSP for Phase 3.1 static-first compatibility evaluation.
 *
 * Because Next.js 16 App Router emits static inline hydration/flight scripts
 * (`self.__next_f.push(...)`) whose hashes vary per route alongside the synchronous
 * theme initializer (`THEME_INIT_SCRIPT`), strict enforcement without `'unsafe-inline'`
 * requires either dynamic per-request nonces (`proxy.ts`, which opts routes out of static
 * prerendering) or verified hash management. We preserve static-first rendering and
 * evaluate hydration telemetry with Report-Only before any future enforcement.
 */
const REPORT_ONLY_CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'sha256-S9LLqxqxH7xbYEUou+mKBZp7ouIFk1c2BsYxW1uPp6I='",
  "connect-src 'self'",
].join("; ");

const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  { key: "Content-Security-Policy-Report-Only", value: REPORT_ONLY_CSP },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: SECURITY_HEADERS,
      },
    ];
  },
};

export default nextConfig;
