import { BufferGeometry, Float32BufferAttribute } from 'three'

const CORNER_POINTS = 5
const EDGE_POINTS = 5
const DISH = 0.05
export const CAP_TOP = 0.5

// Counter-clockwise seen from above, so the lofted faces point outwards.
function ring(w, d, radius, y) {
  const corners = [[1, -1], [-1, -1], [-1, 1], [1, 1]]
  const outline = corners.flatMap(([sx, sz], c) =>
    Array.from({ length: CORNER_POINTS }, (_, i) => {
      const a = (c + i / (CORNER_POINTS - 1)) * (Math.PI / 2)
      return [sx * (w / 2 - radius) + Math.cos(a) * radius, sz * (d / 2 - radius) - Math.sin(a) * radius]
    }),
  )
  // Straight edges get points too, so the top can curve.
  return outline.flatMap(([x, z], i) => {
    if (i % CORNER_POINTS !== CORNER_POINTS - 1) return [x, y, z]
    const [nx, nz] = outline[(i + 1) % outline.length]
    return Array.from({ length: EDGE_POINTS }, (_, k) => {
      const t = k / EDGE_POINTS
      return [x + (nx - x) * t, y, z + (nz - z) * t]
    }).flat()
  })
}

// profile: [y, inset, cornerRadius] from the bottom up. Group 0 is the walls, group 1 the last face.
function loft(w, d, profile, bend) {
  const last = profile[profile.length - 1]
  // A flat last face repeats its ring, so its normals are not shared with the walls.
  const rings = [...profile, ...(bend ? [] : [last])].map(([y, inset, r]) => ring(w - inset * 2, d - inset * 2, r, y))
  const n = (CORNER_POINTS - 1 + EDGE_POINTS) * 4
  const positions = rings.flat()
  const index = []
  for (let i = 0; i < profile.length - 1; i++) {
    for (let j = 0; j < n; j++) {
      const a = i * n + j
      const b = i * n + ((j + 1) % n)
      index.push(a, b, b + n, a, b + n, a + n)
    }
  }
  const walls = index.length
  const top = (rings.length - 1) * n
  const centre = positions.length / 3
  positions.push(0, last[0], 0)
  for (let j = 0; j < n; j++) index.push(centre, top + j, top + ((j + 1) % n))
  if (bend) for (let i = 0; i < positions.length; i += 3) positions[i + 1] += bend(positions[i], positions[i + 1])

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setIndex(index)
  geometry.addGroup(0, walls, 0)
  geometry.addGroup(walls, index.length - walls, 1)
  geometry.computeVertexNormals()
  return geometry
}

/** Height of the dished top at x: a cylinder along the finger, as on real keycaps. */
export const dish = (x, half) => -DISH * Math.max(0, 1 - (x / half) ** 2)

export function keycapGeometry(width) {
  const w = width - 0.06
  const half = w / 2 - 0.16
  // The space bar curves the other way.
  const curve = width === 6 ? (x) => 0.045 * Math.max(0, 1 - (x / half) ** 2) - 0.02 : (x) => dish(x, half)
  const geometry = loft(w, 0.94, [
    [-0.02, 0, 0.09],
    [0.3, 0.07, 0.13],
    [0.42, 0.105, 0.15],
    [0.475, 0.125, 0.16],
    [CAP_TOP, 0.165, 0.16],
    [CAP_TOP, 0.24, 0.13],
    [CAP_TOP, 0.34, 0.08],
    [CAP_TOP, 0.42, 0.03],
  ], (x, y) => curve(x) * Math.min(1, Math.max(0, (y - 0.42) / 0.08)))
  geometry.clearGroups()
  return geometry
}

export const CASE = { w: 16.2, d: 6.2, floor: 0.7 }

// Origin at the bottom. A raised rim around a well: the last face is the floor the keys stand on.
export function caseGeometry() {
  return loft(CASE.w, CASE.d, [
    [0, 0.16, 0.4],
    [0.12, 0, 0.5],
    [0.82, 0, 0.5],
    [0.92, 0.05, 0.46],
    [0.96, 0.14, 0.4],
    [0.96, 0.44, 0.2],
    [0.92, 0.52, 0.16],
    [CASE.floor, 0.54, 0.15],
  ])
}
