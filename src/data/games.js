/**
 * Games catalog for /games. Each game's web build lives in public/play/<slug>/
 * (copied from the playables-youtube repo after `npm run build:web`).
 */
export const GAMES = [
  {
    slug: 'word-float',
    title: 'Word Float!',
    playPath: '/play/word-float/index.html',
    thumb: '/play/word-float/art/thumb.webp',
    logo: '/play/word-float/art/logo.webp',
    // Wide dark artwork behind the player on desktop; its text is white
    backdrop: '/play/word-float/art/fondo-horizontal.webp',
    orientation: 'portrait',
    tags: ['palabras', 'casual'],
    description: {
      es: 'Adivina la palabra antes de que exploten los globos. 1 o 2 jugadores, en español, inglés y portugués.',
      en: 'Guess the word before the balloons pop! 1 or 2 players, in English, Spanish and Portuguese.',
    },
    links: { itch: null, youtube: null },
  },
]

export function getGame(slug) {
  return GAMES.find((g) => g.slug === slug)
}
