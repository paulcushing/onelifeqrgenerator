# AGENTS.md

Agent guidance for this repository.

## 1) Project Snapshot

- App type: Next.js QR code generator.
- UI: Tailwind CSS v4.
- Output: downloadable QR images (`.png` and `.jpg`) with centered OneLife logo.
- Input: user-provided URL whose domain must match JSON allowlist settings.
- Deployment target: Vercel.

## 2) Repo Reality Check

- This repo currently has no source files committed.
- No Cursor/Copilot rule files were found at:
  - `.cursor/rules/`
  - `.cursorrules`
  - `.github/copilot-instructions.md`
- If any are later added, treat them as higher-priority local policy and update this document.

## 3) Expected Stack

- Framework: Next.js (App Router) + TypeScript.
- Styling: Tailwind CSS v4.
- Runtime: Node.js 20+.
- Package manager: prefer npm (`package-lock.json`) unless repo lockfile dictates otherwise.
- Testing: prefer Vitest + Testing Library.

## 4) Setup Commands

Use one package manager consistently.

### Install

- `npm install` (preferred)
- fallback: `pnpm install`

### Local Dev

- `npm run dev` (preferred)
- fallback: `pnpm dev`

### Production Build + Serve

- `npm run build && npm run start` (preferred)
- fallback: `pnpm build && pnpm start`

## 5) Build/Lint/Test Commands (Required)

Prefer package scripts first.

### Build

- `npm run build` (preferred)
- fallback: `pnpm build`
- fallback: `next build`

### Lint

- `npm run lint` (preferred)
- fallback: `pnpm lint`
- fallback: `next lint`

### Typecheck

- `npm run typecheck` (preferred)
- fallback: `pnpm typecheck`
- fallback: `tsc --noEmit`

### Full Test Run

- `npm test` (preferred)
- fallback: `pnpm test`
- fallback (Vitest): `vitest run`
- fallback (Jest): `jest --runInBand`

### Single Test File (Important)

- Vitest script (npm): `npm test -- src/path/to/file.test.ts`
- Vitest script (pnpm): `pnpm test -- src/path/to/file.test.ts`
- Vitest direct: `vitest run src/path/to/file.test.ts`
- Jest script (npm): `npm test -- src/path/to/file.test.ts -i`
- Jest script (pnpm): `pnpm test -- src/path/to/file.test.ts -i`
- Jest direct: `jest src/path/to/file.test.ts --runInBand`

### Single Test by Name

- Vitest npm: `npm test -- -t "test name"`
- Vitest pnpm: `pnpm test -- -t "test name"`
- Jest npm: `npm test -- -t "test name"`
- Jest pnpm: `pnpm test -- -t "test name"`

### Watch Mode

- `npm run test:watch` (preferred)
- fallback: `pnpm test:watch`
- fallback: `vitest`

## 6) Vercel Commands

- `vercel` (preview deploy)
- `vercel --prod` (production deploy)
- `vercel env pull .env.local` (sync env vars)

## 7) Directory + Architecture Conventions

- Keep routes/UI in `src/app/**` and reusable components in `src/components/**`.
- Keep QR business logic in `src/lib/qr/**`.
- Keep domain allowlist/settings in `src/config/allowed-domains.json` (or typed equivalent).
- Keep logo overlay/export logic in pure utility modules.
- Avoid mixing UI with image-processing logic.

## 8) Code Style (TypeScript + Next.js)

### Formatting

- Use Prettier defaults unless repo config overrides.
- Use 2-space indentation.
- Prefer single quotes where formatter allows.
- Run formatter/linter after edits.

### Imports

- Order imports: built-in -> third-party -> internal aliases -> relative.
- Keep one blank line between import groups.
- Prefer alias imports (for example `@/lib/...`) over long relative chains.
- Remove unused imports and dead exports.

### Types

- Use strict TypeScript (`strict: true`).
- Prefer explicit return types for exported functions.
- Use `type` for unions/object aliases; `interface` for extensible contracts.
- Avoid `any`; use `unknown` + narrowing.
- Validate external config (for example with Zod).

### Naming

- Components: `PascalCase` (example: `QrDownloadCard`).
- Hooks: `camelCase` with `use` prefix (`useQrGenerator`).
- Functions/vars: `camelCase`.
- Constants: `UPPER_SNAKE_CASE` for true constants.
- Files: `kebab-case.ts(x)` except Next route files (`page.tsx`, `layout.tsx`, `route.ts`).

### React/Next Patterns

- Prefer Server Components by default.
- Add `'use client'` only when browser APIs/interactivity are needed.
- Keep client components focused and small.
- Keep expensive transformations outside render paths; memoize when needed.

## 9) Tailwind v4 Guidelines

- Use utilities + design tokens; avoid ad hoc inline styles.
- Define reusable semantic tokens via CSS variables where repeated.
- Keep class lists readable; extract repeated patterns.
- Build mobile-first and verify responsive behavior.
- Ensure contrast and visible focus states.

## 10) Error Handling + Validation

- Validate all user input URLs before QR generation.
- Enforce allowlist checks before render/download.
- Fail with typed errors and user-safe messages.
- Never expose stack traces/internal details to users.
- Log operational errors with context, never secrets.

## 11) QR Domain Rules

- Only allow URLs from approved settings.
- Reject malformed URLs and disallowed hosts/paths.
- Keep logo overlay centered and sized for scan reliability.
- Preserve QR quiet zone/padding.
- Validate output dimensions and mime types for PNG/JPG.

## 12) Testing Guidelines

- Unit test URL validation, allowlist checks, and QR options builders.
- Component test flow: choose preset URL -> generate -> download PNG/JPG.
- Include negative tests for disallowed/malformed URLs.
- Keep tests deterministic (mock time/random where needed).
- For bug fixes, add/update at least one regression test.

## 13) Security + Config

- Keep secrets in `.env.local`; never commit credentials.
- Validate required env vars at startup.
- Do not fetch arbitrary remote logos at runtime unless explicitly allowed.
- Pin dependency versions where feasible and commit lockfiles.

## 14) Agent Workflow Expectations

- Inspect existing scripts/config before coding.
- Keep diffs minimal and focused.
- Do not refactor unrelated areas in feature/fix tasks.
- Run lint + typecheck + relevant tests before finishing.
- If commands cannot run locally, state what was not verified.

## 15) Commit/PR Guidance

- Commit messages: imperative, concise, scoped.
- PR descriptions: include why, not only what changed.
- Call out script/config changes explicitly.
- Include test evidence (commands + result summary).

## 16) Rule Precedence

When instructions conflict, follow this order:

1. Direct user instructions.
2. Repository policy files (`.cursor/rules/*`, `.cursorrules`, `.github/copilot-instructions.md`).
3. This `AGENTS.md`.
4. Default ecosystem conventions.

---

If tooling differs from assumptions above, update this file first, then follow the updated conventions.
