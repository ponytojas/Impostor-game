# Repository Guidelines

## Project Structure & Module Organization

- Vite + React single-page app. `index.html` holds metadata and the theme init script; `src/main.tsx` mounts `src/App.tsx` (the whole game).
- `src/index.css` holds Tailwind setup and design tokens.
- `src/components/` contains shared React components; `src/components/ui/` hosts shadcn-style UI primitives.
- `src/lib/` houses utilities, pure game logic and domain data (`utils.ts`, `game.ts`, `words.ts`, `theme.ts`).
- `public/` stores static assets like icons and images served at the site root.

## Build, Test, and Development Commands

Use `pnpm` (lockfile is `pnpm-lock.yaml`):

- `pnpm install` — install dependencies.
- `pnpm dev` — start the Vite dev server.
- `pnpm build` — typecheck and build the static site into `dist/`.
- `pnpm preview` — serve `dist/` locally.
- `pnpm lint` — run oxlint across the repository.
- `pnpm format` — format with oxfmt (config in `.oxfmtrc.json`).
- `pnpm typecheck` — run `tsc` (no emit).

## Coding Style & Naming Conventions

- TypeScript + React (`.ts`/`.tsx`), no semicolons, 2-space indentation; oxfmt enforces formatting (`src/components/ui/` is excluded to keep shadcn sources untouched).
- Dependencies are pinned to exact versions.
- Component names are PascalCase; file names are lowercase or kebab-case (e.g., `theme-toggle.tsx`, `button.tsx`).
- Tailwind CSS is the primary styling approach; design tokens live in `src/index.css`.
- Use path aliases from `tsconfig.json` (e.g., `@/components`, `@/lib`).

## Testing Guidelines

- No automated test framework or scripts are configured yet.
- If you add tests, include a `test` script in `package.json` and use clear file names like `*.test.tsx`.

## Commit & Pull Request Guidelines

- Git history contains a single seed commit (“Initialized repository for chat Impostor game app”); no formal commit convention yet.
- Prefer short, imperative summaries (e.g., “Add lobby screen”).
- PRs should include: a concise description, screenshots for UI changes, and linked issues if applicable.

## Sync & Deployment Notes

- Self-hosted on a VPS as static files from `dist/` (no Vercel, no v0.app sync). The app has no analytics or third-party scripts; the Inter font is bundled via `@fontsource-variable/inter`.
- Theme (light/dark) is handled without libraries: inline init script in `index.html`, `src/lib/theme.ts` (`setTheme`) and `src/components/theme-toggle.tsx`.
