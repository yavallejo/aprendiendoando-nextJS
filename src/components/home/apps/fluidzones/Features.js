'use client'

import { useEffect, useRef, useState } from 'react'
import { Command } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { FluidZonesIcon } from '@/components/home/apps/fluidzones/Icon'
import { WindowContent } from '@/components/home/apps/fluidzones/WindowContent'

const COLS = 12
const ROWS = 8
const MIN = 3 // cells of the smallest zone
const APPS = ['editor', 'browser', 'terminal', 'music', 'notes', 'design']
const NINE = 9 * 60

/** Saved layouts. Each zone: app, monitor and [column, row, width, height] in cells. */
const LAYOUTS = [
  [
    ['editor', 0, [0, 0, 7, 8]],
    ['browser', 0, [7, 0, 5, 4]],
    ['terminal', 0, [7, 4, 5, 4]],
    ['music', 1, [1, 1, 10, 6]],
  ],
  [
    ['browser', 0, [0, 0, 3, 8]],
    ['notes', 0, [3, 0, 6, 8]],
    ['music', 0, [9, 0, 3, 8]],
    ['terminal', 1, [0, 0, 12, 8]],
  ],
  [
    ['design', 0, [0, 0, 12, 5]],
    ['notes', 0, [0, 5, 6, 3]],
    ['browser', 0, [6, 5, 6, 3]],
    ['music', 1, [0, 0, 6, 8]],
    ['terminal', 1, [6, 0, 6, 8]],
  ],
].map((layout) => layout.map(([app, monitor, box]) => ({ app, monitor, box })))

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

/** The zone between two cells, never smaller than MIN */
function boxBetween([c0, r0], [c1, r1]) {
  const w = Math.max(Math.abs(c1 - c0) + 1, MIN)
  const h = Math.max(Math.abs(r1 - r0) + 1, MIN)
  return [clamp(Math.min(c0, c1), 0, COLS - w), clamp(Math.min(r0, r1), 0, ROWS - h), w, h]
}

const overlaps = ([ac, ar, aw, ah], [bc, br, bw, bh]) => ac < bc + bw && bc < ac + aw && ar < br + bh && br < ar + ah

/** Adds a zone with the next free app. It replaces the zones it covers. */
function addZone(zones, monitor, box) {
  let kept = zones.filter((zone) => zone.monitor !== monitor || !overlaps(zone.box, box))
  if (kept.length === APPS.length) kept = kept.slice(1)
  const app = APPS.find((id) => !kept.some((zone) => zone.app === id))
  return [...kept, { app, monitor, box }]
}

const place = ([c, r, w, h]) => ({
  left: `calc(${(c / COLS) * 100}% + 3px)`,
  top: `calc(${(r / ROWS) * 100}% + 3px)`,
  width: `calc(${(w / COLS) * 100}% - 6px)`,
  height: `calc(${(h / ROWS) * 100}% - 6px)`,
})

