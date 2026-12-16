import type { MetadataRoute } from "next";
import { parseFoundationEnv } from "@/lib/env";

/**
 * Advisory crawler policy only (never used as an access-control boundary).
 * Unfinished AI and API routes are hard-disabled (`HTTP 404`) at the routing layer.
 */
export default function robots(): MetadataRoute.Robots {
  const { SITE_URL } = parseFoundationEnv();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/ask", "/ask/", "/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
