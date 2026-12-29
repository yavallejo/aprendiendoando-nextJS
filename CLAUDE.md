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

- All visible copy goes in `src/lib/i18n.js`, in both `es` (default) and `en`, and is read with `t()` from `useLanguage()`. That is client-only state from localStorage, so server components and page `metadata` are Spanish only. Long text for `/about`, `/privacy` and `/terms` lives in `src/data/pages.js`.
- If a change alters what the site collects, stores in the browser or sends to third parties, update the privacy policy in `src/data/pages.js` (both languages and its date).
- `useScrollAnimations` (`src/lib/gsap-config.js`) fades in every `<section>` on the page except the first. A section with its own entrance animation needs `data-skip-reveal` on it or an ancestor.
- Animations must respect `prefers-reduced-motion`. Lenis and the scroll reveals are also off below 768px and with data saver.

## Home

- The 3D keyboard is plain three.js in `src/components/home/keyboard/`, downloaded as soon as the page's JS runs. Its space stays empty until it enters, so never show `KeyboardFallback` (CSS) first. That one replaces it without JS or WebGL, with reduced motion and with data saver, so check both when changing the layout or the palette. The scene has its own copy of the colors.
- It renders on demand: call `redraw()` after changing scene state, and do not add a permanent loop.
- On desktop the open window types a command per topic (`terminal.js`). Use commands that appear in the articles, two lines of 12 characters at most.
- `AppsSection` has three small demos: FluidZones (Yan's first Swift app, the lead), a Word Float round, and Sipfall, whose waterfall shader comes from sipfall.com. Check facts about the apps on their sites, and do not write FluidZones' price: it changes. When Apple approves the app, change `home.sipfall.soon` in `src/lib/i18n.js` to the App Store link.
- The launch code is `PROMO` in `apps/fluidzones/Coupon.js`. It mirrors `LAUNCH_PROMO` in the FluidZones landing: set it to `null` when that promo ends.
- `apps/fluidzones/` follows the look of fluidzones.com. Its squares (`Field.js`) run a loop, but only on screen, and are still with reduced motion or data saver. `Features.js` is a zone editor to try: drag on a monitor to draw a zone. A drag must scroll the page on touch, so the saved layouts are the way in there and for the keyboard.
- Home sections sit inside `data-skip-reveal`. The design is in `docs/superpowers/specs/2026-12-28-home-keyboard-design.md`.

## Blog

- Articles are Spanish-only MDX files in `src/content/blog/<slug>.mdx` that export `meta` (`title`, `description`, `date`, `videoId`). Adding a file publishes it to `/blog` and the sitemap. Also list its slug in `src/data/topics.js`, or it will not appear on the home page.
- They are based on Yan's own videos. Check prices, versions and commands against official sources, and do not invent personal experience.
- Link to YouTube videos instead of embedding the player, which would add third-party cookies.

## Games

- `public/play/<slug>/` is build output; do not edit it. The source is the separate `playables-youtube` repo: run `npm run build:web` in the game's folder there and replace the directory with its `dist/`. JS filenames are hashed, so remove the old bundle.
- Adding an entry to `GAMES` in `src/data/games.js` creates the card on `/games` ("Apps y juegos", which also lists the Mac apps, in `AppsCatalog.js`), the `/games/<slug>` page and the sitemap entry. The text under the game is in `src/data/gameGuides.js` and its screenshots in `public/images/games/<slug>/`; both describe the deployed build, so review them when replacing it.

## Gotchas

- `tailwind.config.js` is not loaded (Tailwind v4). A new color token needs its variable in `:root` and `.dark` plus a `--color-*` entry in `@theme inline`, all in `src/styles/globals.css`.
- Never load a component that wraps `children` in `src/app/providers.js` with `ssr: false`: every page's server HTML becomes empty. Check with `curl`, not the browser.
- `CoursesSection` and `src/data/courses.js` are not rendered or linked anywhere.
- `/api/contact` sends real email, with a copy to the address typed in the form.
- Some docs are outdated. The contact route is `src/app/api/contact/route.js`, not `src/pages/`. `YOUTUBE_API_KEY` in `docs/API_SETUP.md` is unused; the variables actually read are:
  - `RESEND_API_KEY`, `CONTACT_EMAIL`
  - `YOUTUBE_CHANNEL_ID`, `YOUTUBE_CHANNEL_HANDLE`, `YOUTUBE_VIDEO_IDS`, `YOUTUBE_SUBSCRIBERS_ESTIMATE`
  - `NEXT_PUBLIC_GA_MEASUREMENT_ID`
