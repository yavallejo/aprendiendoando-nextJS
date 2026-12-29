'use client'

import { useEffect, useImperativeHandle, useRef } from 'react'

const ACCENT = [253, 121, 51]
const TINTS = [
  { until: 0.68, color: [235, 233, 228], alpha: 0.09 },
  { until: 0.88, color: ACCENT, alpha: 0.16 },
  { until: 0.95, color: [203, 166, 247], alpha: 0.13 },
  { until: 1, color: [40, 168, 180], alpha: 0.13 },
]
const SNAP = 0.55 // s to form the zones
const HOLD = 0.75
const DISPERSE = 1.1
const POINTER_RADIUS = 190
const RISE = 112 // px of the canvas above the block, as in its -top-28

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const lerp = (a, b, t) => a + (b - a) * t
const easeOut = (t) => 1 - (1 - t) ** 4

function makeSquares(w, h) {
  const count = clamp(Math.round((w * h) / 9000), 36, 130)
  return Array.from({ length: count }, () => {
    const roll = Math.random()
    const { color, alpha } = TINTS.find(({ until }) => roll <= until)
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      vx: 0,
      vy: 0,
      size: 6 + Math.random() * Math.random() * 18,
      rot: (Math.random() - 0.5) * 0.9,
      spin: (Math.random() - 0.5) * 0.25,
      speed: 12 + Math.random() * 22,
      dir: Math.random() < 0.5 ? 1 : -1,
      color,
      alpha: alpha * (0.8 + Math.random() * 0.6),
      stroke: Math.random() < 0.3,
      seed: Math.random() * 100,
      focus: 0,
      target: null,
      delay: 0,
    }
  })
}

/** Evenly spaced points along the edges of the zones */
function outline(zones, count) {
  const total = zones.reduce((sum, z) => sum + 2 * (z.w + z.h), 0)
  const gap = total / count
  const points = []
  for (const { x, y, w, h } of zones) {
    for (let d = 0; d < 2 * (w + h); d += gap) {
      if (d < w) points.push([x + d, y])
      else if (d < w + h) points.push([x + w, y + d - w])
      else if (d < 2 * w + h) points.push([x + w - (d - w - h), y + h])
      else points.push([x, y + h - (d - 2 * w - h)])
    }
  }
  return points
}

/**
 * The squares of the hero of fluidzones.com. They drift, light up near the pointer and,
 * when `form(zones)` is called with DOM rects, line up as those zones and scatter again.
 * It moves only on screen; with reduced motion or data saver it is a still drawing.
 */
