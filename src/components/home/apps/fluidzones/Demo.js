'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Code2, Globe, Music, NotebookPen, PenTool, SquareTerminal } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { FluidZonesIcon } from '@/components/home/apps/fluidzones/Icon'
import { WindowContent } from '@/components/home/apps/fluidzones/WindowContent'

const LEAD = 420 // ms for the squares to form the zones before the windows leave
const STEP = 220 // ms between two windows
const TRAVEL = 550 // ms that a window takes to reach its zone

/** `mess` is where each window starts. All boxes are [left, top, width, height] in % of the desktop. */
const WINDOWS = {
  editor: { Icon: Code2, color: '#ff7a2f', mess: [5, 9, 46, 56] },
  notes: { Icon: NotebookPen, color: '#ffd166', mess: [58, 5, 34, 44] },
  music: { Icon: Music, color: '#94d692', mess: [70, 38, 27, 40] },
  design: { Icon: PenTool, color: '#cba6f7', mess: [33, 20, 40, 50] },
  browser: { Icon: Globe, color: '#6aa2f0', mess: [14, 34, 47, 50] },
  terminal: { Icon: SquareTerminal, color: '#f3f1ef', mess: [46, 48, 36, 38] },
}
const IDS = Object.keys(WINDOWS)

/** Windows in opening order, each with its zone */
const SCENES = {
  code: { editor: [1, 1.5, 56, 97], browser: [58, 1.5, 41, 54], terminal: [58, 57, 41, 41.5] },
  write: { notes: [27, 1.5, 46, 97], browser: [1, 1.5, 25, 97], music: [74, 1.5, 25, 97] },
  design: { design: [1, 1.5, 98, 62], notes: [1, 65, 48.5, 33.5], browser: [50.5, 65, 48.5, 33.5] },
}

/** Name of each zone, for its label */
const ZONES = {
  code: { editor: 'left', browser: 'topRight', terminal: 'bottomRight' },
  write: { notes: 'center', browser: 'left', music: 'right' },
  design: { design: 'top', notes: 'bottomLeft', browser: 'bottomRight' },
}

function AppTile({ id, className }) {
  const { Icon, color } = WINDOWS[id]
  return (
    <span className={`flex shrink-0 items-center justify-center text-[#171310] ${className}`} style={{ background: color }}>
      <Icon className="h-[60%] w-[60%]" strokeWidth={2.25} />
    </span>
  )
}

/**
 * What FluidZones does, in a small desktop: one click takes every window to its zone.
 * The windows can be dragged with a mouse, to make a mess and launch the scene again.
 * `onLaunch` gets the zones as DOM rects, for the squares behind the section.
 */
