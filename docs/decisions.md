# Architecture & Implementation Decisions

> Living decision log for `alaa-portfolio`. Records actual dependency versions, architectural trade-offs, and any deviations from [`docs/master-spec.md`](master-spec.md).

---

## Phase 1 — Foundation

### Verified Environment & Installed Versions
- **Node.js:** `v22.17.0` (`.nvmrc` pinned to `22`)
- **npm:** `10.9.2`
- **Git:** `2.52.0.windows.1`
- **Runtime Dependencies:**
  - `next`: `16.5.2`
  - `react`: `19.3.1`
  - `react-dom`: `19.3.1`
  - `lucide-react`: `^1.92.0`
  - `zod`: `^4.6.7`
- **Dev Dependencies:**
  - `@tailwindcss/turbopack`: `4.3.3`
  - `tailwindcss`: `4.3.3`
  - `@types/node`: `^22.20.8`
  - `@types/react`: `^19`
  - `@types/react-dom`: `^19`
  - `eslint`: `^10`
  - `eslint-config-next`: `16.5.2`
  - `typescript`: `^5`
  - `tsx`: `^4.23.16`
  - `vitest`: `^5.1.2`

### Decisions & Deviations

1. **Repository & Spec Placement (Owner Decision):**
   - Scaffolded inside `C:\Users\Lenovo\Downloads\My Portfolio\alaa-portfolio` with local Git initialized (`master`/`main` kept private).
   - Preserved the full 1,133-line specification verbatim at `docs/master-spec.md` and created a clean developer `README.md` at the repo root.

2. **Phase-Scoped Dependency Installation:**
   - Added `@playwright/test` and `@axe-core/playwright` (with Chromium binary) at the end of Phase 1 per owner authorization for automated Phase 1 browser verification (`tests/e2e/foundation.spec.ts`). AI/DB/Redis SDKs (`openai`, `@supabase/supabase-js`, `@upstash/redis`, `@upstash/ratelimit`, `server-only`) remain deferred until Phase 4–5 per §8.
   - Upgraded `@types/node` from scaffold default `^20` to `^22.20.8` to match Node 22 LTS and satisfy `vitest@5.1.2` peer dependency constraints without `--legacy-peer-deps`.
   - `package.json` scripts in Phase 1 include backed, runnable commands (`dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:watch`, `test:e2e`). Content, ingestion, and evaluation scripts will be added in Phases 2–6 as their scripts exist.

3. **System Font Stacks Instead of `next/font/google`:**
   - Replaced the `create-next-app` `next/font/google` (`Geist` / `Geist_Mono`) import with Inter/system sans and Geist Mono/system monospace CSS stacks in `src/app/globals.css`.
   - **Rationale:** Per §4.1, avoids remote Google Font downloads during offline/CI builds and avoids bundling unverified font files.

4. **Disable `cacheComponents` & `partialPrefetching` Defaults in `next.config.ts`:**
   - `create-next-app@16.5.2` enabled `cacheComponents: true` and `partialPrefetching: true` by default, which caused `new Date().getFullYear()` in `Footer` to fail prerendering and forced `/api/health` toward static prerendering unless `connection()` is awaited.
   - **Rationale:** Removing `cacheComponents` / `partialPrefetching` preserves standard Next.js App Router semantics required by §3 and §13 (`export const dynamic = "force-dynamic"` on `/api/health`, `export const runtime = "nodejs"` and `export const maxDuration = 30` on `/api/chat` in Phase 5, and pure static prerendering for content pages).

5. **Theme Initialization & Hydration Safety:**
   - Default theme is `dark` (`data-theme="dark"` on `<html>`). A minimal inline script in `<head>` reads `localStorage` before first paint to prevent light/dark flash, paired with `useSyncExternalStore` in `ThemeToggle` for hydration-safe client state synchronization without React 19 `setState`-in-effect warnings.
   - **CSP Note:** Strict CSP header enforcement (including hashing or noncing the inline theme initialization script) is deferred to Phase 3 after hydration/theme compatibility is tested in browser E2E.

6. **Vitest ESM Config (`vitest.config.mts`):**
   - Used `.mts` with `import.meta.dirname` to avoid Vite native loader CommonJS deprecation warnings.

---

## Phase 2 — Content & UI

### Decisions & Trade-offs

