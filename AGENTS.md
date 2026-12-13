# Repository Guidelines

## Project Structure & Module Organization

- `app/` holds the Next.js App Router entry points (e.g., `app/layout.tsx`, `app/page.tsx`) and global styles in `app/globals.css`.
- `components/` contains shared React components; `components/ui/` hosts shadcn-style UI primitives.
- `lib/` houses utilities, pure game logic and domain data (`lib/utils.ts`, `lib/game.ts`, `lib/words.ts`).
- `public/` stores static assets like icons and images served at the site root.

## Build, Test, and Development Commands

Use `pnpm` (lockfile is `pnpm-lock.yaml`):

- `pnpm install` — install dependencies.
- `pnpm dev` — start the local Next.js dev server.
- `pnpm build` — build the production bundle.
- `pnpm start` — serve the production build.
- `pnpm lint` — run oxlint across the repository.
- `pnpm format` — format with oxfmt (config in `.oxfmtrc.json`).
- `pnpm typecheck` — run `tsc --noEmit` (the build no longer ignores type errors).

## Coding Style & Naming Conventions

- TypeScript + React (`.ts`/`.tsx`), no semicolons, 2-space indentation; oxfmt enforces formatting (`components/ui/` is excluded to keep shadcn sources untouched).
- Dependencies are pinned to exact versions.
- Component names are PascalCase; file names are lowercase or kebab-case (e.g., `theme-provider.tsx`, `button.tsx`).
- Tailwind CSS is the primary styling approach; design tokens live in `app/globals.css`.
- Use path aliases from `tsconfig.json` (e.g., `@/components`, `@/lib`).

## Testing Guidelines

- No automated test framework or scripts are configured yet.
- If you add tests, include a `test` script in `package.json` and use clear file names like `*.test.tsx`.

## Commit & Pull Request Guidelines

- Git history contains a single seed commit (“Initialized repository for chat Impostor game app”); no formal commit convention yet.
- Prefer short, imperative summaries (e.g., “Add lobby screen”).
- PRs should include: a concise description, screenshots for UI changes, and linked issues if applicable.

## Sync & Deployment Notes

- Self-hosted on a VPS (no Vercel, no v0.app sync). The app has no analytics or third-party scripts.
- Theme (light/dark) is handled without libraries: `lib/theme.ts` (inline init script in `<head>` + `setTheme`) and `components/theme-toggle.tsx`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
