import { loadCanonicalContent, type RawCanonicalContent } from "./load";
import {
  containsSensitiveLeak,
  type Category,
  type DiagramId,
  type EvidenceType,
  type IndustryIcon,
  type SectionId,
  type VideoWalkthrough,
} from "./schemas";

function formatPublicEvidenceType(evidenceType: EvidenceType): string {
  switch (evidenceType) {
    case "owner-reported":
      return "Reported";
    case "client-reported":
      return "Client-reported";
    case "development-report":
      return "Development report";
    case "repository":
      return "Repository";
  }
}

export interface PublicMetric {
  id: string;
  display: string;
  label: string;
  qualification: string;
  evidenceType: string;
  linkedProjectSlug?: string;
}

export interface PublicCapability {
  id: string;
  title: string;
  description: string;
}

export interface PublicIndustry {
  id: string;
  name: string;
  icon: IndustryIcon;
}

export interface PublicProjectSection {
  id: SectionId;
  title: string;
  paragraphs: string[];
}

export interface PublicProjectLink {
  label: string;
  url: string;
  type: "repository" | "demo" | "video" | "credential";
}

export interface PublicProject {
  slug: string;
  title: string;
  publicTitle?: string;
  summary: string;
  problemHighlight: string;
  contributionSummary: string;
  categories: Category[];
  featured: boolean;
  order: number;
  status: string;
  role: string;
  context: string;
  stack: string[];
  diagramId: DiagramId;
  diagramSteps: string[];
  screenshotPath: string | null;
  sections: PublicProjectSection[];
  metrics: PublicMetric[];
  links: PublicProjectLink[];
  videos: VideoWalkthrough[];
}

export interface PublicExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  workType: string;
  period: string;
  featuredOnHome: boolean;
  bullets: string[];
  associatedProjects: string[];
  note?: string;
}

export interface PublicTrainingItem {
  id: string;
  label: string;
  provider: string;
  category: string;
  featuredOnHome: boolean;
  courseUrl?: string;
  certificateUrl?: string;
  certificateId?: string;
}

export interface PublicOrganizationItem {
  id: string;
  name: string;
  shortMark: string;
  role: "course-provider" | "accreditation-body";
  logoPath: string | null;
}

export interface PublicEducation {
  degree: {
    title: string;
    institution: string;
    location: string;
    graduated: string;
    note: string;
  } | null;
  languages: Array<{
    id: string;
    language: string;
    proficiency: string;
  }>;
  trainings: PublicTrainingItem[];
  organizations: PublicOrganizationItem[];
}

export interface PublicSkillGroup {
  id: string;
  label: string;
  items: Array<{
    name: string;
    usage: "used-in-case-study" | "listed-skill";
    projects: string[];
  }>;
}

export interface PublicProfile {
  name: string;
  shortName: string;
  title: string;
  eyebrow: string;
  positioningStatement: string;
  heroSummary: string;
  aboutParagraph: string;
  location: string;
  email: string;
  phone?: string;
  linkedinUrl: string;
  githubUrl: string;
  cvPath: string | null;
  portraitPath: string | null;
  capabilities: PublicCapability[];
  evidenceStrip: PublicMetric[];
  industries: PublicIndustry[];
}

export interface PublicPortfolio {
  isDraftPreview: boolean;
  profile: PublicProfile | null;
  projects: PublicProject[];
  experience: PublicExperienceItem[];
  education: PublicEducation;
  skills: PublicSkillGroup[];
  latestReviewedAt: string | null;
}

