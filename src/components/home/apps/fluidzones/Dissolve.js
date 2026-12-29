const CELL = 20
const COLUMNS = 48
const ROWS = 8
const ROUND = 3 // the stroke that rounds the corners

// Fixed pseudo-random numbers, so the server and the browser draw the same squares
const noise = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

// Row 0 touches the block. The squares shrink away from it, each a little differently.
const paths = { dark: '', lit: '' }
for (let row = 0; row < ROWS; row++) {
  for (let column = 0; column < COLUMNS; column++) {
    const id = row * COLUMNS + column
    // The gaps are never thinner than 3px: hairlines look like a rendering glitch
    const size = CELL * Math.min(0.85, 1.1 - row / ROWS - 0.5 * noise(id) * Math.min(1, row / 2))
    if (size < 4) continue
    const side = size - ROUND
    const x = (column + 0.5) * CELL - side / 2
    const y = (ROWS - row - 0.5) * CELL - side / 2
    const lit = row > 2 && noise(id + 900) > 0.93
    paths[lit ? 'lit' : 'dark'] += `M${x.toFixed(1)} ${y.toFixed(1)}h${side.toFixed(1)}v${side.toFixed(1)}h-${side.toFixed(1)}z`
  }
}

/** The top edge of the FluidZones block: squares that grow towards it. */
export function Dissolve() {
  return (
    <svg aria-hidden width="100%" height={ROWS * CELL} className="pointer-events-none absolute bottom-full left-0 -mb-px">
      <defs>
        <pattern id="fluidzones-dissolve" width={COLUMNS * CELL} height={ROWS * CELL} patternUnits="userSpaceOnUse">
          <g strokeWidth={ROUND} strokeLinejoin="round">
            <path d={paths.dark} fill="#171310" stroke="#171310" />
            <path d={paths.lit} fill="#fd7933" stroke="#fd7933" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#fluidzones-dissolve)" />
    </svg>
  )
}