1. **Canonical Draft Governance & Local Draft-Preview Gate (`LOCAL_REVIEW_DRAFTS`):**
   - All canonical records in `src/content/*.json` start as `visibility: "draft"` with `reviewedAt: null` per §5 until Phase 3 owner approval.
   - `getPublicPortfolio()` and `buildPublicDocuments()` strictly filter `visibility === "public"` and strip `sourceIds`, `reviewedAt`, and `visibility`, ensuring zero unapproved records appear in default production builds (`npm run build`), sitemaps, client bundles, or RAG documents.
   - Added `isLocalDraftReviewEnabled()` (`LOCAL_REVIEW_DRAFTS === "true"` and `VERCEL_ENV !== "production"`) so local visual review renders all six case studies with a visible `DraftBanner` while keeping `sourceIds`/`reviewedAt` stripped and failing closed in production.

2. **Sanitized Placeholders for Unapproved Client Disclosures:**
   - Per §2.2 and §5, sensitive or unapproved client names (institutional maritime client in Technology Trade, client name in OpsFlow, target booking system name in Trackify) and unconfirmed optional metrics (Edu-Zone instructor percentages, ParkExchange 2-week / 10+ user notes) are omitted or kept generic in draft seed copy until Phase 3 sign-off.
   - `cvPath` remains `null` so no CV download button renders until an approved public-safe PDF is supplied.

3. **Zero-Runtime SVG Architecture Diagrams:**
   - Implemented bespoke, theme-token-driven SVG flow diagrams (`src/components/projects/ArchitectureDiagram.tsx`) paired with accessible `<figcaption>` ordered text steps instead of shipping a client-side Mermaid JS runtime (per §4.3 & §18).

4. **Defense-in-Depth Leak Detection (`containsSensitiveLeak`):**
   - Runtime Zod schemas and `getPublicPortfolio()` assert that API key prefixes, `.env.local`, and internal source document filenames (`CV_V3.docx`, `Progress Report(3).pdf`, internal README filenames) cannot pass schema validation or public serialization.

---

## Phase 2.1 — Premium UI/UX Refinement

### Proposed Visual & Frontend Architecture
1. **Hero & Interactive System Visualization (`Hero.tsx`, `HeroSystemCanvas.tsx`):**
   - Asymmetric 7/5 hero composition pairing editorial typography and primary CTAs with an interactive, keyboard-accessible conceptual architecture topology (four selectable system nodes showing data flow from intake to verification/delivery).
   - Added optional `portraitPath: string | null` (`null` until owner provides an approved photo) to `ProfileSchema` and `profile.json`, reserving a structured editorial identity slot without generating a fictional portrait.
2. **Concise Evidence Strip (`MetricStrip.tsx`):**
   - Simplified homepage display copy (`93%+`, `$3K+`, `250+`, `4/4`) while preserving full factual `qualification` strings in canonical JSON, `buildPublicDocuments()`, and case-study `#results` / `#limitations` sections.
3. **Asymmetric Project Showcase & Conceptual Artwork (`ProjectExplorer.tsx`, `ProjectCard.tsx`, `ProjectArtwork.tsx`):**
   - Replaced uniform 3-column text cards with a 12-column editorial bento rhythm (`7/5`, `5/7`, `6/6` on desktop) and bespoke SVG conceptual previews per project explicitly labeled `Conceptual Preview` so they are never mistaken for real screenshots.
4. **Editorial Capabilities & Vertical Career Timeline (`Capabilities.tsx`, `ExperiencePreview.tsx`):**
   - Replaced boxed capability cards with a 5/7 editorial narrative + hairline-separated list; replaced boxed experience cards with a vertical career timeline emphasizing current engineering/consulting/leadership roles and keeping earlier commercial/instructional roles secondary.
5. **Logo-Enhanced Toolkit & Closing Contact (`ToolkitSummary.tsx`, `TechLogos.tsx`):**
   - Organized technologies by domain with inline monochrome SVG marks (`aria-hidden="true"`) and clear distinction between case-study-proven and listed skills, paired with a streamlined Education summary and dedicated closing Contact block.
6. **Lightweight Motion & Theme Transition (`Reveal.tsx`, `globals.css`):**
   - IntersectionObserver-based CSS scroll reveal and unified `color`/`background-color` transitions, automatically bypassed under `prefers-reduced-motion: reduce` with zero external animation dependencies.

---

## Phase 2.2 — Final Visual Identity & Content Refinement

### Brand Identity & Asset Decisions
1. **Scalable AT Monogram (`AtLogo.tsx`, `src/app/icon.svg`, `public/icons/`):**
   - Recreated the approved AT monogram from `Alaa Eldeen Taha Tech Branding Board.png` as a clean vector SVG (`viewBox="0 0 120 84"`), providing theme-reactive CSS variable styling (`var(--text)` / `var(--accent)`), explicit `at-mark-dark.svg` and `at-mark-light.svg` files, compact navbar mark, and `icon.svg` favicon.
