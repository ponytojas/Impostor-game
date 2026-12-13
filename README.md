# Impostor Game

A fast, social party game built with React and Vite. Add the players, pass the device around so each one secretly reveals their card, and find out who is the impostor.

## Live site

<https://impostor.ponytojas.dev>

## Features

- Quick setup: add 3+ players and deal
- Secret reveal: each card shows its role for 5 seconds
- New rounds with the same players, random first player
- Crazy mode: 20 % of rounds secretly become all impostors, one innocent or no impostor
- Responsive UI for desktop and mobile play
- Light and dark mode

## Tech stack

- React + TypeScript, built with Vite (static output in `dist/`)
- Tailwind CSS
- Industrial-color design tokens (generated CSS variables)

## Getting started

```bash
pnpm install
pnpm dev
```

Open <http://localhost:5173>

## Scripts

```bash
pnpm dev        # dev server
pnpm build      # typecheck + static build to dist/
pnpm preview    # serve dist/ locally
pnpm lint       # oxlint
pnpm format     # oxfmt
pnpm typecheck  # tsc
pnpm test       # Vitest (engine + hooks)
pnpm test:e2e   # Playwright against the production build
```

## Project structure

- `index.html` page shell, metadata and theme init script
- `src/main.tsx` entry point, `src/App.tsx` the game, `src/index.css` Tailwind and design tokens
- `src/components/` screens, cards and controls; `src/styles/` generated design tokens
- `src/domain/game/` game engine, `src/hooks/` game flow and reveal timers
- `src/lib/` utilities and word list (`words.ts`)
- `e2e/` Playwright specs
- `public/` static assets

## Deployment

Deployed with Dokploy on the VPS at <https://impostor.ponytojas.dev>, behind Traefik and Cloudflare (Full strict).

- Build: repository `Dockerfile` (Node builds `dist/`, nginx serves it on port 80; config in `deploy/nginx.conf`).
- Hashed files in `/assets/` are cached for a year; `index.html` is always revalidated.
- Local check: `docker build -t impostor . && docker run --rm -p 8080:80 impostor`.
