import { z } from "zod";

export const VisibilitySchema = z.enum(["draft", "public"]);
export type Visibility = z.infer<typeof VisibilitySchema>;

export const CategorySchema = z.enum(["ai", "software", "automation"]);
export type Category = z.infer<typeof CategorySchema>;

export const EvidenceTypeSchema = z.enum([
  "owner-reported",
  "client-reported",
  "development-report",
  "repository",
]);
export type EvidenceType = z.infer<typeof EvidenceTypeSchema>;

export const SectionIdSchema = z.enum([
  "overview",
  "problem",
  "solution",
  "architecture",
  "implementation",
  "results",
  "limitations",
  "evidence",
]);
export type SectionId = z.infer<typeof SectionIdSchema>;

export const DiagramIdSchema = z.enum([
  "parkexchange",
  "adflow",
  "callflow",
  "wheelmate",
  "opsflow",
  "trackify",
]);
export type DiagramId = z.infer<typeof DiagramIdSchema>;

export const IndustryIconSchema = z.enum([
  "nutrition",
  "utilities",
  "automotive",
  "insulation",
  "real-estate",
  "healthcare",
]);
export type IndustryIcon = z.infer<typeof IndustryIconSchema>;

const FORBIDDEN_PUBLIC_PATTERNS: readonly RegExp[] = [
  /\bsk-[A-Za-z0-9_-]{12,}\b/,
  /SUPABASE_SERVICE_ROLE_KEY/i,
  /OPENAI_API_KEY/i,
  /UPSTASH_REDIS_REST_TOKEN/i,
  /RATE_LIMIT_HASH_SECRET/i,
  /\.env\.local\b/i,
  /CV_V3\.docx/i,
  /Progress Report\(3\)\.pdf/i,
  /README\s*\(3\)\(1\)\.md/i,
  /README\(20261215-220448\)\.md/i,
];

/**
 * Validates that a string contains no secret tokens, internal source filenames,
 * or private environment markers.
 */
export function containsSensitiveLeak(value: string): boolean {
  return FORBIDDEN_PUBLIC_PATTERNS.some((pattern) => pattern.test(value));
}

const SafeTextSchema = z
  .string()
  .trim()
  .min(1)
  .refine((val) => !containsSensitiveLeak(val), {
    message: "Text contains forbidden secret or internal source reference",
  });

export const SafeExternalUrlSchema = z
  .string()
  .trim()
  .url()
  .refine(
    (url) => url.startsWith("https://") || url.startsWith("mailto:"),
    {
      message: "External URLs must use https:// or mailto:",
    },
  )
  .refine((url) => !containsSensitiveLeak(url), {
    message: "URL contains forbidden internal or sensitive token pattern",
  });

export const SafeRelativeRouteSchema = z
  .string()
  .trim()
  .refine((route) => route.startsWith("/") && !route.startsWith("//"), {
    message: "Relative route must start with a single '/'",
  });

const GovernanceFields = {
  visibility: VisibilitySchema,
  reviewedAt: z.string().datetime().nullable(),
  sourceIds: z.array(z.string().trim().min(1)).min(1),
};

function enforceReviewTimestamp<
  T extends { visibility: Visibility; reviewedAt: string | null },
>(data: T, ctx: z.RefinementCtx) {
  if (data.visibility === "public" && !data.reviewedAt) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["reviewedAt"],
      message: "Public records must have a non-null reviewedAt ISO timestamp",
    });
  }
}

export const MetricSchema = z
  .object({
    id: z.string().trim().min(1),
    display: SafeTextSchema,
    label: SafeTextSchema,
    qualification: SafeTextSchema,
    evidenceType: EvidenceTypeSchema,
    linkedProjectSlug: z.string().trim().min(1).optional(),
    ...GovernanceFields,
  })
  .strict()
  .superRefine(enforceReviewTimestamp);
export type MetricRecord = z.infer<typeof MetricSchema>;

export const SectionSchema = z
  .object({
    id: SectionIdSchema,
    title: SafeTextSchema,
    paragraphs: z.array(SafeTextSchema).min(1),
  })
  .strict();
export type ProjectSection = z.infer<typeof SectionSchema>;