function Monitor({ zones, opened, draft, ghost, time, className, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, ...props }) {
  const { t } = useLanguage()
  return (
    <div className={className} {...props}>
      <div className="overflow-hidden rounded-[1.25rem] border-[10px] border-[#171310] bg-[#171310] shadow-[0_40px_60px_-20px_#5a1c00a6]">
        <div className="flex h-6 items-center gap-2 px-2 text-xs text-white/85">
          <FluidZonesIcon className="h-3.5 w-3.5" plain />
          <span className="ml-auto tabular-nums">{time}</span>
        </div>
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          className="relative aspect-[16/10] select-none overflow-hidden rounded-lg bg-[#2a1d16] bg-[radial-gradient(#ffffff2e_1px,transparent_1.5px),radial-gradient(90%_90%_at_10%_0%,#6b2c0d_0%,transparent_60%),radial-gradient(80%_90%_at_100%_100%,#3b2a55_0%,transparent_65%)] [background-size:calc(100%/12)_calc(100%/8),auto,auto] pointer-fine:cursor-crosshair"
        >
          {zones.map(({ app, box, index }) => (
            <div key={app} style={place(box)} className="absolute rounded-lg border-2 border-dashed border-[#ff9a4d] bg-[#ff7a2f]/20">
              <span className="absolute inset-0 flex items-center justify-center font-heading text-3xl font-semibold text-[#ffa45c]">
                {index + 1}
              </span>
              <div
                className={`absolute -inset-0.5 flex flex-col overflow-hidden rounded-lg border border-white/15 bg-[#1c1815] shadow-[0_10px_30px_#0008] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.22,1,.3,1)] motion-reduce:transition-none ${
                  index < opened ? '' : 'translate-y-1/2 scale-[.15] opacity-0'
                }`}
              >
                <div className="flex h-5 shrink-0 items-center gap-1 bg-[#2b2521] px-2">
                  <i className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                  <i className="h-2 w-2 rounded-full bg-[#febc2e]" />
                  <i className="h-2 w-2 rounded-full bg-[#28c840]" />
                  <span className="ml-1 truncate text-[0.6875rem] text-white/75">{t(`home.fluidzones.windows.${app}`)}</span>
                </div>
                <div className="relative min-h-0 flex-1 overflow-hidden">
                  <WindowContent id={app} />
                </div>
              </div>
            </div>
          ))}
          {draft && (
            <div style={place(draft)} className="absolute z-10 rounded-lg border-2 border-[#ffd166] bg-[#ff7a2f]/45">
              {ghost && (
                <svg viewBox="0 0 24 34" className="absolute -bottom-6 -right-3 h-8" fill="#f3f1ef" stroke="#171310" strokeWidth="2" strokeLinejoin="round">
                  <path d="M2 2v25l6-6 5 11 5-2-5-11h8z" />
                </svg>
              )}
            </div>
          )}
        </div>
      </div>
      <i className="mx-auto block h-10 w-[26%] bg-[#171310] [clip-path:polygon(14%_0,86%_0,100%_100%,0_100%)] sm:h-14" />
    </div>
  )
}

/** A saved layout, drawn as its two monitors */
function LayoutIcon({ layout }) {
  return (
    <svg viewBox="0 0 62 24" aria-hidden className="h-6" fill="currentColor">
      {layout.map(({ app, monitor, box: [c, r, w, h] }) => {
        const [x, y, cell] = monitor ? [42, 10, 1.7] : [0, 0, 3]
        return <rect key={app} x={x + c * cell + 0.75} y={y + r * cell + 0.75} width={w * cell - 1.5} height={h * cell - 1.5} rx="1.5" />
      })}
    </svg>
  )
}

function Hint({ className = '', children }) {
  return (
    <span className={`font-sans text-[1.0625rem] font-medium leading-[1.3] tracking-normal text-[#171310] underline underline-offset-4 ${className}`}>
      {children}
    </span>
  )
}

/**
 * The zone editor, to try it: drag on a monitor to draw a zone and an app opens in it.
 * The clock and the shortcut launch whatever is drawn. The saved layouts do the same
 * for touch screens, where a drag has to scroll the page, and for the keyboard.
 */
