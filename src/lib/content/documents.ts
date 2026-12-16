import {
  getPublicPortfolio,
  type PublicPortfolio,
} from "./public-projection";

export type DocumentKind =
  | "project"
  | "experience"
  | "profile"
  | "education"
  | "skills";

export interface PublicDocument {
  sourceId: string;
  title: string;
  route: string;
  sectionId: string;
  text: string;
  kind: DocumentKind;
  tags: string[];
  updatedAt: string;
}

/**
 * Derives grounded, citation-anchored documents strictly from the approved
 * public projection (`getPublicPortfolio()`). Draft records never enter this corpus.
 */
export function buildPublicDocuments(
  portfolio: PublicPortfolio = getPublicPortfolio(),
): PublicDocument[] {
  if (portfolio.isDraftPreview) {
    throw new Error(
      "buildPublicDocuments() must never ingest draft-preview content.",
    );
  }

  const docs: PublicDocument[] = [];
  const updatedAt = portfolio.latestReviewedAt ?? "unreviewed";

  if (portfolio.profile) {
    const capabilityText = portfolio.profile.capabilities
      .map((cap) => `${cap.title}: ${cap.description}`)
      .join("\n");

    const industriesText =
      portfolio.profile.industries.length > 0
        ? `Industries served across engagements: ${portfolio.profile.industries
            .map((i) => i.name)
            .join(", ")}.`
        : "";

    const aboutText = [
      `${portfolio.profile.name} — ${portfolio.profile.title} (${portfolio.profile.location}).`,
      portfolio.profile.positioningStatement,
      portfolio.profile.heroSummary,
      portfolio.profile.aboutParagraph,
      capabilityText ? `Core capabilities:\n${capabilityText}` : "",
      industriesText,
    ]
      .filter(Boolean)
      .join("\n\n");

    docs.push({
      sourceId: "profile:about",
      title: `${portfolio.profile.shortName} — Profile, Capabilities & Industries`,
      route: "/#about",
      sectionId: "about",
      text: aboutText,
      kind: "profile",
      tags: [
        "profile",
        "about",
        "capabilities",
        "industries",
        portfolio.profile.title,
      ],
      updatedAt,
    });
  }

  for (const project of portfolio.projects) {
    const projectHeading = project.publicTitle ?? project.title;

    for (const section of project.sections) {
      const paragraphs = [...section.paragraphs];

      if (section.id === "results" && project.metrics.length > 0) {
        const metricsProse = project.metrics
          .map(
            (m) =>
              `Reported metric (${m.evidenceType}): ${m.display} ${m.label}. Scope and caveat: ${m.qualification}`,
          )
          .join("\n");
        paragraphs.push(metricsProse);
      }

      if (section.id === "overview") {
        paragraphs.push(
          `Status: ${project.status}. Role: ${project.role}. Context: ${project.context}. Stack: ${project.stack.join(", ")}.`,
        );
      }

      docs.push({
        sourceId: `project:${project.slug}:${section.id}`,
        title: `${projectHeading} — ${section.title}`,
        route: `/projects/${project.slug}#${section.id}`,
        sectionId: section.id,
        text: paragraphs.join("\n\n"),
        kind: "project",
        tags: [project.slug, ...project.categories, ...project.stack],
        updatedAt,
      });
    }
  }

  for (const exp of portfolio.experience) {
    const lines = [
      `${exp.company} — ${exp.role} (${exp.location} · ${exp.workType} · ${exp.period}).`,
      ...exp.bullets,
      exp.associatedProjects.length > 0
        ? `Associated projects: ${exp.associatedProjects.join(", ")}.`
        : "",
      exp.note ? `Scope note: ${exp.note}` : "",
    ].filter(Boolean);

    docs.push({
      sourceId: `experience:${exp.id}`,
      title: `${exp.company} — ${exp.role}`,
      route: `/experience#${exp.id}`,
      sectionId: exp.id,
      text: lines.join("\n"),
      kind: "experience",
      tags: [exp.company, exp.workType, ...exp.associatedProjects],
      updatedAt,
    });
  }

  if (
    portfolio.education.degree ||
    portfolio.education.trainings.length > 0 ||
    portfolio.education.languages.length > 0
  ) {
    const eduLines: string[] = [];
    if (portfolio.education.degree) {
      const d = portfolio.education.degree;
      eduLines.push(
        `Education: ${d.title}, ${d.institution} (${d.location}), ${d.graduated}. ${d.note}`,
      );
    }
    if (portfolio.education.languages.length > 0) {
      eduLines.push(
        `Languages: ${portfolio.education.languages
          .map((l) => `${l.language} (${l.proficiency})`)
          .join(", ")}.`,
      );
    }
    if (portfolio.education.trainings.length > 0) {
      eduLines.push(
        "Training & Courses (Education & Training — not vendor certifications unless verified):",
        ...portfolio.education.trainings.map((t) =>
          t.certificateId
            ? `- ${t.label} (${t.provider} · ${t.category} · Certificate ${t.certificateId})`
            : `- ${t.label} (${t.provider} · ${t.category})`,
        ),
      );
    }

    docs.push({
      sourceId: "education:overview",
      title: "Education, Languages & Training",
      route: "/#credentials",
      sectionId: "credentials",
      text: eduLines.join("\n"),
      kind: "education",
      tags: ["education", "training", "languages", "degree"],
      updatedAt,
    });
  }

  if (portfolio.skills.length > 0) {
    const skillLines = portfolio.skills.map(
      (g) =>
        `${g.label}: ${g.items
          .map((item) =>
            item.usage === "used-in-case-study"
              ? `${item.name} (used in case study)`
              : item.name,
          )
          .join(", ")}.`,
    );

    docs.push({
      sourceId: "skills:toolkit",
      title: "Technical Toolkit & Stack",
      route: "/#toolkit",
      sectionId: "toolkit",
      text: skillLines.join("\n"),
      kind: "skills",
      tags: portfolio.skills.flatMap((g) => g.items.map((i) => i.name)),
      updatedAt,
    });
  }

  return docs;
}

/**
 * Returns the set of valid internal anchor destinations derived from the given projection.
 */
export function getValidAnchorManifest(portfolio: PublicPortfolio): Set<string> {
  const routes = new Set<string>([
    "/",
    "/#about",
    "/#projects",
    "/#experience",
    "/#industries",
    "/#toolkit",
    "/#credentials",
    "/#contact",
    "/projects",
    "/experience",
    "/privacy",
  ]);

  for (const project of portfolio.projects) {
    routes.add(`/projects/${project.slug}`);
    for (const section of project.sections) {
      routes.add(`/projects/${project.slug}#${section.id}`);
    }
    if (project.videos.length > 0) {
      routes.add(`/projects/${project.slug}#walkthrough`);
    }
  }

  for (const exp of portfolio.experience) {
    routes.add(`/experience#${exp.id}`);
  }

  return routes;
}
