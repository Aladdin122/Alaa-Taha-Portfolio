import type { MetadataRoute } from "next";
import { getPublicPortfolio } from "@/lib/content/public-projection";
import { parseFoundationEnv } from "@/lib/env";

/**
 * Emits only public-approved (`visibility === "public"`) routes.
 * Never reads `LOCAL_REVIEW_DRAFTS` and strictly excludes `/ask` and `/api/*`.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const { SITE_URL } = parseFoundationEnv();
  const publicPortfolio = getPublicPortfolio();

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  if (publicPortfolio.projects.length > 0) {
    entries.push({
      url: `${SITE_URL}/projects`,
      changeFrequency: "monthly",
      priority: 0.8,
    });

    for (const project of publicPortfolio.projects) {
      entries.push({
        url: `${SITE_URL}/projects/${project.slug}`,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  if (publicPortfolio.experience.length > 0) {
    entries.push({
      url: `${SITE_URL}/experience`,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