function projectToPublic(
  project: RawCanonicalContent["projects"][number],
  includeDrafts: boolean,
): PublicProject {
  const publicMetrics: PublicMetric[] = project.metrics
    .filter((m) => includeDrafts || m.visibility === "public")
    .map((m) => ({
      id: m.id,
      display: m.display,
      label: m.label,
      qualification: m.qualification,
      evidenceType: formatPublicEvidenceType(m.evidenceType),
      ...(m.linkedProjectSlug ? { linkedProjectSlug: m.linkedProjectSlug } : {}),
    }));

  return {
    slug: project.slug,
    title: project.title,
    ...(project.publicTitle ? { publicTitle: project.publicTitle } : {}),
    summary: project.summary,
    problemHighlight: project.problemHighlight,
    contributionSummary: project.contributionSummary,
    categories: [...project.categories],
    featured: project.featured,
    order: project.order,
    status: project.status,
    role: project.role,
    context: project.context,
    stack: [...project.stack],
    diagramId: project.diagramId,
    diagramSteps: [...project.diagramSteps],
    screenshotPath: project.screenshotPath ?? null,
    sections: project.sections.map((s) => ({
      id: s.id,
      title: s.title,
      paragraphs: [...s.paragraphs],
    })),
    metrics: publicMetrics,
    links: project.links.map((l) => ({
      label: l.label,
      url: l.url,
      type: l.type,
    })),
    videos: project.videos.map((v) => ({
      id: v.id,
      title: v.title,
      url: v.url,
      provider: v.provider,
      ...(v.note ? { note: v.note } : {}),
    })),
  };
}

function createProjection(
  raw: RawCanonicalContent,
  includeDrafts: boolean,
): PublicPortfolio {
  const projects = raw.projects
    .filter((p) => includeDrafts || p.visibility === "public")
    .sort((a, b) => a.order - b.order)
    .map((p) => projectToPublic(p, includeDrafts));

  const visibleSlugs = new Set(projects.map((p) => p.slug));

  const experience: PublicExperienceItem[] = raw.experience
    .filter((e) => includeDrafts || e.visibility === "public")
    .map((e) => ({
      id: e.id,
      company: e.company,
      role: e.role,
      location: e.location,
      workType: e.workType,
      period: e.period,
      featuredOnHome: e.featuredOnHome,
      bullets: [...e.bullets],
      associatedProjects: [...e.associatedProjects],
      ...(e.note ? { note: e.note } : {}),
    }));

  const profileVisible = includeDrafts || raw.profile.visibility === "public";
  const profile: PublicProfile | null = profileVisible
    ? {
        name: raw.profile.name,
        shortName: raw.profile.shortName,
        title: raw.profile.title,
        eyebrow: raw.profile.eyebrow,
        positioningStatement: raw.profile.positioningStatement,
        heroSummary: raw.profile.heroSummary,
        aboutParagraph: raw.profile.aboutParagraph,
        location: raw.profile.location,
        email: raw.profile.email,
        ...(raw.profile.phone ? { phone: raw.profile.phone } : {}),
        linkedinUrl: raw.profile.linkedinUrl,
        githubUrl: raw.profile.githubUrl,
        cvPath: raw.profile.cvPath,
        portraitPath: raw.profile.portraitPath ?? null,
        capabilities: raw.profile.capabilities
          .filter((c) => includeDrafts || c.visibility === "public")
          .map((c) => ({
            id: c.id,
            title: c.title,
            description: c.description,
          })),
        evidenceStrip: raw.profile.evidenceStrip
          .filter(
            (m) =>
              (includeDrafts || m.visibility === "public") &&
              (!m.linkedProjectSlug || visibleSlugs.has(m.linkedProjectSlug)),
          )
          .map((m) => ({
            id: m.id,
            display: m.display,
            label: m.label,
            qualification: m.qualification,
            evidenceType: formatPublicEvidenceType(m.evidenceType),
            ...(m.linkedProjectSlug
              ? { linkedProjectSlug: m.linkedProjectSlug }
              : {}),
          })),
        industries: raw.profile.industries
          .filter((ind) => includeDrafts || ind.visibility === "public")
          .map((ind) => ({
            id: ind.id,
            name: ind.name,
            icon: ind.icon,
          })),
      }
    : null;

  const education: PublicEducation = {
    degree:
      includeDrafts || raw.education.degree.visibility === "public"
        ? {
            title: raw.education.degree.title,
            institution: raw.education.degree.institution,
            location: raw.education.degree.location,
            graduated: raw.education.degree.graduated,
            note: raw.education.degree.note,
          }
        : null,
    languages: raw.education.languages
      .filter((l) => includeDrafts || l.visibility === "public")
      .map((l) => ({
        id: l.id,
        language: l.language,
        proficiency: l.proficiency,
      })),
    trainings: raw.education.trainings
      .filter((t) => includeDrafts || t.visibility === "public")
      .map((t) => ({
        id: t.id,
        label: t.label,
        provider: t.provider,
        category: t.category,
        featuredOnHome: t.featuredOnHome,
        ...(t.courseUrl ? { courseUrl: t.courseUrl } : {}),
        ...(t.certificateUrl ? { certificateUrl: t.certificateUrl } : {}),
        ...(t.certificateId ? { certificateId: t.certificateId } : {}),
      })),
    organizations: raw.education.organizations
      .filter((o) => includeDrafts || o.visibility === "public")
      .map((o) => ({
        id: o.id,
        name: o.name,
        shortMark: o.shortMark,
        role: o.role,
        logoPath: o.logoPath ?? null,
      })),
  };

  const skills: PublicSkillGroup[] = raw.skills.groups
    .filter((g) => includeDrafts || g.visibility === "public")
    .map((g) => ({
      id: g.id,
      label: g.label,
      items: g.items
        .filter((item) => includeDrafts || item.visibility === "public")
        .map((item) => ({
          name: item.name,
          usage: item.usage,
          projects: [...item.projects],
        })),
    }))
    .filter((g) => g.items.length > 0);

  const reviewDates = [
    raw.profile.reviewedAt,
    ...raw.projects.map((p) => p.reviewedAt),
    ...raw.experience.map((e) => e.reviewedAt),
    raw.education.degree.reviewedAt,
  ].filter((d): d is string => Boolean(d));

  const latestReviewedAt =
    reviewDates.length > 0 ? reviewDates.sort().at(-1) ?? null : null;

  const projection: PublicPortfolio = {
    isDraftPreview: includeDrafts,
    profile,
    projects,
    experience,
    education,
    skills,
    latestReviewedAt,
  };

  const serialized = JSON.stringify(projection);
  if (containsSensitiveLeak(serialized)) {
    throw new Error("Sensitive content leak detected in public projection.");
  }

  return projection;
}

