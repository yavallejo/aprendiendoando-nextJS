'use client'

import { useLanguage } from '@/components/LanguageProvider'

const O = '#ff9f55'
const W = '#e8ddd3'
const G = '#6b605a'
const P = '#cba6f7'
const B = '#6aa2f0'
const N = '#94d692'
// Each line: indent, then [color, width]
const CODE = [
  [0, [O, 62]], [1, [P, 26], [O, 30]], [0, [W, 50]], [0, [W, 18], [G, 20]], [0, [B, 12], [P, 10], [O, 22]],
  [0, [W, 22], [G, 26], [G, 24]], [2, [N, 22]], [1, [O, 14]], [1, [G, 28], [O, 36]], [0, [B, 12], [P, 48]],
  [0, [B, 21], [G, 34]], [1, [G, 26], [W, 10], [G, 24]], [2, [G, 24], [W, 32], [B, 14]], [1, [W, 58]],
  [2, [O, 22], [W, 18], [W, 24]], [0, [B, 8]], [2, [B, 24], [W, 20], [G, 22]], [1, [N, 14], [O, 16]],
  [2, [G, 24], [O, 24], [N, 30]], [0, [G, 40], [W, 14]], [1, [P, 14], [N, 26]], [0, [O, 34], [W, 12]],
]

function Bar({ color = G, width, className = 'h-[5px]' }) {
  return <i className={`block shrink-0 rounded-full ${className}`} style={{ width: `${width}%`, background: color }} />
}

function Sidebar({ widths, className }) {
  return (
    <div className={`flex flex-col gap-3 overflow-hidden p-3 ${className}`}>
      {widths.map((width, i) => (
        <Bar key={i} width={width} />
      ))}
    </div>
  )
}

/** Simple drawings in the style of the app's own images, not copies of real apps */
export function WindowContent({ id }) {
  const { t } = useLanguage()

  if (id === 'editor')
    return (
      <div className="flex h-full">
        <Sidebar widths={[60, 45, 80, 52, 66, 40, 74, 58, 48, 70, 44, 62]} className="w-[22%] bg-black/25" />
        <div className="flex flex-1 flex-col gap-[7px] overflow-hidden p-3">
          {CODE.map(([indent, ...parts], i) => (
            <span key={i} className="flex shrink-0 gap-1.5" style={{ paddingLeft: `${indent * 5}%` }}>
              {parts.map(([color, width], j) => (
                <Bar key={j} color={color} width={width} />
              ))}
            </span>
          ))}
        </div>
      </div>
    )

  if (id === 'terminal')
    return (
      <p className="h-full overflow-hidden whitespace-nowrap bg-[#12100e] p-3 font-mono text-[0.6875rem] leading-5 text-[#e8ddd3]">
        <span className="text-[#ff9f55]">~/dev</span> git push
        <br />
        <span className="text-[#94d692]">main → main</span>
        <br />
        <span className="text-[#ff9f55]">~/dev</span> yarn dev
        <br />
        <span className="text-[#a39890]">localhost:3000</span>
        <br />
        <i className="inline-block h-3.5 w-[7px] translate-y-1 bg-[#e8ddd3]" />
      </p>
    )

  if (id === 'browser')
    return (
      <div className="flex h-full flex-col gap-2 p-2 sm:gap-2.5 sm:p-3">
        <p className="mx-auto max-w-full shrink-0 truncate rounded-md bg-white/10 px-4 py-0.5 text-[0.625rem] text-[#d8ccc2]">aprendiendoando.com</p>
        <div className="flex min-h-10 flex-[3] items-center overflow-hidden rounded-lg bg-linear-to-r from-[#4e8398] to-[#33405e] px-3">
          <p className="line-clamp-2 font-heading text-[0.6875rem] font-semibold leading-tight text-white sm:text-[0.8125rem]">{t('home.title')}</p>
        </div>
        <div className="grid min-h-0 flex-[2] grid-cols-3 gap-2">
          <i className="rounded-md bg-white/8" />
          <i className="rounded-md bg-white/8" />
          <i className="rounded-md bg-white/8" />
        </div>
      </div>
    )

  if (id === 'notes')
    return (
      <div className="flex h-full">
        <Sidebar widths={[80, 60, 72, 50, 66]} className="w-[26%] bg-[#ffd166]/10" />
        <div className="flex flex-1 flex-col gap-2.5 overflow-hidden p-4">
          <Bar width={52} color="#ffd166" className="mb-1 h-2.5" />
          {[92, 84, 95, 60].map((width) => (
            <Bar key={width} width={width} color="#a39890" />
          ))}
          {[48, 62, 40].map((width, i) => (
            <span key={width} className="mt-1 flex items-center gap-2">
              <i className={`h-3 w-3 shrink-0 rounded-[4px] ${i < 2 ? 'bg-[#94d692]' : 'border border-[#a39890]'}`} />
              <Bar width={width} color={i < 2 ? G : W} />
            </span>
          ))}
          {[88, 94, 72, 90].map((width) => (
            <Bar key={width} width={width} color="#a39890" />
          ))}
        </div>
      </div>
    )

  if (id === 'design')
    return (
      <div className="flex h-full">
        <Sidebar widths={[70, 50, 62, 44, 58, 66]} className="w-[16%] bg-black/25" />
        <div className="relative flex-1 bg-[radial-gradient(#ffffff1f_1px,transparent_1px)] [background-size:14px_14px]">
          {/* The app's icon, being drawn */}
          <div className="absolute left-1/2 top-1/2 grid aspect-[1.06] h-[72%] -translate-x-1/2 -translate-y-1/2 grid-cols-[1.4fr_1fr] grid-rows-2 gap-[5%]">
            <i className="row-span-2 rounded-[10%] bg-linear-to-br from-[#ff9a4d] to-[#c73700]" />
            <i className="rounded-[14%] bg-[#cba6f7] outline-2 outline-offset-2 outline-[#6aa2f0]" />
            <i className="rounded-[14%] bg-[#f3f1ef]" />
          </div>
        </div>
        <div className="flex w-[18%] flex-col gap-3 bg-black/25 p-3">
          <span className="flex gap-1.5">
            <i className="h-4 w-4 rounded bg-[#ff7a2f]" />
            <i className="h-4 w-4 rounded bg-[#cba6f7]" />
            <i className="h-4 w-4 rounded bg-[#f3f1ef]" />
          </span>
          <Bar width={80} />
          <Bar width={55} />
          <Bar width={70} />
        </div>
      </div>
    )

  return (
    <div className="h-full bg-linear-to-b from-[#3a2050]/70 to-transparent [container-type:size]">
      <div className="flex h-full flex-col items-center justify-center gap-3 p-3">
        <i className="block aspect-square h-[48%] max-h-28 rounded-[10%] [@container(max-height:4rem)]:h-full bg-[conic-gradient(from_210deg,#ff9a4d,#cba6f7,#4e8398,#ff9a4d)]" />
        {/* In a short window, the cover keeps its size and the rest goes */}
        <Bar width={46} color={W} className="h-[5px] [@container(max-height:4rem)]:hidden" />
        <span className="hidden h-6 items-center gap-[3px] [@container(min-height:8rem)]:flex">
          {[35, 70, 50, 95, 60, 85, 40, 75, 55, 90, 45, 65, 30].map((height, i) => (
            <i key={i} className={`w-[3px] rounded-full ${i < 7 ? 'bg-[#ff9f55]' : 'bg-[#6b605a]'}`} style={{ height: `${height}%` }} />
          ))}
        </span>
      </div>
    </div>
  )
}
