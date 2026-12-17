# portfolio-v1

> **This is version 1 of my portfolio.** The latest version lives in [portfolio-v2](https://github.com/FranzSinaga/portfolio-v2).

Franz Sinaga's personal portfolio site, a single page built with [Next.js](https://nextjs.org/) 16 (Pages Router), React 18, TypeScript, Tailwind CSS and [Motion](https://motion.dev/).

## Development

Requires Node 20+ and pnpm (via `corepack enable`).

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `pnpm dev`: start the dev server
- `pnpm build`: production build (`standalone` output)
- `pnpm start`: serve the production build
- `pnpm lint`: run ESLint
- `pnpm exec tsc --noEmit`: typecheck

There is no test suite.

## Project layout

- `pages/index.tsx`: the whole site, with anchor-linked sections (`#about`, `#projects`, `#experience`, `#contact`)
- `pages/_app.tsx`: loads the fonts (Fraunces, IBM Plex Sans/Mono via `next/font`) and wraps pages in the theme provider, background and navbar
- `pages/_document.tsx`: inline script that applies the saved theme before first paint
- `components/`: UI sections (`Hero`, `NavBar`, `Cards`, `Timeline`, `ToogleTheme`) and `ui/blur-fade.tsx`, the scroll-reveal animation wrapper
- `components/Timeline/data.ts`: work history; edit `TIMELINE_DATA` to update the "Where I've Worked" section
- `Icons/`: inline SVG icon components

Dark mode uses Tailwind's `class` strategy. The theme is stored in `localStorage["color-theme"]` and defaults to dark.

## Deployment

On every push to `master`, Drone (`.drone.yml`) SSHes into the VPS and:

1. pulls `master`
2. runs the typecheck and lint in a `node:20-alpine` container
3. builds the image from the multi-stage `Dockerfile` with `docker compose build`
4. restarts the service with `docker compose up -d`, which serves it on `127.0.0.1:4000`

The pipeline reads the `DEPLOY_HOST`, `DEPLOY_USERNAME`, `DEPLOY_SSH_KEY` and `APP_DIR` secrets.

To run the production container locally:

```bash
docker compose up -d --build
```
