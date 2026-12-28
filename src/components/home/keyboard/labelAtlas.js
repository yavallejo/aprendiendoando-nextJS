import { CanvasTexture, SRGBColorSpace } from 'three'

const SIZE = 1024
const CELL = SIZE / 8

// One white glyph per cell, tinted by the material. Draws at once, then again with the web font.
export function createLabelAtlas(labels, fontFamily) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SIZE
  const ctx = canvas.getContext('2d')
  const family = `${fontFamily || 'system-ui'}, system-ui, sans-serif`

  const draw = () => {
    ctx.clearRect(0, 0, SIZE, SIZE)
    ctx.fillStyle = '#fff'
    ctx.textAlign = 'center'
    labels.forEach((label, i) => {
      if (!label) return
      const symbol = /[⌘⌥⌃⇧⇥⇪⏎⌫]/.test(label)
      const size = label === 'fn' ? 58 : symbol ? 78 : 76
      ctx.font = `600 ${size}px ${family}`
      const x = (i % 8) * CELL + CELL / 2
      const y = Math.floor(i / 8) * CELL + CELL / 2
      // Letters and digits share a baseline; symbols are centred on their own box.
      const box = ctx.measureText(/[A-ZÑ0-9]/.test(label) ? 'H' : label)
      ctx.fillText(label, x, y + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2)
    })
  }
  draw()

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace

  const ready = Promise.all([
    document.fonts.load(`600 76px ${family}`, 'AÑ0'),
    document.fonts.ready,
  ])
    .catch(() => {})
    .then(() => {
      draw()
      texture.needsUpdate = true
    })

  return { texture, ready }
}
