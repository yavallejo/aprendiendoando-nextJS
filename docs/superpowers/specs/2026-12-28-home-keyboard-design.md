# Home redesign: "The keyboard is the table of contents"

## 1. Concept
A 61-key Spanish-layout keyboard (with a real Ñ) is the hero. Its seven amber keys are the site's topics, and pressing one on screen or on your own keyboard brings up a real article. As the visitor scrolls into the article index, all 61 keys fly off and re-form as the site's logo: a terminal window whose `>` is the seven topic keys and whose `_` is the space bar.

It beats the alternatives because the 3D object is navigation and brand at once. The maths closes exactly, so no key is spare.

Rejected:
- **3D MacBook playing videos:** a stock trope that needs a model and adds nothing over a thumbnail.
- **Floating tool icons or particles:** generic, and uses third-party logos.

## 2. Structure
`<main data-skip-reveal>` turns off all generic fade-ups. There are no eyebrows, pills or stat rows.

```
DESKTOP ≥1024                         MOBILE
[header, unchanged]                   [header]
H1              | canvas column       H1
sub             | sticky, 100svh,     sub
[Leer][Ver]     | bleeds to the       [Leer] [Ver]
G T R C V W J   | right viewport      board, 260px high
readout link    | edge                G T R C V W J (wraps)
----------------|                     readout link
Artículos       | keys re-form        Artículos por tema
G Git: titles   | into >_ window      (single column)
T Terminal: …   |
Videos: 1 large left (7/12), 5 rows right (5/12) | mobile: large, then rows
Game: full-bleed Word Float backdrop, text left, screenshot 1.jpg right
About: photo 4/12, prose + 3-row fact list 8/12
Contact: text 5/12, form 7/12
[footer, unchanged]
```

- The left column scrolls normally and only the canvas is sticky. Nothing is pinned or hijacked.
- **Topic row:** `<a href="#tema-git">` keycap-styled links. Hover or focus previews the topic; click scrolls to its group.
- **Readout:** fixed min-height 88px, `aria-live="polite"`. Shows topic name, first article title as a link, and article count. Server-rendered with Git.
- **Articles:** up to 3 titles per topic plus a link to `/blog`. Skip topics with no posts.
- **Videos:** the subscriber count is one sentence in the intro, only when non-null.

**New strings, namespace `home`** (reuse the existing `contact.*`, `youtube.*`, `about.*` and `games.play` keys where not listed):

| key | es | en |
|---|---|---|
| title | Programa en tu Mac sin soltar el teclado | Code on your Mac without leaving the keyboard |
| intro | Artículos y videos en español sobre terminal, Git, Raycast, editores y WordPress, hechos por un desarrollador con más de 13 años de experiencia. | Articles and videos in Spanish about the terminal, Git, Raycast, editors and WordPress, by a developer with over 13 years of experience. |
| read | Leer los artículos | Read the articles |
| watch | Ver los videos | Watch the videos |
| topicsLabel | Temas | Topics |
| hint | Pulsa una tecla amarilla, aquí o en tu teclado. | Press a yellow key, here or on your keyboard. |
| hintTouch | Toca una tecla amarilla. | Tap a yellow key. |
| keysOn / keysOff | Usar mi teclado: sí / Usar mi teclado: no | Use my keyboard: on / Use my keyboard: off |
| soundOn / soundOff | Sonido: sí / Sonido: no | Sound: on / Sound: off |
| articleOne / articleMany | artículo / artículos | article / articles |
| articlesTitle | Artículos por tema | Articles by topic |
| articlesIntro | Guías con los comandos, las alternativas y los errores más comunes. | Guides with the commands, the alternatives and the most common errors. In Spanish. |
| allArticles | Ver todos los artículos | See all articles |
| subscribersPre / Post | Ya somos / suscriptores en el canal. | The channel has / subscribers. |
| subscribe | Suscribirme en YouTube | Subscribe on YouTube |
| gameTitle | También hago juegos | I also make games |
| gamePlay | Jugar a Word Float | Play Word Float |
| aboutMore | Más sobre mí | More about me |
| factWork / factTeams / factCommunity | Oficio / Equipos / Comunidad | Work / Teams / Community |
| contactTitle | Trabajemos juntos | Let's work together |
| topics.g, t, r, c, v, w, j | Git, Terminal, Raycast, Cursor, VS Code, WordPress, Juegos | same, except Games |

- Fact rows reuse `about.feature1Desc`, `feature2Desc` and `feature3Desc`.
- Game text is `GAMES[0].description[lang]`.
- `aboutMore` links to `/about`.