export function FluidZonesDemo({ screenRef, onLaunch }) {
  const { t } = useLanguage()
  const areaRef = useRef(null)
  const timers = useRef([])
  const [scene, setScene] = useState(null)
  const [placed, setPlaced] = useState(0)
  const [showProgress, setShowProgress] = useState(false)
  const [moved, setMoved] = useState({}) // boxes of the windows dragged since the last launch
  const [dragging, setDragging] = useState(null)
  const [front, setFront] = useState(null)
  const [closed, setClosed] = useState(false)

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const order = scene ? Object.keys(SCENES[scene]) : []
  const done = scene && !closed && placed === order.length

  /** `boxes`: where to put the windows that are not going to their zone */
  const launch = (next, boxes = {}) => {
    timers.current.forEach(clearTimeout)
    const zones = Object.entries(SCENES[next]).map(([id, zone]) => boxes[id] ?? zone)
    const area = areaRef.current.getBoundingClientRect()
    onLaunch(
      zones.map(([left, top, width, height]) => ({
        left: area.left + (area.width * left) / 100,
        top: area.top + (area.height * top) / 100,
        width: (area.width * width) / 100,
        height: (area.height * height) / 100,
      }))
    )
    setScene(next)
    setClosed(false)
    setMoved(boxes)
    setFront(null)
    setPlaced(0)
    setShowProgress(true)
    timers.current = zones.map((_, i) => setTimeout(() => setPlaced(i + 1), LEAD + i * STEP + TRAVEL))
    timers.current.push(setTimeout(() => setShowProgress(false), LEAD + zones.length * STEP + TRAVEL + 1600))
  }

  const close = () => {
    timers.current.forEach(clearTimeout)
    setShowProgress(false)
    setClosed(true)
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
        ref={screenRef}
        aria-hidden
        className="relative flex aspect-[4/3] select-none flex-col overflow-hidden rounded-xl border-2 border-[#6b605a] bg-[#1f1814] bg-[radial-gradient(90%_90%_at_10%_0%,#6b2c0d_0%,transparent_60%),radial-gradient(80%_90%_at_100%_100%,#3b2a55_0%,transparent_65%)] shadow-[0_30px_80px_#000a] sm:aspect-[16/10]"
      >
        <div className="flex h-6 shrink-0 items-center gap-2 bg-black/45 px-3 text-xs text-white/85">
          <FluidZonesIcon className="h-3.5 w-3.5" plain />
          <span className="font-semibold">FluidZones</span>
          <span className="ml-auto tabular-nums">8:00</span>
        </div>

        <div ref={areaRef} className="relative min-h-0 flex-1">
          {IDS.map((id, i) => {
            const position = order.indexOf(id)
            const isOpen = !closed && (!scene || position >= 0)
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
                  transitionDelay: showProgress && position >= 0 ? `${LEAD + position * STEP}ms` : '0ms',
                }}
                className={`absolute flex flex-col overflow-hidden rounded-lg border border-white/15 bg-[#1c1815] shadow-[0_10px_30px_#0008] ${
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
                {position >= 0 && (
                  <span
                    className={`absolute right-2 top-8 hidden rounded-full border border-[#ff7a2f] bg-[#171310]/90 px-2.5 py-0.5 text-[0.6875rem] text-white transition-opacity duration-300 sm:block ${
                      showProgress && position < placed ? '' : 'opacity-0'
                    }`}
                  >
                    {t(`home.fluidzones.zones.${ZONES[scene][id]}`)}
                  </span>
                )}
              </div>
            )
          })}

          {/* The app's own progress panel */}
          <div
            className={`pointer-events-none absolute left-1/2 top-1/2 z-30 w-[min(15rem,80%)] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-white/15 bg-[#171310]/95 p-3.5 text-xs text-white shadow-[0_20px_50px_#000a] transition-opacity duration-300 ${
              showProgress ? '' : 'opacity-0'
            }`}
          >
            <p className="font-heading text-sm font-semibold">
              {scene && t(`home.fluidzones.scenes.${scene}`)}
            </p>
            <p className="mt-0.5 text-[#c9bdb3]">{t(done ? 'home.fluidzones.ready' : 'home.fluidzones.launching')}</p>
            <i className="mt-2 block h-0.5 overflow-hidden rounded-full bg-white/15">
              <i
                className="block h-full origin-left bg-[#ff7a2f] transition-transform duration-300"
                style={{ transform: `scaleX(${order.length ? placed / order.length : 0})` }}
              />
            </i>
            <ul className="mt-1.5">
              {order.map((id, i) => (
                <li key={id} className="flex items-center gap-2 py-1">
                  <AppTile id={id} className="h-5 w-5 rounded-md" />
                  {t(`home.fluidzones.windows.${id}`)}
                  <span
                    className={`ml-auto flex h-4 w-4 items-center justify-center rounded-full ${i < placed ? 'bg-[#94d692] text-[#171310]' : 'border border-white/30'}`}
                  >
                    {i < placed && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* The notice of a scheduled scene. The buttons below do the same for everyone else. */}
          <div
            onClick={() => launch('code')}
            className={`absolute right-2 top-2 z-30 hidden w-52 cursor-pointer sm:block rounded-xl border border-white/15 bg-[#3a322c]/95 p-3 text-xs text-white shadow-[0_12px_30px_#000a] transition-[opacity,transform] duration-300 ${
              scene ? 'pointer-events-none translate-x-4 opacity-0' : ''
            }`}
          >
            <p className="flex items-center gap-2 font-semibold">
              <FluidZonesIcon className="h-3.5 w-3.5" plain />
              {t('home.fluidzones.notice')}
            </p>
            <p className="mt-2 rounded-full bg-[#ff7a2f] py-1 text-center font-semibold text-[#171310]">{t('home.fluidzones.now')}</p>
          </div>
        </div>

        <div className="mx-auto mb-1.5 mt-1 flex shrink-0 gap-1.5 rounded-xl border border-white/10 bg-white/10 px-2 pb-1 pt-1.5">
          {IDS.map((id) => {
            const running = !closed && (!scene || order.includes(id))
            return (
              <span key={id} className="flex flex-col items-center gap-0.5">
                <AppTile id={id} className="h-6 w-6 rounded-md sm:h-7 sm:w-7" />
                <i className={`h-[3px] w-[3px] rounded-full bg-white ${running ? '' : 'opacity-0'}`} />
              </span>
            )
          })}
        </div>
      </div>

      <div className="relative z-20 mt-6 flex flex-wrap items-center gap-3" role="group" aria-label={t('home.fluidzones.launch')}>
        {Object.keys(SCENES).map((id) => {
          // Until something is launched, the first one is the call to action
          const main = scene ? scene === id && !closed : id === 'code'
          return (
            <button
              key={id}
              type="button"
              aria-pressed={scene === id && !closed}
              onClick={() => launch(id)}
              className={`min-h-11 rounded-[10px] px-5 font-medium transition-[filter,background-color] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff9a4d] ${
                main ? 'bg-[#ff7a2f] text-[#171310] hover:brightness-110' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {t(`home.fluidzones.scenes.${id}`)}
            </button>
          )
        })}
        {/* Its place is reserved, so that nothing moves when it appears */}
        <button
          type="button"
          onClick={() => (closed ? launch(scene, moved) : close())}
          className={`min-h-11 px-2 font-medium text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9a4d] ${scene ? '' : 'invisible'}`}
        >
          {t(closed ? 'home.fluidzones.restore' : 'home.fluidzones.close')}
        </button>
        <p role="status" className="min-h-[3em] basis-full text-[#c9bdb3] sm:min-h-[1.5em]">
          {closed
            ? t('home.fluidzones.closed')
            : done
              ? t('home.fluidzones.ready')
              : t(scene ? 'home.fluidzones.launching' : 'home.fluidzones.launch')}
          {done && <span className="hidden pointer-fine:inline"> {t('home.fluidzones.drag')}</span>}
        </p>
      </div>
    </div>
  )
}
