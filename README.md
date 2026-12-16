# Alaa Eldeen Ahmed Taha — AI Automation Engineer Portfolio

Engineering-first personal portfolio and grounded Portfolio Intelligence Assistant built with Next.js App Router, TypeScript, and Tailwind CSS v4.

> **Project Status:** Phase 1 (Foundation) in progress. Static scaffold only — public content, assets, and live AI integration are implemented in subsequent phases per [`docs/master-spec.md`](docs/master-spec.md).

## Tech Stack (Phase 1)

- **Runtime:** Node.js 22 LTS (`.nvmrc`)
- **Framework:** Next.js 16 (App Router), React 19, TypeScript (`strict`)
- **Styling:** Tailwind CSS v4 + CSS design tokens
- **Validation & Icons:** Zod, Lucide React
- **Testing:** Vitest (unit tests)

## Prerequisites

- Node.js `>= 20.9.0` (Node 22 LTS recommended; verified on `v22.17.0`)
- npm `10.x`
- Git

## Local Development

1. Copy `.env.example` to `.env.local` (leave AI variables empty; `AI_MODE=disabled` by default):

   ```powershell
   Copy-Item .env.example .env.local
   ```

2. Install dependencies:

   ```powershell
   npm ci
   ```

3. Start the development server:

   ```powershell
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Verification Commands

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

## Repository Documentation

- [`docs/master-spec.md`](docs/master-spec.md) — Authoritative 1,133-line project specification (keep repository private until sanitized).
- [`docs/decisions.md`](docs/decisions.md) — Architecture decisions, dependency versions, and Phase-by-Phase deviations.
