// Units: 1 = one key pitch. x right, z toward the viewer, board centred on the origin.
export const TOPIC_KEYS = ['g', 't', 'r', 'c', 'v', 'w', 'j']

const chars = (labels, codes) => labels.split(' ').map((label, i) => ({ id: codes[i], label, w: 1 }))
const letters = (text) => chars(text.split('').join(' '), [...text].map((l) => `Key${l}`))
const mod = (id, label, w) => ({ id, label, w, kind: 'mod' })

const ROWS = [
  [
    ...chars('º 1 2 3 4 5 6 7 8 9 0 \' ¡', ['Backquote', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal']),
    mod('Backspace', '⌫', 2),
  ],
  [
    mod('Tab', '⇥', 1.5),
    ...letters('QWERTYUIOP'),
    ...chars('[ ]', ['BracketLeft', 'BracketRight']),
    mod('Backslash', '\\', 1.5),
  ],
  [
    mod('CapsLock', '⇪', 1.75),
    ...letters('ASDFGHJKL'),
    ...chars('Ñ ´', ['Semicolon', 'Quote']),
    mod('Enter', '⏎', 2.25),
  ],
  [
    mod('ShiftLeft', '⇧', 2.25),
    ...letters('ZXCVBNM'),
    ...chars(', . -', ['Comma', 'Period', 'Slash']),
    mod('ShiftRight', '⇧', 2.75),
  ],
  [
    mod('ControlLeft', '⌃', 1.25),
    mod('AltLeft', '⌥', 1.25),
    mod('MetaLeft', '⌘', 1.5),
    { id: 'Space', label: '', w: 6, kind: 'space' },
    mod('MetaRight', '⌘', 1.5),
    mod('AltRight', '⌥', 1.25),
    mod('ControlRight', '⌃', 1.25),
    mod('Fn', 'fn', 1),
  ],
]

export const KEYS = ROWS.flatMap((row, r) => {
  let run = 0
  return row.map((key) => {
    const x = run + key.w / 2 - 7.5
    run += key.w
    const letter = key.id.startsWith('Key') ? key.id.slice(3).toLowerCase() : ''
    const topic = TOPIC_KEYS.includes(letter)
    return { ...key, code: key.id, x, z: r - 2, kind: topic ? 'topic' : key.kind || 'key', topic: topic ? letter : null }
  })
})

// The terminal window: where each key lands (parallel to KEYS) and the order it leaves in.
function buildWindow() {
  const byId = new Map(KEYS.map((key, i) => [key.id, i]))
  const slots = new Array(KEYS.length)
  const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i)

  // A horizontal edge: corner, wide keys filling 11u, corner. Corners are filled later.
  const edge = (z, ids) => {
    let left = -5.5
    const wide = ids.map((id) => {
      const i = byId.get(id)
      const x = left + KEYS[i].w / 2
      left += KEYS[i].w
      return { i, x, z }
    })
    return [{ x: -6, z }, ...wide, { x: 6, z }]
  }

  const top = edge(-6.5, ['ShiftRight', 'Enter', 'ShiftLeft', 'ControlLeft', 'AltLeft', 'AltRight'])
  const bottom = edge(6.5, ['Backspace', 'Tab', 'Backslash', 'CapsLock', 'MetaLeft', 'MetaRight', 'ControlRight'])
  const zs = range(0, 11).map((i) => i - 5.5)

  // Clockwise from the top left, so the frame is drawn like a stroke.
  const frame = [
    ...top,
    ...zs.map((z) => ({ x: 7, z })),
    ...bottom.reverse(),
    ...zs.map((z) => ({ x: -7, z })).reverse(),
  ]
  const title = range(-6, 6).filter((x) => x !== -3).map((x) => ({ x, z: -5.5 }))
  const chevron = [-5, -4, -3, -2, -3, -4, -5].map((x, n) => ({ i: byId.get(`Key${TOPIC_KEYS[n].toUpperCase()}`), x, z: n - 2.5 }))
  const space = { i: byId.get('Space'), x: 2.25, z: 3.5 }
  const order = [...frame, ...title, ...chevron, space]

  // The other one-unit keys keep their angle around the centre, which keeps paths from crossing.
  const angle = (p) => Math.atan2(p.z, p.x)
  const free = order.filter((p) => p.i === undefined).sort((a, b) => angle(a) - angle(b))
  const taken = new Set(order.map((p) => p.i))
  KEYS.map((key, i) => ({ ...key, i }))
    .filter((key) => !taken.has(key.i))
    .sort((a, b) => angle(a) - angle(b))
    .forEach((key, n) => { free[n].i = key.i })

  order.forEach((p, n) => {
    slots[p.i] = {
      x: p.x,
      z: p.z,
      delay: n / (order.length - 1),
      prompt: n >= frame.length + title.length,
      // The first three keys of the title bar shrink into window buttons.
      button: n >= frame.length && n < frame.length + 3,
    }
  })
  return slots
}

export const WINDOW_SLOTS = buildWindow()
