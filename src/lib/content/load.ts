import educationJson from "@/content/education.json";
import experienceJson from "@/content/experience.json";
import profileJson from "@/content/profile.json";
import projectsJson from "@/content/projects.json";
import skillsJson from "@/content/skills.json";
import {
  EducationSchema,
  ExperienceCollectionSchema,
  ProfileSchema,
  ProjectsCollectionSchema,
  SkillsSchema,
  type EducationRecord,
  type ExperienceRecord,
  type ProfileRecord,
  type ProjectRecord,
  type SkillsRecord,
} from "./schemas";

export interface RawCanonicalContent {
  profile: ProfileRecord;
  experience: ExperienceRecord[];
  projects: ProjectRecord[];
  education: EducationRecord;
  skills: SkillsRecord;
}

/**
 * Loads and runtime-validates all canonical JSON files.
 * Internal governance fields (`visibility`, `reviewedAt`, `sourceIds`) remain intact
 * here and MUST NEVER be passed directly to client components or public APIs.
 */
export function loadCanonicalContent(): RawCanonicalContent {
  return {
    profile: ProfileSchema.parse(profileJson),
    experience: ExperienceCollectionSchema.parse(experienceJson),
    projects: ProjectsCollectionSchema.parse(projectsJson),
    education: EducationSchema.parse(educationJson),
    skills: SkillsSchema.parse(skillsJson),
  };
}
