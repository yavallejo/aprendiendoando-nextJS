/**
 * The wave between the two halves, like the one in Sipfall's icon: vertical on desktop,
 * horizontal below 1024px. It is 40px thick and stretches along the other axis.
 */
const WAVE_X =
  'C2 60 2 95 16 125S38 185 24 225S2 300 16 345S40 410 22 455S2 525 16 570S38 640 24 680S4 750 16 795S36 860 22 905S10 970 20 1000'
const WAVE_Y =
  'C60 2 120 2 170 18S280 38 340 22S450 4 520 18S640 38 700 22S820 4 880 16S960 30 1000 20'

export const SHORE_X = { line: `M20 0${WAVE_X}`, area: `M41 0H20${WAVE_X}H41Z` }
export const SHORE_Y = { line: `M0 20${WAVE_Y}`, area: `M0 41V20${WAVE_Y}V41Z` }

const image = (viewBox, path) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" preserveAspectRatio="none"><path d="${path}"/></svg>`
  )}")`

/** CSS masks that end the falling water at the wave. The canvas starts 40px before the panel. */
export const SHORE_MASKS = {
  '--shore-x': `${image('0 0 40 1000', SHORE_X.area)} 0 0 / 40px 100% no-repeat, linear-gradient(#000, #000) 39.5px 0 / 100% 100% no-repeat`,
  '--shore-y': `${image('0 0 1000 40', SHORE_Y.area)} 0 0 / 100% 40px no-repeat, linear-gradient(#000, #000) 0 39.5px / 100% 100% no-repeat`,
}
