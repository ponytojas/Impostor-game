# Repository Guidelines

## Project Structure & Module Organization

- Vite + React single-page app. `index.html` holds metadata and the theme init script; `src/main.tsx` mounts `src/App.tsx` (the whole game).
- `src/index.css` holds Tailwind setup and design tokens.
- `src/components/` contains the React components: screens (`setup-screen.tsx`, `game-screen.tsx`), `player-card.tsx`, the `Key` control (`key.tsx`) and the theme toggle.
- `src/domain/game/` is the pure game engine (types, constants, `createGameRound`, Crazy Mode); `src/hooks/` holds game flow (`use-impostor-game`) and reveal timers (`use-reveal-timers`).
- `src/lib/` houses utilities and data (`utils.ts`, `words.ts`, `theme.ts`).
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

- TypeScript + React (`.ts`/`.tsx`), no semicolons, 2-space indentation; oxfmt enforces formatting.
- Dependencies are pinned to exact versions.
- Component names are PascalCase; file names are lowercase or kebab-case (e.g., `theme-toggle.tsx`, `button.tsx`).
- Tailwind CSS is the primary styling approach. Tailwind's default palette, radii, type scale and shadows are disabled in `src/index.css`: only the style's tokens exist (e.g. `bg-housing`, `text-ink-muted`, `rounded-lg`, `shadow-key`, `label`).
- Use path aliases from `tsconfig.json` (e.g., `@/components`, `@/lib`).

## Design

- Visual style: **industrial-color** from the `design-styles` skill (owner colour signal orange, yellow support, rounded squares, physical keys, dark "display" panels).
- Tokens are generated into `src/styles/industrial-color.css` (prefixed `--ic-`, without the `prefers-color-scheme` block because the theme is set via `data-theme`); never edit it by hand and never hard-code colours, radii or durations.
- Deliberate deviations: Inter everywhere (owner's choice) instead of Allo, and 11px uppercase Inter labels instead of a mono.
- Game rule for the UI: revealed cards all use the same black display; the impostor's card differs only in its content (yellow mask icon + "impostor"), never in a full-card colour, so it is clear up close but not across the table.
- Yellow (support2) has one meaning: the secret / the impostor ("shhh." sticker, highlighted "impostor" in copy, the impostor's card). Text on yellow uses `text-support-ink`.

## Testing Guidelines

- `pnpm test` runs Vitest: pure engine tests in `src/domain/game/*.test.ts` (inject `random` for determinism) and hook tests in `src/hooks/*.test.ts` (jsdom + fake timers).
- `pnpm test:e2e` runs Playwright (`e2e/`) against the production build served by `vite preview`; it uses `page.clock` for the reveal timer and stable `data-testid`s (`first-player-name`, `player-card-<i>`, `player-role`, `player-timer`).
- Keep state updaters pure: no timers or side effects inside `setState` callbacks (StrictMode runs them twice).

## Commit & Pull Request Guidelines

- Git history contains a single seed commit (“Initialized repository for chat Impostor game app”); no formal commit convention yet.
- Prefer short, imperative summaries (e.g., “Add lobby screen”).
- PRs should include: a concise description, screenshots for UI changes, and linked issues if applicable.

## Sync & Deployment Notes

- Deployed with Dokploy from `main` using the repository `Dockerfile` (nginx on port 80, `deploy/nginx.conf`); image digests are pinned.
- Self-hosted on a VPS as static files from `dist/` (no Vercel, no v0.app sync). The app has no analytics or third-party scripts; the Inter font is bundled via `@fontsource-variable/inter`.
- Theme (light/dark) is handled without libraries: inline init script in `index.html`, `src/lib/theme.ts` (`setTheme`) and `src/components/theme-toggle.tsx`.
