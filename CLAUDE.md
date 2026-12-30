# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun run dev      # Start dev server (Vite)
bun run build    # Type-check, bundle and prerender the public pages
bun run lint     # Run ESLint
bun run test     # Timeline and copy tests (bun test)
bun run preview  # Preview production build
bun run cf:dev   # Build and serve dist/ through workerd (local Workers runtime)
bun run deploy   # Build and deploy to Cloudflare Workers
```

## Deploy

Cloudflare Workers serves static assets from `dist/` on `netko.dev` and `www.netko.dev`. Missing URLs use a static 404 page. `public/_headers` sets security and cache headers. The workflow in `.github/workflows/deploy.yml` builds pull requests and deploys on pushes to main. It uses the secret `CLOUDFLARE_API_TOKEN` and variable `CLOUDFLARE_ACCOUNT_ID`.

`public/_redirects` sends the old `/products/*` pages to each product’s own site and `/blog/*` to the homepage. Don’t add a `/products/*` catch-all: in production it beats the specific rules, though `wrangler dev` says otherwise. Point Toasti to toasti.dev there and in `src/content/layers.ts` when that domain responds.

netko.dev has no signup, waitlist or form. Netko Cloud links go to GitHub until `https://netko.cloud` is live. Then revert the commit “point Netko Cloud links to GitHub”.

## Brand

Stream is the Netko Labs logo, a cat with three trails: `public/images/stream.svg` on black, `stream-ink.svg` on white. The adaptive favicon has larger eyes and simpler trails. The Netko Cloud logo is a purple laptop with cat ears: `netko-cloud-{light,dark}.svg`. Don’t redraw the laptop; `src/components/laptop.tsx` and `src/styles/laptop.css` are the approved drawing.

The page is pure black and pure white with one typeface, Onest, served from `public/fonts/`. The social card `public/og-card.png` is the first screen at 1200 × 630 without the hint and the corner link. Retake it when that screen changes. The older private brand sync command overwrites the icons and card. Never edit `src/generated/` or add private brand source here.

## Copy

The homepage pitches Netko Labs as building the computer AI agents work on. Products always come in this order: Netko Cloud, DashiOs, Toasti, Washi. Product copy lives in `src/content/layers.ts` and the tools section in `src/content/tools.ts`. `tests/home.test.tsx` checks the order and banned words. Washi’s shared agents with their own computers arrive in v3, so it says “We’re building” until then. Don’t call DashiOs efficient or faster until it is measured.

## Architecture

Netko-Labs/netko.dev uses React 19, Vite and TypeScript. The page uses plain CSS. Tailwind and `src/components/ui/` are installed but unused, and `src/index.css` doesn’t import Tailwind.

- `src/content/pages.ts` holds the routes and metadata. `scripts/prerender.tsx` writes `/`, `404.html` and the sitemap. `src/main.tsx` hydrates the built HTML and renders directly in development.
- `src/components/landing-page.tsx` renders the markup once. `src/lib/day-night/` then moves it with plain DOM code, started and stopped by `src/hooks/use-day-night.ts`. React must not re-render the stage, because the engine owns its classes and styles.
- `timeline.ts` says where each screen begins. `stage.ts` turns scroll into screens. `cord.ts` is the sun you can pull, `cast.ts` the laptops, `lights.ts` day and night, `reading.ts` the keyboard.
- The server HTML is the still version: `<html class="plain">`. The script in `index.html` opens the stage before first paint and closes it if the app never starts. Reduced motion, no JavaScript and windows under 520 px tall keep the still version, so every scene exists twice: `Cast` and `Still` in `src/components/day-night/actors.tsx`.
- Light and dark follow the story, not the system theme. `CUT_GAP` and `PULL_GAP` keep flips under three a second. Keep them.
- `STARTS` sets how much scroll each screen takes. Touch screens also snap, one screen a swipe (`STOPS`). `--show` in `base.css` must stay the last start plus one stage height.
- Styles are in `src/styles/`, and the import order in `src/index.css` matters. The CSS minifier drops `@media not all and (…)`.
- The blog is paused. The three articles stay in `src/content/posts.ts`, with no route or component.

## Code Style Rules

From `/init` configuration:
- **No inline types** - Put interfaces/types in `src/types/index.ts`
- **Max 350 lines per component** - Split into sub-components when approaching limit
- **Max ~5 hooks per component** - Extract to custom hooks in `src/hooks/`
- **Path aliases** - Always use `@/*` instead of relative paths
- **Strict TypeScript** - No `any`, unused imports/vars are errors
- **Single quotes** - Use single quotes for strings in TypeScript files
