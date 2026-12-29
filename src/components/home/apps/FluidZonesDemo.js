'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Code2, Globe, Music, NotebookPen, PenTool, SquareTerminal } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'

const STEP = 220 // ms between two windows
const TRAVEL = 550 // ms that a window takes to reach its zone

/** `mess` is where each window starts. All boxes are [left, top, width, height] in % of the desktop. */
const WINDOWS = {
  editor: { Icon: Code2, color: '#8ab4ff', mess: [5, 9, 46, 56] },
  notes: { Icon: NotebookPen, color: '#ffd166', mess: [58, 5, 34, 44] },
  music: { Icon: Music, color: '#ff8fab', mess: [70, 38, 27, 40] },
  design: { Icon: PenTool, color: '#cba6f7', mess: [33, 20, 40, 50] },
  browser: { Icon: Globe, color: '#7bdff2', mess: [14, 34, 47, 50] },
  terminal: { Icon: SquareTerminal, color: '#a6e3a1', mess: [46, 48, 36, 38] },
}
const IDS = Object.keys(WINDOWS)

/** Windows in opening order, each with its zone */
const SCENES = {
  code: { editor: [1, 1.5, 56, 97], browser: [58, 1.5, 41, 54], terminal: [58, 57, 41, 41.5] },
  write: { notes: [27, 1.5, 46, 97], browser: [1, 1.5, 25, 97], music: [74, 1.5, 25, 97] },
  design: { design: [1, 1.5, 98, 62], notes: [1, 65, 48.5, 33.5], browser: [50.5, 65, 48.5, 33.5] },
}

/**
 * What FluidZones does, in a small desktop: one click takes every window to its zone.
 * The windows can be dragged with a mouse, to make a mess and launch the scene again.
 */