export function Field({ ref, textRef, screenRef }) {
  const canvasRef = useRef(null)
  const formRef = useRef(null)
  useImperativeHandle(ref, () => ({ form: (zones) => formRef.current?.(zones) }), [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const still =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(navigator.connection?.saveData)

    let w = 0
    let h = 0
    let squares = []
    let text = null
    let screen = null
    let zones = []
    let formed = Infinity // s since the zones were asked for
    let pointer = null
    let time = 0
    let last = 0
    let frame = 0
    let onScreen = false

    const relative = (rect) => {
      const box = canvas.getBoundingClientRect()
      return { x: rect.left - box.left, y: rect.top - box.top, w: rect.width, h: rect.height }
    }
    const inside = (box, x, y, pad = 0) =>
      box && x > box.x - pad && x < box.x + box.w + pad && y > box.y - pad && y < box.y + box.h + pad

    const draw = (dt) => {
      ctx.clearRect(0, 0, w, h)
      const forming = formed < SNAP + HOLD + DISPERSE
      const out = clamp((formed - SNAP - HOLD) / DISPERSE, 0, 1)

      if (forming) {
        const strength = Math.min(clamp(formed / SNAP, 0, 1), 1 - clamp(out * 2, 0, 1))
        ctx.strokeStyle = `rgba(${ACCENT},${0.75 * strength})`
        ctx.fillStyle = `rgba(${ACCENT},${0.14 * strength})`
        ctx.lineWidth = 1.5
        for (const zone of zones) {
          ctx.beginPath()
          ctx.roundRect(zone.x, zone.y, zone.w, zone.h, 8)
          ctx.fill()
          ctx.stroke()
        }
      }

      for (const sq of squares) {
        const angle =
          Math.sin(sq.x * 0.0016 + time * 0.13 + sq.seed * 0.7) * 1.9 +
          Math.cos(sq.y * 0.0021 - time * 0.1 + sq.seed * 0.3) * 1.35
        const ease = Math.min(1, dt * 1.5)
        sq.vx += ((Math.cos(angle) * 0.6 + sq.dir * 0.75) * sq.speed - sq.vx) * ease
        sq.vy += (Math.sin(angle) * sq.speed * 0.7 - sq.vy) * ease
        sq.x = (((sq.x + sq.vx * dt + 40) % (w + 80)) + w + 80) % (w + 80) - 40
        sq.y = (((sq.y + sq.vy * dt + 40) % (h + 80)) + h + 80) % (h + 80) - 40
        sq.rot += sq.spin * dt

        const snap = forming && sq.target ? easeOut(clamp((formed - sq.delay) / (SNAP - 0.15), 0, 1)) * (1 - easeOut(out)) : 0
        const x = sq.target ? lerp(sq.x, sq.target[0], snap) : sq.x
        const y = sq.target ? lerp(sq.y, sq.target[1], snap) : sq.y

        const near = pointer ? clamp(1 - Math.hypot(x - pointer.x, y - pointer.y) / POINTER_RADIUS, 0, 1) : 0
        sq.focus += (near * near * (3 - 2 * near) - sq.focus) * Math.min(1, dt * (near > sq.focus ? 12 : 4))

        // Quiet behind the text, and out of the demo's screen unless they form its zones
        const quiet = inside(text, x, y, 16) ? 0.35 : inside(screen, x, y) ? 0 : 1
        // They fade near the top and the bottom, so the canvas has no visible edge
        const edge = clamp(Math.min(y, h - y) / 90, 0, 1)
        // Over the page, which can be light, they are orange and stronger
        const outside = clamp((RISE + 24 - y) / 48, 0, 1)
        const alpha = Math.max(clamp(sq.alpha + sq.focus * 0.75 + outside * 0.55, 0, 0.95) * quiet * edge, snap * 0.95)
        if (alpha < 0.01) continue
        const mix = Math.max(sq.focus * 0.9, snap, outside)
        const color = sq.color.map((c, i) => Math.round(lerp(c, ACCENT[i], mix)))
        const size = lerp(sq.size * (1 + sq.focus * 0.6), 9, snap)

        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(sq.rot * (1 - snap))
        if (sq.focus * quiet * edge > 0.15) {
          ctx.shadowColor = `rgba(${ACCENT},.9)`
          ctx.shadowBlur = 22 * sq.focus
        }
        ctx.beginPath()
        ctx.roundRect(-size / 2, -size / 2, size, size, Math.min(3.5, size * 0.28))
        if (sq.stroke && snap < 0.5) {
          ctx.strokeStyle = `rgba(${color},${alpha})`
          ctx.stroke()
        } else {
          ctx.fillStyle = `rgba(${color},${alpha})`
          ctx.fill()
        }
        ctx.restore()
      }
    }

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      time += dt
      formed += dt
      draw(dt)
      frame = requestAnimationFrame(tick)
    }
    const update = () => {
      cancelAnimationFrame(frame)
      if (still || !onScreen || document.hidden) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const resize = () => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (width === 0) return
      if (squares.length === 0 || Math.abs(width - w) > 80) squares = makeSquares(width, height)
      w = width
      h = height
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(w * ratio)
      canvas.height = Math.round(h * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      text = relative(textRef.current.getBoundingClientRect())
      screen = relative(screenRef.current.getBoundingClientRect())
      formed = Infinity
      draw(0)
    }

    formRef.current = (rects) => {
      if (still) return
      zones = rects.map(relative)
      const points = outline(zones, squares.length)
      for (let i = points.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[points[i], points[j]] = [points[j], points[i]]
      }
      squares.forEach((sq, i) => {
        sq.target = points[i] ?? null
        sq.delay = Math.random() * 0.15
      })
      formed = 0
    }

    const move = (event) => {
      if (event.pointerType !== 'mouse') return
      const box = canvas.getBoundingClientRect()
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top }
    }
    const leave = () => {
      pointer = null
    }
    const seen = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      update()
    })
    const sized = new ResizeObserver(resize)
    const parent = canvas.parentElement
    sized.observe(canvas)
    seen.observe(canvas)
    document.addEventListener('visibilitychange', update)
    parent.addEventListener('pointermove', move)
    parent.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      formRef.current = null
      sized.disconnect()
      seen.disconnect()
      document.removeEventListener('visibilitychange', update)
      parent.removeEventListener('pointermove', move)
      parent.removeEventListener('pointerleave', leave)
    }
  }, [textRef, screenRef])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute -top-28 left-0 z-10 h-[calc(100%+7rem)] w-full" />
}