export const PublicLinkSchema = z
  .object({
    label: SafeTextSchema,
    url: SafeExternalUrlSchema,
    type: z.enum(["repository", "demo", "video", "credential"]),
  })
  .strict();
export type PublicLink = z.infer<typeof PublicLinkSchema>;

export const VideoWalkthroughSchema = z
  .object({
    id: z.string().trim().min(1),
    title: SafeTextSchema,
    url: SafeExternalUrlSchema,
    provider: z.enum(["loom"]),
    note: SafeTextSchema.optional(),
  })
  .strict();
export type VideoWalkthrough = z.infer<typeof VideoWalkthroughSchema>;

const REQUIRED_SECTION_ORDER: readonly SectionId[] = [
  "overview",
  "problem",
  "solution",
  "architecture",
  "implementation",
  "results",
  "limitations",
  "evidence",
];

export const ProjectSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: SafeTextSchema,
    publicTitle: SafeTextSchema.optional(),
    summary: SafeTextSchema,
    problemHighlight: SafeTextSchema,
    contributionSummary: SafeTextSchema,
    categories: z.array(CategorySchema).min(1),
    featured: z.boolean(),
    order: z.number().int().positive(),
    status: SafeTextSchema,
    role: SafeTextSchema,
    context: SafeTextSchema,
    stack: z.array(SafeTextSchema).min(1),
    diagramId: DiagramIdSchema,
    diagramSteps: z.array(SafeTextSchema).min(2),
    screenshotPath: SafeRelativeRouteSchema.nullable().optional(),
    sections: z.array(SectionSchema).length(REQUIRED_SECTION_ORDER.length),
    metrics: z.array(MetricSchema),
    links: z.array(PublicLinkSchema),
    videos: z.array(VideoWalkthroughSchema).default([]),
    ...GovernanceFields,
  })
  .strict()
  .superRefine((project, ctx) => {
    enforceReviewTimestamp(project, ctx);

    const seenSections = new Set<string>();
    for (const section of project.sections) {
      if (seenSections.has(section.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["sections"],
          message: `Duplicate section id '${section.id}' in project '${project.slug}'`,
        });
      }
      seenSections.add(section.id);
    }

    for (const requiredId of REQUIRED_SECTION_ORDER) {
      if (!seenSections.has(requiredId)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["sections"],
          message: `Missing required section '${requiredId}' in project '${project.slug}'`,
        });
      }
    }
  });
export type ProjectRecord = z.infer<typeof ProjectSchema>;

export const ProjectsCollectionSchema = z
  .array(ProjectSchema)
  .min(1)
  .superRefine((projects, ctx) => {
    const slugs = new Set<string>();
    const orders = new Set<number>();
    for (const project of projects) {
      if (slugs.has(project.slug)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Duplicate project slug '${project.slug}'`,
        });
      }
      slugs.add(project.slug);

      if (orders.has(project.order)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Duplicate project order '${project.order}'`,
        });
      }
      orders.add(project.order);
    }
  });

export const CapabilitySchema = z
  .object({
    id: z.string().trim().min(1),
    title: SafeTextSchema,
    description: SafeTextSchema,
    ...GovernanceFields,
  })
  .strict()
  .superRefine(enforceReviewTimestamp);
export type CapabilityRecord = z.infer<typeof CapabilitySchema>;

export const IndustryItemSchema = z
  .object({
    id: z.string().trim().min(1),
    name: SafeTextSchema,
    icon: IndustryIconSchema,
    ...GovernanceFields,
  })
  .strict()
  .superRefine(enforceReviewTimestamp);
export type IndustryRecord = z.infer<typeof IndustryItemSchema>;