## 3. Visual system
A prussian blue that complements the amber replaces black and white site-wide.

| token | light | dark |
|---|---|---|
| background | #E3ECEF `195 27% 91%` | #0A2233 `205 67% 12%` |
| foreground | #0A2233 `205 67% 12%` | #EAF2F5 `196 35% 94%` |
| card, popover | #F4F8F9 `192 29% 97%` | #0F2C40 `204 62% 15%` |
| muted, accent, secondary | `197 25% 86%` | `203 50% 20%` |
| muted-foreground | #47606D `201 21% 35%` | #9DB6C2 `199 23% 69%` |
| border | `199 24% 80%` | `203 47% 24%` |
| input | `200 16% 52%` | `202 30% 45%` |
| primary / its foreground | foreground / background | foreground / background |
| ring | foreground | amber |

- Amber #FCBF49 is a fill with #0A2233 text on it. Never use amber text in light mode.
- **Type:** Rethink Sans for headings, Geist for body.
  - h1 `clamp(2.75rem,5.2vw,5rem)`, line-height 0.98, weight 700, tracking -0.035em
  - h2 `clamp(2rem,3.2vw,3rem)`, line-height 1.05
  - h3 1.25rem; body 1.0625rem/1.6, max 62ch; small 0.875rem
  - Remove `text-transform: capitalize` globally.
- **Grid:** max 1200px, 12 columns, 24px gap, 24px side padding. Left-aligned. Section padding `clamp(4rem,9vw,8rem)`.
- **Radii:** keycap links 8px, media 12px, buttons 10px. No card shadows.

## 4. The scene
**Library:** plain three `WebGLRenderer`. There is one imperative scene, so R3F and drei would add a reconciler and weight for nothing. Use named imports only.

**Units:** 1 = one key pitch. x right, z toward the viewer, y up, board centred on the origin. Key centre x = running width + w/2 − 7.5; z = row − 2 (rows 0–4).

**Layout** (every row totals 15u):
- 0: `º 1 2 3 4 5 6 7 8 9 0 ' ¡`, delete 2
- 1: tab 1.5, `Q W E R T Y U I O P [ ]`, backslash 1.5
- 2: caps 1.75, `A S D F G H J K L Ñ ´`, return 2.25
- 3: shiftL 2.25, `Z X C V B N M , . -`, shiftR 2.75
- 4: ctrlL 1.25, optL 1.25, cmdL 1.5, space 6, cmdR 1.5, optR 1.25, ctrlR 1.25, fn 1

That is 47 one-unit keys, 13 wide keys and the space bar.

**Window formation** (15 × 14u, same xz plane, all 61 used):
- Top edge z=−6.5: 1u at x=−6, then shiftR, return, shiftL, ctrlL, optL, optR (11u, from −5.5 to 5.5), 1u at x=6.
- Bottom edge z=6.5: same shape with delete, tab, backslash, caps, cmdL, cmdR, ctrlR (11u).
- Sides x=±7: z=−5.5…5.5, 12 keys each.
- Title bar z=−5.5: x=−6…6, skipping x=−3, so the first three read as window buttons (12 keys).
- Chevron, in order G T R C V W J: x=−5,−4,−3,−2,−3,−4,−5; z=−2.5…3.5.
- Space bar: x=2.25, z=3.5.
- Pair the other forty 1u keys with their slots by sorting both by `atan2(z,x)`.

**Keycap geometry:** loft four rounded-rect rings, 5 points per corner. Footprint is (w−0.06) × 0.94.

| y | inset | corner radius |
|---|---|---|
| 0 | 0 | .10 |
| .36 | .07 | .14 |
| .45 | .10 | .15 |
| .50 | .16 | .16 |

Duplicate the last ring for a flat top fan.

**Instancing:** one `InstancedMesh` per width (8 meshes) with `instanceColor`. Case: rounded box 15.7 × 0.55 × 5.7, top at y=−0.05.

**Labels:** one 1024² canvas atlas, 8×8 cells, white glyphs in Rethink Sans 600 (await `document.fonts.ready`). Modifiers use the glyphs ⌘ ⌥ ⌃ ⇧ ⇥ ⇪ ⏎ ⌫, plus "fn".
- One `InstancedMesh` of 0.62u planes, rotated flat, at y=0.505 above each cap and following its matrix. Tint with `instanceColor`; `transparent`, `depthWrite:false`.
- Add an instanced `vec2 aCell`. In `onBeforeCompile`, declare the attribute and append after `#include <uv_vertex>`: `vMapUv = (uv + aCell) / 8.0;`. Mind the flipped row order.

