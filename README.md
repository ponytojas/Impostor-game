# Impostor Game

A fast, social party game built with Next.js. Add the players, pass the device around so each one secretly reveals their card, and find out who is the impostor.

## Live site

<https://impostor.ponytojas.dev>

## Features

- Quick setup: add 3+ players and deal
- Secret reveal: each card shows its role for 5 seconds
- New rounds with the same players, random first player
- Responsive UI for desktop and mobile play
- Light and dark mode

## Tech stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- shadcn-style UI components

## Getting started

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>

## Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint       # oxlint
pnpm format     # oxfmt
pnpm typecheck  # tsc --noEmit
```

## Project structure

- `app/` app router entry points and global styles
- `components/` shared components
- `components/ui/` UI primitives
- `lib/` utilities, game logic (`game.ts`) and word list (`words.ts`)
- `public/` static assets
