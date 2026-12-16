import { describe, expect, it } from "vitest";
import {
  buildPublicDocuments,
  getValidAnchorManifest,
} from "@/lib/content/documents";
import { loadCanonicalContent } from "@/lib/content/load";
import {
  getPortfolioForPage,
  getPublicPortfolio,
  isLocalDraftReviewEnabled,
} from "@/lib/content/public-projection";
import {
  ProfileSchema,
  ProjectsCollectionSchema,
  SafeExternalUrlSchema,
  containsSensitiveLeak,
} from "@/lib/content/schemas";

const REVIEWED_ISO = "2026-12-16T04:00:00.000Z";

describe("Canonical content schemas and governance (Phase 2.2)", () => {
  it("loads and validates all Phase 2.2 canonical JSON records", () => {
    const raw = loadCanonicalContent();
    expect(raw.projects).toHaveLength(6);
    expect(raw.projects.filter((p) => p.featured)).toHaveLength(3);
    expect(raw.experience).toHaveLength(6);
    expect(raw.education.trainings).toHaveLength(8);
    expect(raw.education.trainings.filter((t) => t.featuredOnHome)).toHaveLength(
      5,
    );
    expect(raw.education.organizations).toHaveLength(8);
    expect(raw.profile.industries).toHaveLength(6);
    expect(raw.skills.groups).toHaveLength(5);

    const allSkillItems = raw.skills.groups.flatMap((g) => g.items);
    expect(allSkillItems.some((i) => i.name === "SQL")).toBe(true);
    const ragSkill = allSkillItems.find((i) => i.name === "RAG");
    expect(ragSkill).toBeDefined();
    expect(ragSkill?.usage).toBe("listed-skill");
    expect(ragSkill?.projects).toEqual([]);
  });

  it("projects approved canonical records publicly while stripping governance metadata and filtering synthetic drafts", () => {
    const raw = loadCanonicalContent();
    const pub = getPublicPortfolio(raw);

    expect(pub.isDraftPreview).toBe(false);
    expect(pub.profile?.name).toBe("Alaa Eldeen Ahmed Taha");
    expect(pub.projects).toHaveLength(6);
    expect(pub.experience).toHaveLength(6);
    expect(pub.skills).toHaveLength(5);
    expect(pub.education.organizations).toHaveLength(8);
    expect(buildPublicDocuments(pub).length).toBeGreaterThan(0);

    const serializedPub = JSON.stringify(pub);
    expect(serializedPub).not.toContain("sourceIds");
    expect(serializedPub).not.toContain("reviewedAt");
    expect(serializedPub).not.toContain('"S01"');

    // Synthetic draft fixture must still be completely excluded when not in dev preview
    const draftRaw = {
      ...raw,
      profile: { ...raw.profile, visibility: "draft" as const, reviewedAt: null },
      projects: raw.projects.map((p) => ({
        ...p,
        visibility: "draft" as const,
        reviewedAt: null,
      })),
      experience: raw.experience.map((e) => ({
        ...e,
        visibility: "draft" as const,
        reviewedAt: null,
      })),
      skills: {
        groups: raw.skills.groups.map((g) => ({
          ...g,
          visibility: "draft" as const,
          reviewedAt: null,
        })),
      },
      education: {
        degree: {
          ...raw.education.degree,
          visibility: "draft" as const,
          reviewedAt: null,
        },
        languages: raw.education.languages.map((l) => ({
          ...l,
          visibility: "draft" as const,
          reviewedAt: null,
        })),
        trainings: raw.education.trainings.map((t) => ({
          ...t,
          visibility: "draft" as const,
          reviewedAt: null,
        })),
        organizations: raw.education.organizations.map((o) => ({
          ...o,
          visibility: "draft" as const,
          reviewedAt: null,
        })),
      },
    };
    const gated = getPublicPortfolio(draftRaw);
    expect(gated.profile).toBeNull();
    expect(gated.projects).toEqual([]);
    expect(gated.experience).toEqual([]);
    expect(gated.skills).toEqual([]);
    expect(gated.education.organizations).toEqual([]);
    expect(buildPublicDocuments(gated)).toEqual([]);
    expect(JSON.stringify(gated)).not.toContain("109 619 3388");
    expect(JSON.stringify(gated)).not.toContain("loom.com");
  });

  it("enables draft preview strictly in local development and blocks all production or Vercel builds", () => {
    expect(
      isLocalDraftReviewEnabled({
        NODE_ENV: "development",
        LOCAL_REVIEW_DRAFTS: "true",
      }),
    ).toBe(true);

    expect(
      isLocalDraftReviewEnabled({
        NODE_ENV: "development",
        LOCAL_REVIEW_DRAFTS: "false",
      }),
    ).toBe(false);

    // Non-Vercel production build/runtime must never enable drafts
    expect(
      isLocalDraftReviewEnabled({
        NODE_ENV: "production",
        LOCAL_REVIEW_DRAFTS: "true",
      }),
    ).toBe(false);

    // Next build phase & Vercel environments must never enable drafts
    expect(
      isLocalDraftReviewEnabled({
        NODE_ENV: "development",
        NEXT_PHASE: "phase-production-build",
        LOCAL_REVIEW_DRAFTS: "true",
      }),
    ).toBe(false);

    expect(
      isLocalDraftReviewEnabled({
        NODE_ENV: "production",
        LOCAL_REVIEW_DRAFTS: "true",
        VERCEL_ENV: "production",
      }),
    ).toBe(false);

    expect(
      isLocalDraftReviewEnabled({
        NODE_ENV: "development",
        LOCAL_REVIEW_DRAFTS: "true",
        VERCEL_ENV: "preview",
      }),
    ).toBe(false);

    expect(
      isLocalDraftReviewEnabled({
        LOCAL_REVIEW_DRAFTS: "true",
      }),
    ).toBe(false);

    const raw = loadCanonicalContent();
    const draftRaw = {
      ...raw,
      profile: { ...raw.profile, visibility: "draft" as const, reviewedAt: null },
      projects: raw.projects.map((p) => ({
        ...p,
        visibility: "draft" as const,
        reviewedAt: null,
      })),
    };
    const forcedProd = getPortfolioForPage(draftRaw, {
      NODE_ENV: "production",
      LOCAL_REVIEW_DRAFTS: "true",
    });
    expect(forcedProd.isDraftPreview).toBe(false);
    expect(forcedProd.profile).toBeNull();
    expect(forcedProd.projects).toEqual([]);
  });

  it("strips sourceIds and reviewedAt even in local draft preview projection", () => {
    const raw = loadCanonicalContent();
    const preview = getPortfolioForPage(raw, {
      NODE_ENV: "development",
      LOCAL_REVIEW_DRAFTS: "true",
    });

    expect(preview.isDraftPreview).toBe(true);
    expect(preview.projects).toHaveLength(6);
    expect(preview.projects.find((p) => p.slug === "opsflow")?.videos).toHaveLength(
      1,
    );
    expect(preview.projects.find((p) => p.slug === "trackify")?.videos).toHaveLength(
      1,
    );

    const serialized = JSON.stringify(preview);
    expect(serialized).not.toContain("sourceIds");
    expect(serialized).not.toContain("reviewedAt");
    expect(serialized).not.toContain('"S01"');
    expect(serialized).not.toContain('"S05"');
    expect(serialized).not.toMatch(/owner-reported|owner-listed/i);
  });

  it("rejects duplicate slugs, missing reviewedAt on public items, invalid phone, and unsafe URLs", () => {
    const raw = loadCanonicalContent();
    const validProject = raw.projects[0];

    expect(() =>
      ProjectsCollectionSchema.parse([validProject, validProject]),
    ).toThrow(/Duplicate project slug/i);

    expect(() =>
      ProjectsCollectionSchema.parse([
        {
          ...validProject,
          visibility: "public",
          reviewedAt: null,
        },
      ]),
    ).toThrow(/reviewedAt/i);

    expect(() =>
      ProfileSchema.parse({
        ...raw.profile,
        phone: "not-a-phone",
      }),
    ).toThrow();

    expect(() =>
      SafeExternalUrlSchema.parse("javascript:alert(1)"),
    ).toThrow();
    expect(() =>
      SafeExternalUrlSchema.parse("http://insecure.example.com"),
    ).toThrow();
  });

  it("detects secret tokens and raw internal document filenames", () => {
    expect(containsSensitiveLeak("sk-proj-1234567890abcdef")).toBe(true);
    expect(containsSensitiveLeak("See Progress Report(3).pdf")).toBe(true);
    expect(containsSensitiveLeak("Alaa_Eldeen_Taha_AI_Engineer_CV_V3.docx")).toBe(
      true,
    );
    expect(containsSensitiveLeak("Owner-reported linear clearance")).toBe(false);
  });

  it("builds citation-anchored documents with industries, certificates, and caveats intact for approved records", () => {
    const raw = loadCanonicalContent();
    const approvedRaw = {
      ...raw,
      profile: {
        ...raw.profile,
        visibility: "public" as const,
        reviewedAt: REVIEWED_ISO,
        capabilities: raw.profile.capabilities.map((c) => ({
          ...c,
          visibility: "public" as const,
          reviewedAt: REVIEWED_ISO,
        })),
        evidenceStrip: raw.profile.evidenceStrip.map((m) => ({
          ...m,
          visibility: "public" as const,
          reviewedAt: REVIEWED_ISO,
        })),
        industries: raw.profile.industries.map((ind) => ({
          ...ind,
          visibility: "public" as const,
          reviewedAt: REVIEWED_ISO,
        })),
      },
      projects: raw.projects.map((p, index) =>
        index === 0 || index === 4
          ? {
              ...p,
              visibility: "public" as const,
              reviewedAt: REVIEWED_ISO,
              metrics: p.metrics.map((m) => ({
                ...m,
                visibility: "public" as const,
                reviewedAt: REVIEWED_ISO,
              })),
            }
          : {
              ...p,
              visibility: "draft" as const,
              reviewedAt: null,
            },
      ),
    };

    const pub = getPublicPortfolio(approvedRaw);
    expect(pub.projects.map((p) => p.slug)).toEqual(["parkexchange", "opsflow"]);

    const docs = buildPublicDocuments(pub);
    const manifest = getValidAnchorManifest(pub);
    const resultsDoc = docs.find(
      (d) => d.sourceId === "project:parkexchange:results",
    );
    const profileDoc = docs.find((d) => d.sourceId === "profile:about");

    expect(resultsDoc?.text).toContain("93%+");
    expect(resultsDoc?.text).toContain("not area in m²");
    expect(resultsDoc?.text).not.toMatch(/owner-reported|owner-listed/i);
    expect(profileDoc?.text).toContain("Automotive & Car Sales");
    expect(manifest.has("/projects/opsflow#walkthrough")).toBe(true);
    expect(manifest.has("/experience#education-training")).toBe(false);
    expect(manifest.has("/ask")).toBe(false);

    for (const doc of docs) {
      expect(manifest.has(doc.route)).toBe(true);
    }
  });
});
