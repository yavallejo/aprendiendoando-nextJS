'use client'

import { Command } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'

function Copy({ name }) {
  const { t } = useLanguage()
  return (
    <div className="max-w-[24rem]">
      <h4 className="text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.08] text-[#171310]">{t(`home.fluidzones.features.${name}.title`)}</h4>
      <p className="mt-3 text-[1.0625rem] leading-[1.5]">{t(`home.fluidzones.features.${name}.text`)}</p>
    </div>
  )
}

/** Three things the demo does not show, laid out like the app's icon: one tall zone and two short ones. */
export function Features() {
  const { t } = useLanguage()
  return (
    <div className="grid gap-4 text-[#171310] lg:grid-cols-[1.4fr_1fr] lg:grid-rows-2">
      <div className="flex flex-col justify-between gap-10 overflow-hidden rounded-[28px] bg-linear-to-br from-[#ffa45c] to-[#ee6420] p-7 sm:p-10 lg:row-span-2">
        <Copy name="zones" />
        {/* Two monitors with their zones, in the zone editor */}
        <svg viewBox="0 0 600 270" aria-hidden className="w-full" fill="none" stroke="#171310" strokeWidth="3" strokeLinejoin="round">
          <rect x="2" y="2" width="366" height="224" rx="14" fill="#17131014" />
          <path d="M150 226l-12 40h94l-12-40M452 226l-10 40h84l-10-40" />
          <rect x="390" y="86" width="208" height="140" rx="12" fill="#17131014" />
          <g fill="#17131022" strokeWidth="2" strokeDasharray="7 6">
            <rect x="16" y="16" width="190" height="196" rx="8" />
            <rect x="218" y="16" width="136" height="92" rx="8" />
            <rect x="218" y="120" width="136" height="92" rx="8" />
          </g>
          <rect x="404" y="100" width="180" height="112" rx="8" fill="#171310" />
          <g fill="#171310" stroke="none" className="font-heading" fontSize="34" fontWeight="600" textAnchor="middle">
            <text x="111" y="126">1</text>
            <text x="286" y="74">2</text>
            <text x="286" y="178">3</text>
            <text x="494" y="168" fill="#ffa45c">4</text>
          </g>
          {/* The pointer that is drawing the last one */}
          <path d="M574 200v40l10-9 7 16 8-4-7-15h13z" fill="#f3f1ef" strokeWidth="2.5" />
        </svg>
      </div>

      <div className="flex flex-col justify-between gap-8 rounded-[28px] bg-[#cba6f7] p-7 sm:flex-row sm:items-end sm:p-8">
        <Copy name="schedule" />
        <p aria-hidden className="shrink-0 font-heading text-[clamp(3rem,5vw,4.5rem)] font-semibold leading-[0.8] tracking-[-0.04em]">
          9:00
        </p>
      </div>

      <div className="flex flex-col justify-between gap-8 rounded-[28px] bg-[#f3f1ef] p-7 sm:p-8">
        <Copy name="anywhere" />
        <div aria-hidden className="flex flex-wrap items-center gap-2">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#171310] text-[#f3f1ef] shadow-[0_4px_0_#8f857d]">
            <Command className="h-5 w-5" />
          </span>
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#171310] font-heading text-xl font-semibold text-[#f3f1ef] shadow-[0_4px_0_#8f857d]">
            1
          </span>
          <code className="rounded-full sm:ml-2 border-2 border-[#171310] px-4 py-2 font-mono text-[0.8125rem]">
            fluidzones://launch/<span className="font-semibold text-[#b03a00]">{t('home.fluidzones.scenes.code')}</span>
          </code>
        </div>
      </div>
    </div>
  )
}