**Materials:** `MeshStandardMaterial`, metalness 0; caps roughness 0.55, case 0.7.

| | caps | modifiers | topics + space | case | label / on amber |
|---|---|---|---|---|---|
| light | #F7FAFB | #B9CCD5 | #FCBF49 | #8FA9B5 | #0A2233 / #0A2233 |
| dark | #2A566E | #183B4F | #FCBF49 | #0F2C40 | #EAF2F5 / #0A2233 |

**Lights** (tune by eye):
- Hemisphere: 1.6 light, 0.9 dark.
- Key directional from upper left (−6,12,8): 2.2 light, 1.8 dark. One 1024 `PCFShadowMap`, desktop only.
- Dark only: amber directional rim from behind right, 0.8.
- Transparent background. Tone mapping off, so amber stays on brand.

**Camera:** fov 28, on the z axis; the group rotates instead.
- Hero pose: rx 0.92, ry −0.42. Window pose: rx π/2, ry −0.2.
- Distance fits 17×10u (hero) and 17.5×16.5u (window) to the canvas aspect, interpolated by progress.

**Behaviour**
- **Intro, once:** 600ms after the first frame the seven topic keys press in sequence, 120ms apart. Then stillness; render only when something is moving.
- **Pointer:** group tilt up to ±0.06 rad, damping 6/s. Intersect the ray with the key plane and test rectangles, not meshes. Keys within 1.6u sink up to 0.10.
- **Press:** depth 0.28, spring k=900, c=38. Held until keyup; `blur` releases all.
- **Selected topic:** stays sunk 0.14.
- **Scroll:** target p goes 0→1 as the articles section top moves from 90% to 25% of the viewport, smoothed `1−exp(−8dt)`.
  - Per key: `t = clamp(p*1.6 − 0.6*delay)`, delay = normalised distance from G, easeInOutCubic.
  - Lift `sin(πt)*(1.5+2*rand)`, tumble `sin(πt)*±0.6`, seeded random.
  - Case drops 3u and fades over p 0–0.25.
- **Window state:** the key of the topic group in view rises 0.35. The space bar blinks 4 times (530ms steps), then stays on.
- **Theme change:** colours lerp over 400ms.

**Mobile (<1024px):** same board, no shadows, no morph, DPR ≤1.5, keys tappable. Set `touch-action: pan-y`. Desktop DPR ≤2, dropping to 1.25 if average frame time exceeds 20ms over 40 frames.

**Fallback:** `KeyboardFallback`, a server-rendered CSS keyboard drawn from the same layout data (61 `aria-hidden` spans, percentage widths, `perspective` + `rotateX(48deg) rotateZ(-8deg)`). It stays for reduced motion, save-data, no WebGL, no JS and context loss, and fades out over 300ms after the first 3D frame.

## 5. Architecture
- `src/data/topics.js`: `TOPICS = [{ key, id, slugs }]`; `groupPosts(posts)` → `[{ key, id, count, posts: [{ slug, title }] }]`, ignoring missing slugs. J has `slugs: []` and is handled as a link to `/games/word-float`.
  - git: resolver-conflictos-git-con-fork-mac, instalar-git-mac-homebrew, claves-ssh-github-mac
  - terminal: warp-terminal-mac, iconos-powerlevel10k-terminal-cursor-vscode, instalar-node-nvm-mac
  - raycast: primeros-pasos-raycast-mac, extensiones-raycast-desarrolladores, snippets-quicklinks-raycast, evitar-que-mac-se-duerma-amphetamine-raycast
  - cursor: primer-proyecto-cursor-github, reglas-cursor-wordpress, perfiles-cursor-wordpress-shopify-react
  - vscode: live-server-vscode, stubs-wordpress-cursor-vscode, configurar-php-validate-executablepath-vscode
  - wordpress: instalar-wordpress-local-mac, campo-repetidor-acf-wordpress, campos-condicionales-contact-form-7, contenido-de-prueba-wordpress, migrar-wordpress-migrate-guru
- `src/lib/youtube.js`: `getYouTubeData()` → `{ subscriberCount, videos }`. Logic moved out of the API route, plus `next: { revalidate: 3600 }`, a 5s timeout and XML entity decoding. Never throws. The route calls it.
- `src/app/page.js`: async server component, `revalidate = 3600`. Gets posts and videos, passes plain props. If there are no videos, build six from posts' `videoId` and `title`, thumbnail `https://i.ytimg.com/vi/<id>/hqdefault.jpg`.
- `src/components/home/HomeStage.js` (client): props `{ groups }`. Holds `topic`, `keysEnabled`, `soundEnabled`; renders `HeroCopy`, `TopicIndex` and `KeyboardStage`.
- `src/components/home/keyboard/`:
  - `layout.js`: `KEYS [{ id, code, label, w, x, z, kind }]`, `WINDOW_SLOTS`
  - `keycapGeometry.js`, `labelAtlas.js`, `clickSound.js` (synthesised WebAudio, created on toggle)
  - `KeyboardFallback.js`
  - `createKeyboardScene.js`: the only file, with its geometry and atlas helpers, that imports three
  - `KeyboardStage.js`