export function FluidZonesDemo() {
  const { t } = useLanguage()
  const areaRef = useRef(null)
  const timers = useRef([])
  const [scene, setScene] = useState(null)
  const [placed, setPlaced] = useState(0)
  const [showProgress, setShowProgress] = useState(false)
  const [moved, setMoved] = useState({}) // boxes of the windows dragged since the last launch
  const [dragging, setDragging] = useState(null)
  const [front, setFront] = useState(null)

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const order = scene ? Object.keys(SCENES[scene]) : []
  const done = scene && placed === order.length

  const launch = (next) => {
    timers.current.forEach(clearTimeout)
    const count = Object.keys(SCENES[next]).length
    setScene(next)
    setMoved({})
    setFront(null)
    setPlaced(0)
    setShowProgress(true)
    timers.current = Array.from({ length: count }, (_, i) =>
      setTimeout(() => setPlaced(i + 1), i * STEP + TRAVEL)
    )
    timers.current.push(setTimeout(() => setShowProgress(false), count * STEP + TRAVEL + 1400))
  }

  const boxOf = (id) => moved[id] ?? (scene ? SCENES[scene][id] : WINDOWS[id].mess)

  const startDrag = (event, id) => {
    // On touch screens a drag has to scroll the page
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const area = areaRef.current.getBoundingClientRect()
    const [left, top, width, height] = boxOf(id)
    setFront(id)
    setDragging({ id, x: event.clientX, y: event.clientY, area, box: [left, top, width, height] })
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const drag = (event) => {
    if (!dragging) return
    const { id, x, y, area, box } = dragging
    const left = box[0] + ((event.clientX - x) / area.width) * 100
    const top = box[1] + ((event.clientY - y) / area.height) * 100
    // The title bar never leaves the desktop
    const clamped = [Math.min(Math.max(left, 10 - box[2]), 90), Math.min(Math.max(top, 0), 90), box[2], box[3]]
    setMoved((all) => ({ ...all, [id]: clamped }))
  }

  return (
    <div>
      <div
        aria-hidden
        className="relative flex aspect-[4/3] select-none flex-col overflow-hidden rounded-xl border border-white/15 bg-[#241a14] bg-[radial-gradient(90%_90%_at_15%_0%,#8a3a12_0%,transparent_60%),radial-gradient(80%_90%_at_100%_100%,#4b3566_0%,transparent_65%)] shadow-[0_30px_70px_#0009] sm:aspect-[16/10]"
      >
        <div className="flex h-6 shrink-0 items-center gap-2 bg-black/45 px-3 text-xs text-white/85">
          <FluidZonesIcon className="h-3.5 w-3.5" plain />
          <span className="font-semibold">FluidZones</span>
          <span className="ml-auto tabular-nums">8:00</span>
        </div>

        <div ref={areaRef} className="relative min-h-0 flex-1">
          {IDS.map((id, i) => {
            const position = order.indexOf(id)
            const isOpen = !scene || position >= 0
            const [left, top, width, height] = boxOf(id) ?? WINDOWS[id].mess
            const held = dragging?.id === id
            return (
              <div
                key={id}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  width: `${width}%`,
                  height: `${height}%`,
                  zIndex: front === id ? 20 : i,
                  // A window that the scene does not use goes down to the Dock
                  transform: isOpen ? 'none' : 'translateY(60%) scale(.08)',
                  opacity: isOpen ? 1 : 0,
                  visibility: isOpen ? 'visible' : 'hidden',
                  transitionDelay: position > 0 && !moved[id] ? `${position * STEP}ms` : '0ms',
                }}
                className={`absolute flex flex-col overflow-hidden rounded-lg border border-white/15 bg-[#1b1714] shadow-[0_10px_30px_#0008] ${
                  held
                    ? ''
                    : 'transition-[left,top,width,height,transform,opacity,visibility] duration-[550ms] ease-[cubic-bezier(.22,1,.3,1)] motion-reduce:transition-none'
                }`}
              >
                <div
                  onPointerDown={(event) => startDrag(event, id)}
                  onPointerMove={drag}
                  onPointerUp={() => setDragging(null)}
                  onPointerCancel={() => setDragging(null)}
                  className={`flex h-6 shrink-0 items-center gap-1 bg-[#2b2521] px-2 ${held ? 'cursor-grabbing' : 'pointer-fine:cursor-grab'}`}
                >
                  <i className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                  <i className="h-2 w-2 rounded-full bg-[#febc2e]" />
                  <i className="h-2 w-2 rounded-full bg-[#28c840]" />
                  <span className="ml-1.5 truncate text-[0.6875rem] text-white/75">
                    {t(`home.fluidzones.windows.${id}`)}
                  </span>
                </div>
                <div className="relative min-h-0 flex-1 overflow-hidden">
                  <WindowContent id={id} />
                </div>
              </div>
            )
          })}

          {/* The app's own progress panel */}
          <ul
            className={`absolute bottom-3 left-1/2 z-30 w-44 -translate-x-1/2 rounded-lg border border-white/10 border-t-2 border-t-[#ff7a2f] bg-[#171310]/95 p-2 text-xs text-white transition-opacity duration-300 ${
              showProgress ? '' : 'pointer-events-none opacity-0'
            }`}
          >
            {order.map((id, i) => {
              const { Icon, color } = WINDOWS[id]
              return (
                <li key={id} className="flex items-center gap-2 px-1 py-1">
                  <Icon className="h-3.5 w-3.5" style={{ color }} />
                  {t(`home.fluidzones.windows.${id}`)}
                  <span
                    className={`ml-auto flex h-4 w-4 items-center justify-center rounded-full ${i < placed ? 'bg-[#ff7a2f] text-[#171310]' : 'border border-white/30'}`}
                  >
                    {i < placed && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mx-auto mb-1.5 mt-1 flex shrink-0 gap-1.5 rounded-xl border border-white/10 bg-white/10 px-2 pb-1 pt-1.5">
          {IDS.map((id) => {
            const { Icon, color } = WINDOWS[id]
            return (
              <span key={id} className="flex flex-col items-center gap-0.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#1b1714] sm:h-7 sm:w-7">
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" style={{ color }} />
                </span>
                <i className={`h-[3px] w-[3px] rounded-full bg-white ${!scene || order.includes(id) ? '' : 'opacity-0'}`} />
              </span>
            )
          })}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3" role="group" aria-label={t('home.fluidzones.launch')}>
        {Object.keys(SCENES).map((id) => {
          // Until something is launched, the first one is the call to action
          const main = scene ? scene === id : id === 'code'
          return (
            <button
              key={id}
              type="button"
              aria-pressed={scene === id}
              onClick={() => launch(id)}
              className={`min-h-11 rounded-[10px] px-5 font-medium transition-[filter,background-color] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff9a4d] ${
                main ? 'bg-[#ff7a2f] text-[#171310] hover:brightness-110' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {t(`home.fluidzones.scenes.${id}`)}
            </button>
          )
        })}
        <p role="status" className="basis-full text-[#c9bdb3] xl:basis-auto xl:pl-2">
          {done ? t('home.fluidzones.ready') : scene ? t('home.fluidzones.launching') : t('home.fluidzones.launch')}
          {done && <span className="hidden pointer-fine:inline"> {t('home.fluidzones.drag')}</span>}
        </p>
      </div>
    </div>
  )
}

const CODE = [
  ['#cba6f7', 34], ['#8ab4ff', 58], ['#a6e3a1', 46], ['#e8e0da', 70], ['#8ab4ff', 40], ['#ffd166', 62],
  ['#e8e0da', 30], ['#cba6f7', 52], ['#a6e3a1', 74], ['#e8e0da', 44], ['#8ab4ff', 60], ['#ffd166', 28],
]

function Line({ width, color = '#e8e0da', className = 'h-1.5 opacity-40' }) {
  return <i className={`block shrink-0 rounded-full ${className}`} style={{ width: `${width}%`, background: color }} />
}

/** Simple drawings, not copies of real apps */
function WindowContent({ id }) {
  const { t } = useLanguage()
  if (id === 'editor')
    return (
      <div className="flex h-full bg-[#1a1822]">
        <div className="flex w-1/4 flex-col gap-2.5 bg-black/25 p-2.5">
          {[70, 50, 80, 60, 45].map((width) => (
            <Line key={width} width={width} />
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-2.5 p-3">
          {CODE.map(([color, width], i) => (
            <span key={i} className="block shrink-0" style={{ paddingLeft: `${[0, 6, 12, 12, 6, 0][i % 6]}%` }}>
              <Line width={width} color={color} className="h-1.5 opacity-75" />
            </span>
          ))}
        </div>
      </div>
    )
  if (id === 'terminal')
    return (
      <p className="h-full whitespace-nowrap bg-[#0e1a1f] p-3 font-mono text-[0.6875rem] leading-5 text-[#d6e4e8]">
        <span className="text-[#a6e3a1]">~/dev</span> yarn dev
        <br />
        <span className="text-white/60">localhost:3000</span>
      </p>
    )
  if (id === 'browser')
    return (
      <div className="h-full bg-[#e2ebee]">
        <p className="truncate bg-white/80 px-3 py-1 text-[0.625rem] text-[#33505f]">aprendiendoando.com</p>
        <div className="flex flex-col gap-2 p-3">
          <p className="font-heading text-sm font-semibold leading-tight text-[#0a2233]">{t('home.title')}</p>
          <Line width={85} color="#0a2233" />
          <Line width={60} color="#0a2233" />
          <i className="mt-1 block h-4 w-14 shrink-0 rounded bg-[#ffc24b]" />
        </div>
      </div>
    )
  if (id === 'notes')
    return (
      <div className="flex h-full flex-col gap-2.5 bg-[#fff6dc] p-4">
        <Line width={55} color="#5c4711" className="mb-1 h-2.5 opacity-80" />
        {[92, 84, 95, 60, 0, 88, 94, 72, 90, 45].map((width, i) => (
          <Line key={i} width={width} color="#5c4711" />
        ))}
      </div>
    )
  if (id === 'design')
    return (
      <div className="relative h-full bg-[#f1eef6]">
        <i className="absolute left-[12%] top-[14%] h-[72%] w-[34%] rounded-lg bg-linear-to-br from-[#ff9a4d] to-[#c73700]" />
        <i className="absolute left-[50%] top-[14%] h-[33%] w-[24%] rounded-lg bg-[#cba6f7]" />
        <i className="absolute left-[50%] top-[53%] h-[33%] w-[24%] rounded-lg bg-[#2b2521]" />
        <i className="absolute left-[49%] top-[12%] h-[37%] w-[26%] border-2 border-[#3b82f6]" />
      </div>
    )
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 bg-linear-to-b from-[#5a2440] to-[#241019] p-3">
      <i className="block aspect-square w-[46%] max-w-24 rounded-lg bg-linear-to-br from-[#ff8fab] to-[#ffd166]" />
      <Line width={50} />
      <Line width={70} color="#ff8fab" className="h-1 opacity-90" />
    </div>
  )
}

/** The app's icon: three zones. `plain` leaves only the zones, as in the menu bar. */
export function FluidZonesIcon({ className, plain = false }) {
  if (plain)
    return (
      <svg viewBox="90 100 332 312" aria-hidden className={className} fill="currentColor">
        <rect x="90" y="100" width="180" height="312" rx="28" />
        <rect x="294" y="100" width="128" height="142" rx="22" />
        <rect x="294" y="270" width="128" height="142" rx="22" />
      </svg>
    )
  return (
    <svg viewBox="16 16 480 480" aria-hidden className={className}>
      <defs>
        <linearGradient id="fluidzones-amber" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FF9A4D" />
          <stop offset="1" stopColor="#C73700" />
        </linearGradient>
      </defs>
      <rect x="16" y="16" width="480" height="480" rx="110" fill="#2b221c" />
      <rect x="90" y="100" width="180" height="312" rx="28" fill="url(#fluidzones-amber)" />
      <rect x="294" y="100" width="128" height="142" rx="22" fill="#cba6f7" />
      <rect x="294" y="270" width="128" height="142" rx="22" fill="#F3F1EF" />
    </svg>
  )
}
