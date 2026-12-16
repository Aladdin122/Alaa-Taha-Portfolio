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
