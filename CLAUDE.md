# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Landing page and games catalog for aprendiendoando.com: Next.js App Router, plain JavaScript, deployed on Vercel.

## Commands

- Install: `yarn install` (Yarn 1, dependencies pinned to exact versions; also installs the git hooks)
- Dev server: `yarn dev`
- Check your work: `yarn lint` (one file: `yarn eslint path/to/file.js`) and `yarn build`. There are no tests.
- `typescript` is installed only because `eslint-config-next` needs it; the project has no TypeScript.

## Commits

Follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/): `type(scope): description`, in English, e.g. `feat(games): add new game`. commitlint enforces it through `.husky/commit-msg`. Do not bypass it with `--no-verify`.

## Conventions

- All visible copy goes in `src/lib/i18n.js`, in both `es` (default) and `en`, and is read with `t()` from `useLanguage()`. That is client-only state from localStorage, so server components and page `metadata` are Spanish only.
- `useScrollAnimations` (`src/lib/gsap-config.js`) fades in every `<section>` on the page except the first. A section with its own entrance animation needs `data-skip-reveal` on it or an ancestor.
- Animations must respect `prefers-reduced-motion`. Lenis and the scroll reveals are also off below 768px and with data saver.

## Games

- `public/play/<slug>/` is build output; do not edit it. The source is the separate `playables-youtube` repo: run `npm run build:web` in the game's folder there and replace the directory with its `dist/`. JS filenames are hashed, so remove the old bundle.
- Adding an entry to `GAMES` in `src/data/games.js` creates the catalog card, the `/games/<slug>` page and the sitemap entry.

## Gotchas

- shadcn color classes (`bg-background`, `text-muted-foreground`, `bg-card`...) appear throughout the code but generate no CSS: Tailwind v4 needs `--color-*` entries in `@theme` (`src/styles/globals.css`), and only fonts are there. `tailwind.config.js` is not loaded. Use `bg-[hsl(var(--accent-brand))]` style values when a color has to show.
- `CoursesSection` and `src/data/courses.js` are not rendered anywhere, but the hero still links to `#premium-courses`.
- When `/api/youtube` returns no videos, the UI shows made-up placeholder videos, so a populated grid does not prove the API works.
- `/api/contact` sends real email, with a copy to the address typed in the form.
- Some docs are outdated. The contact route is `src/app/api/contact/route.js`, not `src/pages/`. `YOUTUBE_API_KEY` in `docs/API_SETUP.md` is unused; the variables actually read are:
  - `RESEND_API_KEY`, `CONTACT_EMAIL`
  - `YOUTUBE_CHANNEL_ID`, `YOUTUBE_CHANNEL_HANDLE`, `YOUTUBE_VIDEO_IDS`, `YOUTUBE_SUBSCRIBERS_ESTIMATE`
  - `NEXT_PUBLIC_YOUTUBE_SUBSCRIBERS_ESTIMATE` (hero), `NEXT_PUBLIC_GA_MEASUREMENT_ID`