**Loading:** `KeyboardStage` checks the gates, waits for `load` plus `requestIdleCallback` (2s timeout), then runs `import('./createKeyboardScene')` inside the effect. A cancelled flag covers strict mode.

**Lifecycle:** IntersectionObserver and `visibilitychange` pause it. On `webglcontextlost`, dispose and show the fallback. `dispose()` frees geometries, materials, textures and the renderer.

**Physical keys:** listen on `window` only while the stage is visible and `keysEnabled`. Ignore ctrl/meta/alt, `repeat`, and form or contenteditable targets. Never call `preventDefault`. Keys only change the readout; the on/off button is what satisfies WCAG 2.1.4.

## 6. Tasks (parallel, disjoint)
**A. Keyboard:** everything in `src/components/home/keyboard/`; `package.json` and `yarn.lock` (`three` 0.188.0, exact).

**B. Stage and system:** `topics.js`, `HomeStage.js`, `HeroCopy.js`, `TopicIndex.js`, `page.js`, `i18n.js` (all strings above), `globals.css`, `next.config.js`, `ThemeTransition.js` if it hardcodes black or white. Delete `HeroSection.js`.

**C. Content sections:** `src/lib/youtube.js`, the API route, `YouTubeSection.js`, `AboutSection.js`, `ContactSection.js` (markup only; keep the handlers, field names, GA event and consent text), new `home/GameSection.js`.

**Fixed interfaces**
```
<KeyboardStage topic={'g'|…|'j'} onTopic={(key)=>void} keysEnabled soundEnabled
  morphTargetId="articulos" className />
createKeyboardScene(canvas, { theme, mobile, onTopic, onFirstFrame, onContextLost })
  → { setTheme, setTopic, setMorph(p), press(id), release(id), releaseAll,
      setRunning(bool), resize(w,h,dpr), dispose }
<YouTubeSection videos subscriberCount />   <GameSection />
<AboutSection />   <ContactSection />
```
- `KeyboardStage` calls `onTopic` for both pointer and physical keys.
- `TopicIndex` renders `<section id="articulos">` with groups `id="tema-<id>"`, and reports the group in view through the same state.
- Section ids `about-me`, `videos` and `contact` stay.