export const ProfileSchema = z
  .object({
    name: SafeTextSchema,
    shortName: SafeTextSchema,
    title: SafeTextSchema,
    eyebrow: SafeTextSchema,
    positioningStatement: SafeTextSchema,
    heroSummary: SafeTextSchema,
    aboutParagraph: SafeTextSchema,
    location: SafeTextSchema,
    email: z.string().trim().email(),
    phone: z
      .string()
      .trim()
      .regex(/^\+[0-9\s-]{8,20}$/, "Phone must be in international +CC format")
      .optional(),
    linkedinUrl: SafeExternalUrlSchema,
    githubUrl: SafeExternalUrlSchema,
    cvPath: SafeRelativeRouteSchema.nullable(),
    portraitPath: SafeRelativeRouteSchema.nullable().optional(),
    capabilities: z.array(CapabilitySchema).length(4),
    evidenceStrip: z.array(MetricSchema).length(4),
    industries: z.array(IndustryItemSchema).length(6),
    ...GovernanceFields,
  })
  .strict()
  .superRefine(enforceReviewTimestamp);
export type ProfileRecord = z.infer<typeof ProfileSchema>;

export const ExperienceItemSchema = z
  .object({
    id: z
      .string()
      .trim()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    company: SafeTextSchema,
    role: SafeTextSchema,
    location: SafeTextSchema,
    workType: SafeTextSchema,
    period: SafeTextSchema,
    featuredOnHome: z.boolean(),
    bullets: z.array(SafeTextSchema).min(1),
    associatedProjects: z.array(SafeTextSchema),
    note: SafeTextSchema.optional(),
    ...GovernanceFields,
  })
  .strict()
  .superRefine(enforceReviewTimestamp);
export type ExperienceRecord = z.infer<typeof ExperienceItemSchema>;

export const ExperienceCollectionSchema = z
  .array(ExperienceItemSchema)
  .min(1)
  .superRefine((items, ctx) => {
    const ids = new Set<string>();
    for (const item of items) {
      if (ids.has(item.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Duplicate experience anchor id '${item.id}'`,
        });
      }
      ids.add(item.id);
    }
  });

export const TrainingItemSchema = z
  .object({
    id: z.string().trim().min(1),
    label: SafeTextSchema,
    provider: SafeTextSchema,
    category: SafeTextSchema,
    featuredOnHome: z.boolean().default(false),
    courseUrl: SafeExternalUrlSchema.optional(),
    certificateUrl: SafeExternalUrlSchema.optional(),
    certificateId: SafeTextSchema.optional(),
    ...GovernanceFields,
  })
  .strict()
  .superRefine(enforceReviewTimestamp);

export const LanguageItemSchema = z
  .object({
    id: z.string().trim().min(1),
    language: SafeTextSchema,
    proficiency: SafeTextSchema,
    ...GovernanceFields,
  })
  .strict()
  .superRefine(enforceReviewTimestamp);

export const OrganizationItemSchema = z
  .object({
    id: z.string().trim().min(1),
    name: SafeTextSchema,
    shortMark: SafeTextSchema,
    role: z.enum(["course-provider", "accreditation-body"]),
    logoPath: SafeRelativeRouteSchema.nullable().optional(),
    ...GovernanceFields,
  })
  .strict()
  .superRefine(enforceReviewTimestamp);

export const EducationSchema = z
  .object({
    degree: z
      .object({
        title: SafeTextSchema,
        institution: SafeTextSchema,
        location: SafeTextSchema,
        graduated: SafeTextSchema,
        note: SafeTextSchema,
        ...GovernanceFields,
      })
      .strict()
      .superRefine(enforceReviewTimestamp),
    languages: z.array(LanguageItemSchema).min(1),
    trainings: z.array(TrainingItemSchema).min(1),
    organizations: z.array(OrganizationItemSchema).length(8),
  })
  .strict();
export type EducationRecord = z.infer<typeof EducationSchema>;

export const SkillItemSchema = z
  .object({
    name: SafeTextSchema,
    usage: z.enum(["used-in-case-study", "listed-skill"]),
    projects: z.array(SafeTextSchema).default([]),
    ...GovernanceFields,
  })
  .strict()
  .superRefine(enforceReviewTimestamp);

export const SkillGroupSchema = z
  .object({
    id: z.string().trim().min(1),
    label: SafeTextSchema,
    items: z.array(SkillItemSchema).min(1),
    ...GovernanceFields,
  })
  .strict()
  .superRefine(enforceReviewTimestamp);

export const SkillsSchema = z
  .object({
    groups: z.array(SkillGroupSchema).min(1),
  })
  .strict();
export type SkillsRecord = z.infer<typeof SkillsSchema>;
