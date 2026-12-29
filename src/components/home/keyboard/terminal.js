import { CanvasTexture, SRGBColorSpace } from 'three'

/** One command per topic, taken from its articles. Juegos has none, so it shows its address. */
const COMMANDS = {
  g: ['git merge', '--abort'],
  t: ['nvm install', '--lts'],
  r: ['caffeinate', '-di'],
  c: ['/create-rule'],
  v: ['php -l', 'prueba.php'],
  w: ['brew install', '--cask local'],
  j: ['/games', '/word-float'],
}

export const SCREEN = { x: 2.55, z: -0.35, w: 7.2, d: 5.4 }
const WIDTH = 1024
const UNIT = WIDTH / SCREEN.w
const FIRST_DELAY = 0.35
const PER_KEY = 0.062

// The key that types each character on the Spanish layout of the board.
function keyFor(char) {
  if (/[a-z]/.test(char)) return `Key${char.toUpperCase()}`
  return { ' ': 'Space', '-': 'Slash', '.': 'Period', '/': 'Digit7' }[char]
}

/** Types the command of a topic on a texture. `onKey` gets the id of each key as it is typed. */
export function createTerminal(onKey) {
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = Math.round(SCREEN.d * UNIT)
  const ctx = canvas.getContext('2d')
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace

  let lines = []
  let total = 0
  let typed = 0
  let wait = 0

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = '#fff'
    ctx.textBaseline = 'alphabetic'
    ctx.font = `500 ${0.92 * UNIT}px ui-monospace, 'SF Mono', Menlo, Consolas, monospace`
    let left = typed
    lines.forEach((line, i) => {
      if (left > 0) ctx.fillText(line.slice(0, left), 0, (1.05 + i * 1.3) * UNIT, canvas.width)
      left -= line.length + 1
    })
    texture.needsUpdate = true
  }

  return {
    texture,
    start(topic) {
      lines = COMMANDS[topic] ?? []
      total = lines.join(' ').length
      typed = 0
      wait = FIRST_DELAY
      draw()
    },
    clear() {
      lines = []
      total = typed = 0
      draw()
    },
    /** Returns true while there is something left to type. */
    advance(dt) {
      if (typed >= total) return false
      wait -= dt
      while (wait <= 0 && typed < total) {
        const char = lines.join(' ')[typed++]
        onKey(keyFor(char))
        // Uneven, as hands are, but the same every time.
        wait += PER_KEY * (char === ' ' ? 1.9 : 0.8 + ((typed * 7) % 5) * 0.12)
        draw()
      }
      return true
    },
  }
}