## 7. Risks and checks
- **ISR and the filesystem:** `blog.js` runs `readdirSync` at import, and hourly revalidation runs that on the server. Add `outputFileTracingIncludes: { '/': ['./src/content/blog/**/*'] }` and test on a Vercel preview, not only locally.
- **Unmerged articles:** 14 are untracked here and five are on `feat/blog-articles` (PR #13). The index must look right with any subset.
- **Global tokens:** they restyle the blog, games, legal and about pages. Screenshot all of them in both themes.
- **Server HTML:** `curl` must show the h1, article links and video titles. No three code in the initial JS.
- **Performance:** measure the three chunk with `yarn build:analyze` (I expect roughly 130 KB gzipped, unmeasured). LCP must be the h1, CLS near 0.
- **Morph:** no key clipped by the canvas edge mid-flight at 1024, 1440 and 1920. Lower the lift if so.
- **Also test:** live theme switch, typing in the contact form (no reaction), Tab order, reduced motion, JS off, 390px width, forced context loss, English. Do not submit the contact form: it sends real email.
- **Privacy:** toggles are not stored, so no policy change is needed.

I only read the code; nothing here has been built or run.

## 8. Decisions added in review

- Topics without published posts keep their key. Their readout shows the topic name and a link to `#videos` (`home.watch`), with no count. `TopicIndex` skips them.
- `groupPosts` returns all seven topics in order G T R C V W J; empty ones have `count: 0, posts: []`.
- The page must look right with only the three articles already on `main`.
- The palette change is site-wide, so every other page is checked in both themes.

## 9. Amendment after reviewing references (replaces the matching lines in section 4)

**Hero framing: a close-up, not a product shot.** Frame 13u wide centred on x=−1.2, so the right side of the board runs off the viewport edge; all seven amber keys (x −4.5 to 0.75) stay in view. As p goes 0→1 interpolate to the full 17.5 × 16.5u window view centred on 0. Mobile: 11u wide centred on x=−2. `KeyboardFallback` uses the same crop.

**The morph is re-typing, not an explosion.** Keys leave one by one: frame keys, then title bar, then G T R C V W J drawing `>` from top to bottom, space bar last.
- `delay` = index in that order / 60; `t = clamp(p*1.8 − 0.8*delay)`, easeInOutCubic.
- Lift `sin(πt)*1.2` for every key. No random values, no tumble: one forward tip of `sin(πt)*0.35` rad, caps stay face-up.
- Scrolling back reverses it exactly. Stopped halfway it must look orderly.

**One lit object.** No particles, glow, bloom, fog, background gradient or custom cursor. Keep the prussian blue board; do not drift to black.

If `>_` is not recognisable at once, use the modifier colour for all frame keys so the amber prompt stands out.

**References looked at (stills only).** Dribbble "3D keyboard landing page" search: take the macro framing and one coloured key carrying meaning; avoid the exploded view. Contra Keychron K-04 and DUNE concepts: avoid the centred product shot; press travel matters more than effects. Awwwards WebGL listing: one object, one strong colour world.

## 10. Amendment: the case becomes the terminal

The first version ended in an empty ring of floating keys. Now the keyboard has a case with a raised rim, and on scroll the case itself opens (its two halves slide 4.5u apart) and its floor darkens into a screen. This replaces the fading slab of the earlier sections.

- **The window types.** Once formed, it writes a command from the articles of the topic being read. Each character lights and presses its key on the frame, on the Spanish layout (`/` is on 7).
- **Real keycaps.** Dished tops, a convex space bar, sculpted rows, and homing bumps on F and J.
- **Light.** A small generated studio environment for the sheen, and one soft shadow on the desk. Amber keys stay mostly unlit so they keep the brand colour.
- **A press travels** through the board as a short wave, only in answer to a key.
- Still no permanent loop: nothing is drawn at rest.

## 11. Games and apps section
Replaces the Game section (section 2), which had a screenshot far from its text and nothing in between.

- `AppsSection`: title on the page background, then two full-bleed halves, 60/40 of the 1200px column, stacked below 1024px. The wave of Sipfall's icon separates them.
- Word Float half: logo, description and link, plus one round of the game (`WordFloatDemo`). TECLADO / KEYBOARD with E and A missing, eight keys, three balloons. It ignores the physical keyboard, whose letters belong to the 3D scene.
- Sipfall half: the app's icon, its facts, "coming soon" and a link, plus its key (`SipfallDemo`). Pressing it drops the app's water for five seconds over that half only. No key with reduced motion or without WebGL.
- Nothing moves until the visitor presses something.

The terminal topics now share the scroll during which the keyboard is fixed. Before, the topic was the one crossing a line near the top, and the WordPress command was typed off screen.

### FluidZones
Yan's first Swift app and the one Yan wants to stand out, so it comes first, full width, above the other two.

- Left: icon, tagline, description, link, Homebrew command and requirements. Right: a small Mac desktop, up to 65rem wide.
- It starts as a mess of six overlapping windows. A scene button takes the ones it needs to their zones one by one, sends the rest to the Dock and ticks each app in a panel, as the real app does. The "Programar" layout is the app's icon.
- With a mouse, windows can be dragged by their title bar and launched back into place. On touch screens a drag scrolls the page.
- With reduced motion the windows change place without travelling.
- The link goes to the home page: `/download` is written for people who already bought it.

### FluidZones, second pass
The first version had hard edges and pale windows. This one uses the language of fluidzones.com and its launch images, redrawn in code because the images have English text in them.

- **Edges:** each block is a sheet with large round corners over the previous one. The live squares of `Field` stay inside the FluidZones block on every side; letting them cross its top edge was tried and dropped. Drawn squares (stepped, then a grid) and a fade over Word Float were tried and dropped: they looked like glitches or tiles, and dimmed the moon.
- **Coupon:** the launch code, with a button to the checkout, where the code arrives applied.
- **Squares:** `Field` is an adaptation of `HeroLayoutField` from the FluidZones landing. They drift and light up near the mouse. Launching a scene lines them up as its zones, then the windows arrive and they scatter. They stay dim behind the text and out of the demo's screen otherwise.
- **Demo:** dark windows, the app's progress panel, zone labels, a notice for a scheduled scene (from 640px), and "Cerrar y guardar" / "Restaurar", which bring back dragged positions.
- **Features:** zones, schedules and launching from any app, laid out as the app's icon: one tall amber zone, a lilac one and an off-white one. Premium features say so.
