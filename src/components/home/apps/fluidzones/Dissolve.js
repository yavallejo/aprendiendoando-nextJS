const CELL = 24
const COLUMNS = 50
// Share of filled cells in each row, starting next to the solid edge
const DENSITY = [0.88, 0.66, 0.44, 0.25, 0.12]

// Fixed pseudo-random numbers, so the server and the browser draw the same squares
const noise = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

const SQUARES = DENSITY.flatMap((density, row) =>
  Array.from({ length: COLUMNS }, (_, column) => {
    const id = row * COLUMNS + column
    if (noise(id) > density) return null
    const size = row === 0 ? CELL : CELL * (0.45 + 0.55 * noise(id + 500) * (1 - row / 7))
    const lit = row > 1 && noise(id + 900) > 0.86
    return { id, row, size, x: column * CELL + (CELL - size) / 2, y: row * CELL + (CELL - size) / 2, lit }
  }).filter(Boolean)
)

/** Breaks an edge of the FluidZones block into squares, over what is next to it. */
export function Dissolve({ side, className = '' }) {
  const rows = side === 'top' ? DENSITY.length : 3
  const id = `fluidzones-dissolve-${side}`
  return (
    <svg
      aria-hidden
      width="100%"
      height={rows * CELL}
      className={`pointer-events-none absolute left-0 ${side === 'top' ? 'bottom-full -scale-y-100' : 'top-full z-10'} ${className}`}
    >
      <defs>
        <pattern id={id} width={COLUMNS * CELL} height={rows * CELL} patternUnits="userSpaceOnUse">
          {SQUARES.filter(({ row }) => row < rows).map(({ id: key, x, y, size, lit }) => (
            <rect key={key} x={x} y={y} width={size} height={size} rx={size === CELL ? 0 : 3} fill={lit ? '#fd7933' : '#171310'} />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