export function Features() {
  const { t } = useLanguage()
  const text = (key) => t(`home.fluidzones.features.${key}`)
  const [zones, setZones] = useState(LAYOUTS[0].slice(0, 3))
  const [opened, setOpened] = useState(3) // how many zones have their window
  const [drawing, setDrawing] = useState(null) // { monitor, from, to, ghost }
  const [minutes, setMinutes] = useState(NINE)
  const monitorsRef = useRef(null)
  const timers = useRef([])
  const touched = useRef(false)
  const introduced = useRef(false)

  const stop = () => {
    touched.current = true
    timers.current.forEach(clearTimeout)
    timers.current = []
    setDrawing(null)
    setMinutes(NINE)
  }
  const after = (ms, run) => timers.current.push(setTimeout(run, ms))

  // Once, when the monitors are in view, the first zone of the second one draws itself
  useEffect(() => {
    const show = () => {
      const { monitor, box } = LAYOUTS[0][3]
      const [c, r, w, h] = box
      const finish = () => {
        introduced.current = true
        setDrawing(null)
        setZones((all) => addZone(all, monitor, box))
        after(150, () => setOpened(4))
      }
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData
      if (still) return finish()
      const steps = w - MIN
      for (let i = 0; i <= steps; i++) {
        const to = [c + MIN - 1 + i, r + MIN - 1 + Math.round((i / steps) * (h - MIN))]
        after(400 + i * 110, () => setDrawing({ monitor, from: [c, r], to, ghost: true }))
      }
      after(400 + steps * 110 + 450, finish)
    }
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        seen.disconnect()
        if (!touched.current) show()
      },
      { threshold: 0.6 }
    )
    seen.observe(monitorsRef.current)
    return () => {
      seen.disconnect()
      timers.current.forEach(clearTimeout)
    }
  }, [])

  // The clock and the keys sit below the monitors, which may be off screen on a phone
  const reveal = () => {
    const { top, height } = monitorsRef.current.getBoundingClientRect()
    if (top + height / 2 > 100) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    monitorsRef.current.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' })
  }

  const openAll = (count, delay) => {
    setOpened(0)
    for (let i = 1; i <= count; i++) after(delay + i * 170, () => setOpened(i))
  }

  const load = (layout) => {
    stop()
    setZones(layout)
    openAll(layout.length, 250)
  }

  // The first layout stands in when nothing is drawn or its last zone was still drawing itself
  const current = () => (zones.length && (touched.current || introduced.current) ? zones : LAYOUTS[0])

  const launch = () => {
    reveal()
    load(current())
  }

  /** Three minutes to nine, and then it launches itself */
  const skipToNine = () => {
    const next = current()
    stop()
    reveal()
    setZones(next)
    setMinutes(NINE - 3)
    for (let i = 1; i <= 3; i++) after(i * 350, () => setMinutes(NINE - 3 + i))
    openAll(next.length, 1100)
  }

  const cellAt = (event) => {
    const area = event.currentTarget.getBoundingClientRect()
    return [
      clamp(Math.floor(((event.clientX - area.left) / area.width) * COLS), 0, COLS - 1),
      clamp(Math.floor(((event.clientY - area.top) / area.height) * ROWS), 0, ROWS - 1),
    ]
  }
  const startDrawing = (event, monitor) => {
    if (event.pointerType === 'touch' || event.button !== 0) return
    stop()
    setOpened(zones.length)
    event.currentTarget.setPointerCapture(event.pointerId)
    const cell = cellAt(event)
    setDrawing({ monitor, from: cell, to: cell })
  }
  const draw = (event) => {
    if (!drawing || drawing.ghost) return
    const to = cellAt(event)
    if (to[0] !== drawing.to[0] || to[1] !== drawing.to[1]) setDrawing({ ...drawing, to })
  }
  const finishDrawing = () => {
    if (!drawing || drawing.ghost) return
    const next = addZone(zones, drawing.monitor, boxBetween(drawing.from, drawing.to))
    setDrawing(null)
    setZones(next)
    setOpened(next.length - 1)
    after(60, () => setOpened(next.length))
  }

  const time = `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`
  const numbered = zones.map((zone, index) => ({ ...zone, index }))
  const monitor = (id, className) => (
    <Monitor
      className={className}
      zones={numbered.filter((zone) => zone.monitor === id)}
      opened={opened}
      draft={drawing?.monitor === id ? boxBetween(drawing.from, drawing.to) : null}
      ghost={drawing?.ghost}
      time={time}
      onPointerDown={(event) => startDrawing(event, id)}
      onPointerMove={draw}
      onPointerUp={finishDrawing}
      onPointerCancel={() => setDrawing(null)}
    />
  )
  const focus = 'focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#171310]'

  return (
    <div className="relative rounded-[2.5rem] bg-linear-to-br from-[#ffa45c] to-[#f2691f] text-[#171310] lg:rounded-[4rem]">
      <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-24">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-16">
          <h4 className="max-w-[12ch] text-balance text-[clamp(2.75rem,6.4vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-[#171310]">
            {text('zones.title')}
          </h4>
          <p className="mt-6 max-w-[34ch] text-[1.125rem] leading-[1.5] lg:mb-2 lg:mt-0">{text('zones.text')}</p>
        </div>

        <div ref={monitorsRef} aria-hidden className="mt-10 flex scroll-mt-24 flex-col items-center gap-6 sm:flex-row sm:items-end lg:mt-16 lg:gap-10">
          {monitor(0, 'w-full sm:w-auto sm:flex-[1.75]')}
          {monitor(1, 'w-[70%] sm:w-auto sm:flex-1')}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <p className="basis-full text-[1.0625rem] font-medium sm:mr-auto sm:basis-auto">
            <span className="hidden pointer-fine:inline">{text('zones.draw')}</span>
            <span className="pointer-fine:hidden">{text('zones.pick')}</span>
          </p>
          {LAYOUTS.map((layout, i) => (
            <button
              key={i}
              type="button"
              onClick={() => load(layout)}
              aria-label={`${text('zones.layout')} ${i + 1}`}
              className={`flex min-h-12 items-center rounded-[10px] bg-[#171310]/12 px-4 transition-colors hover:bg-[#171310] hover:text-[#ffa45c] ${focus}`}
            >
              <LayoutIcon layout={layout} />
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              stop()
              setZones([])
              setOpened(0)
            }}
            className={`min-h-12 font-medium sm:px-2 underline underline-offset-4 ${focus}`}
          >
            {text('zones.clear')}
          </button>
        </div>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <button
              type="button"
              onClick={skipToNine}
              aria-label={text('schedule.action')}
              className={`flex items-end gap-5 rounded-xl text-left font-heading text-[clamp(5.5rem,11vw,9.5rem)] font-semibold tabular-nums leading-[0.8] tracking-[-0.06em] transition-transform active:scale-[.98] ${focus}`}
            >
              {time}
              <Hint>{text('schedule.press')}</Hint>
            </button>
            <h4 className="mt-8 text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.08] text-[#171310]">{text('schedule.title')}</h4>
            <p className="mt-3 max-w-[38ch] text-[1.0625rem] leading-[1.5]">{text('schedule.text')}</p>
          </div>
          <div>
            <button
              type="button"
              onClick={launch}
              aria-label={text('anywhere.action')}
              className={`group flex items-end gap-3 text-left rounded-[1.5rem] font-heading text-[clamp(2.5rem,4.5vw,3.75rem)] font-semibold leading-none text-[#ffa45c] ${focus}`}
            >
              {[<Command key="command" className="h-[0.8em] w-[0.8em]" aria-hidden />, 1].map((label, i) => (
                <span
                  key={i}
                  className="flex h-[clamp(4.4rem,8.8vw,7.6rem)] w-[clamp(4.4rem,8.8vw,7.6rem)] items-center justify-center rounded-[1.5rem] bg-[#171310] shadow-[0_10px_0_#7a2c08] transition-[transform,box-shadow] duration-100 group-active:translate-y-2 group-active:shadow-[0_2px_0_#7a2c08]"
                >
                  {label}
                </span>
              ))}
              <Hint className="ml-2">{text('anywhere.press')}</Hint>
            </button>
            <h4 className="mt-8 text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.08] text-[#171310]">{text('anywhere.title')}</h4>
            <p className="mt-3 max-w-[38ch] text-[1.0625rem] leading-[1.5]">{text('anywhere.text')}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
