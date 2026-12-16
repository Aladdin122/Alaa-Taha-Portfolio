import {
  buildPublicDocuments,
  getValidAnchorManifest,
} from "../src/lib/content/documents";
import { loadCanonicalContent } from "../src/lib/content/load";
import { getPublicPortfolio } from "../src/lib/content/public-projection";

function main() {
  const raw = loadCanonicalContent();
  const publicPortfolio = getPublicPortfolio(raw);
  const docs = buildPublicDocuments(publicPortfolio);
  const anchors = getValidAnchorManifest(publicPortfolio);

  for (const doc of docs) {
    if (!anchors.has(doc.route)) {
      throw new Error(
        `Broken citation route '${doc.route}' on document '${doc.sourceId}'`,
      );
    }
  }

  console.log("Content validation passed.");
  console.log(
    JSON.stringify(
      {
        canonicalProjects: raw.projects.length,
        canonicalExperience: raw.experience.length,
        canonicalTrainings: raw.education.trainings.length,
        publicProjects: publicPortfolio.projects.length,
        publicExperience: publicPortfolio.experience.length,
        publicDocuments: docs.length,
      },
      null,
      2,
    ),
  );
}

main();
