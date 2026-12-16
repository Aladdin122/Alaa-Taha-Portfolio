import {
  buildPublicDocuments,
  getValidAnchorManifest,
} from "../src/lib/content/documents";
import { loadCanonicalContent } from "../src/lib/content/load";
import {
  getPortfolioForPage,
  getPublicPortfolio,
} from "../src/lib/content/public-projection";

function main() {
  const raw = loadCanonicalContent();
  const publicPortfolio = getPublicPortfolio(raw);
  const publicAnchors = getValidAnchorManifest(publicPortfolio);
  const publicDocs = buildPublicDocuments(publicPortfolio);

  for (const doc of publicDocs) {
    if (!publicAnchors.has(doc.route)) {
      throw new Error(`Invalid public document route: ${doc.route}`);
    }
  }

  const reviewPortfolio = getPortfolioForPage(raw, {
    ...process.env,
    NODE_ENV: "development",
    LOCAL_REVIEW_DRAFTS: "true",
    VERCEL: undefined,
    VERCEL_ENV: undefined,
    NEXT_PHASE: undefined,
  });
  const reviewAnchors = getValidAnchorManifest(reviewPortfolio);

  for (const project of reviewPortfolio.projects) {
    const projectBase = `/projects/${project.slug}`;
    if (!reviewAnchors.has(projectBase)) {
      throw new Error(`Missing project route in manifest: ${projectBase}`);
    }
    for (const section of project.sections) {
      const anchor = `${projectBase}#${section.id}`;
      if (!reviewAnchors.has(anchor)) {
        throw new Error(`Missing section anchor in manifest: ${anchor}`);
      }
    }
    if (project.videos.length > 0 && !reviewAnchors.has(`${projectBase}#walkthrough`)) {
      throw new Error(`Missing walkthrough anchor in manifest: ${projectBase}#walkthrough`);
    }
  }

  const externalUrls = new Set<string>();
  if (reviewPortfolio.profile) {
    externalUrls.add(reviewPortfolio.profile.linkedinUrl);
    externalUrls.add(reviewPortfolio.profile.githubUrl);
    externalUrls.add(`mailto:${reviewPortfolio.profile.email}`);
    if (reviewPortfolio.profile.phone) {
      externalUrls.add(`tel:${reviewPortfolio.profile.phone.replace(/\s+/g, "")}`);
    }
  }
  for (const project of reviewPortfolio.projects) {
    for (const link of project.links) {
      externalUrls.add(link.url);
    }
    for (const video of project.videos) {
      externalUrls.add(video.url);
    }
  }
  for (const training of reviewPortfolio.education.trainings) {
    if (training.courseUrl) externalUrls.add(training.courseUrl);
    if (training.certificateUrl) externalUrls.add(training.certificateUrl);
  }

  console.log("Internal link & anchor manifest check passed.");
  console.log(
    JSON.stringify(
      {
        publicAnchors: publicAnchors.size,
        reviewAnchors: reviewAnchors.size,
        externalUrls: Array.from(externalUrls),
      },
      null,
      2,
    ),
  );
}

main();
