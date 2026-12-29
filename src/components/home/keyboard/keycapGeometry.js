import { BufferGeometry, Float32BufferAttribute } from 'three'

const CORNER_POINTS = 5

// Counter-clockwise seen from above, so the lofted faces point outwards.
function ring(w, d, radius, y) {
  const points = []
  const corners = [[1, -1], [-1, -1], [-1, 1], [1, 1]]
  corners.forEach(([sx, sz], c) => {
    for (let i = 0; i < CORNER_POINTS; i++) {
      const a = (c + i / (CORNER_POINTS - 1)) * (Math.PI / 2)
      points.push(
        sx * (w / 2 - radius) + Math.cos(a) * radius,
        y,
        sz * (d / 2 - radius) - Math.sin(a) * radius,
      )
    }
  })
  return points
}

// profile: [y, inset, cornerRadius] from the bottom up
function loft(w, d, profile) {
  const last = profile[profile.length - 1]
  // The repeated last ring keeps the top flat: its normals are not shared with the sides.
  const rings = [...profile, last].map(([y, inset, r]) => ring(w - inset * 2, d - inset * 2, r, y))
  const n = CORNER_POINTS * 4
  const positions = rings.flat()
  const index = []
  for (let i = 0; i < profile.length - 1; i++) {
    for (let j = 0; j < n; j++) {
      const a = i * n + j
      const b = i * n + ((j + 1) % n)
      index.push(a, b, b + n, a, b + n, a + n)
    }
  }
  const top = profile.length * n
  const centre = positions.length / 3
  positions.push(0, last[0], 0)
  for (let j = 0; j < n; j++) index.push(centre, top + j, top + ((j + 1) % n))

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return geometry
}

export function keycapGeometry(width) {
  return loft(width - 0.06, 0.94, [
    [0, 0, 0.1],
    [0.36, 0.07, 0.14],
    [0.45, 0.1, 0.15],
    [0.5, 0.16, 0.16],
  ])
}

// Origin at the bottom of the case
export function caseGeometry() {
  return loft(15.7, 5.7, [
    [0, 0.08, 0.3],
    [0.08, 0, 0.36],
    [0.47, 0, 0.36],
    [0.55, 0.07, 0.3],
  ])
}