2. **Pending Owner Assets & Verification Flags:**
   - **Loom Walkthroughs (`OpsFlow`, `Trackify`):** Added the two owner-provided Loom URLs into `projects.json` (`videos[]`) rendered behind an on-demand `"Watch Demo"` link card (`#walkthrough`) without auto-loading third-party iframes (preserving CSP and privacy): `OpsFlow` (`https://www.loom.com/share/1e7ceb40204b40b6b2086c95da203930`) and `Trackify` (`https://www.loom.com/share/9b658f77956c41ba998f4bd40f53f393`). Both videos must be reviewed for confidential client data before Phase 3 approval.
   - **365 Data Science Verification Links:** Confirmed HTTP `200` for both course pages and both certificate URLs (`CC-6F534D5339`, `CC-9485616DAE`).
   - **Organization Logo Strip (`education.json`):** Downloaded and stored local official logos for `365 Data Science` (`/icons/orgs/365datascience.svg`), `Sprints` (`/icons/orgs/sprints.svg`), `Huawei` (`/icons/orgs/huawei.png`), `Udacity` (`/icons/orgs/udacity.svg`), and `British University in Egypt (BUE)` (`/icons/orgs/bue.png`). For `International Accreditation Organization (IAO)`, `EYouth`, and `IT Gate Academy`, automated official SVG/PNG retrieval failed (`IAO` SPA markup, `EYouth` 308 redirect, `IT Gate Academy` 403), so `logoPath` remains `null` and clean typographic labels render without fabricated logos.
   - **Technical Skills Logos (`public/icons/tech/`):** Stored 29 official Simple Icons SVG brand marks locally and rendered them via CSS `mask-image` at 40–44px for crisp dark/light theme compatibility; concepts without official brand marks (`SAM 3`, `LLMs`, `Structured Outputs`, `Agentic AI`, `REST APIs`, `Authentication`, `RBAC`, `RunPod`, `Vapi`, `GoHighLevel`, `Webhooks`, `CI/CD`, `node-cron`) render as neutral text labels.
   - **Experience Page & Ownership Labels:** Removed the Education section from `/experience` (kept Education & Credentials on `/#credentials` and in canonical `education.json`), converted the homepage Education card to static non-clickable presentation, updated courses copy to `Completed professional training...`, centered the 4 Impact Metrics without icons, and removed visitor-facing `"owner-reported"` / `"owner-listed"` editorial labels while keeping internal `sourceIds` provenance and factual caveats intact.
   - **Supplied & Integrated Assets:** Owner-approved AT branding board (`Alaa Eldeen Taha Tech Branding Board.png`) used to verify `AtLogo.tsx` & `icon.svg`; owner-supplied professional portrait integrated at `public/images/alaa-portrait.jpg` (`portraitPath` in `profile.json`, still gated behind `visibility: "draft"` until Phase 3 approval).
   - **Pending Assets:** Sanitized CV PDF (`cvPath: null`), real project screenshots (`screenshotPath: null`), additional certificate images, organization brand logos (`logoPath: null`), and previous Canva portfolio screenshots remain omitted without fabrication.

### Schema & Content Governance Extensions
- Extended `ProfileSchema` (`positioningStatement`, optional `phone`, `industries[6]`), `ProjectSchema` (`problemHighlight`, `contributionSummary`, `screenshotPath`, `videos[]`), `EducationSchema` (`featuredOnHome`, `courseUrl`, `certificateUrl`, `certificateId`, `organizations[8]`), and `SkillsSchema` (`projects[]`).
- Preserved strict `visibility: "draft"` across all records—meaning `+20 109 619 3388`, Loom links, and all content remain strictly excluded from `getPublicPortfolio()`, `buildPublicDocuments()`, and default production builds until Phase 3 sign-off.

### Future AI Assistant Backlog (Phase 4–5 — Not Implemented in Phase 2.2)
- Floating unobtrusive `"Ask AI"` launcher accessible from every page + standalone `/ask` page.
- Six recruiter-oriented suggested questions (`What AI systems has Alaa built?`, `What is his production engineering experience?`, `How did he build ParkExchange?`, `What technologies does he specialize in?`, `What industries has he worked with?`, `What business outcomes has he achieved?`).
- Bilingual English and Arabic support, grounded structured claims with citation links back to approved project/experience anchors, Upstash Redis rate limiting, and E1/E2 evaluation gates per `docs/master-spec.md`.