/**
 * Returns strictly approved (`visibility === 'public'`) records only.
 * Strips all governance metadata (`visibility`, `reviewedAt`, `sourceIds`).
 */
export function getPublicPortfolio(
  raw: RawCanonicalContent = loadCanonicalContent(),
): PublicPortfolio {
  return createProjection(raw, false);
}

/**
 * Explicitly checks whether local non-production draft review mode is enabled.
 * Strictly limited to local development (`NODE_ENV === "development"`) outside
 * Vercel, CI, and production build/runtime contexts so draft records can never
 * leak into production builds (including non-Vercel deployments).
 */
export function isLocalDraftReviewEnabled(
  env: Record<string, string | undefined> = process.env,
): boolean {
  if (env.NODE_ENV !== "development") {
    return false;
  }
  if (
    env.VERCEL === "1" ||
    Boolean(env.VERCEL_ENV) ||
    env.NEXT_PHASE === "phase-production-build"
  ) {
    return false;
  }
  return env.LOCAL_REVIEW_DRAFTS === "true";
}

/**
 * Returns the page rendering projection. By default, returns strictly public
 * records only (`getPublicPortfolio`). Only when `LOCAL_REVIEW_DRAFTS=true`
 * in intended local development does it include drafts—still stripping
 * `sourceIds` and `reviewedAt` and marking `isDraftPreview: true`.
 */
export function getPortfolioForPage(
  raw: RawCanonicalContent = loadCanonicalContent(),
  env: Record<string, string | undefined> = process.env,
): PublicPortfolio {
  if (isLocalDraftReviewEnabled(env)) {
    return createProjection(raw, true);
  }
  return getPublicPortfolio(raw);
}
