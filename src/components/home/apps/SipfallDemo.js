'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/components/LanguageProvider'
import { SipfallFace } from '@/components/home/apps/SipfallFace'
import { SHORE_MASKS } from '@/components/home/apps/shore'
import { dropWater } from '@/components/home/apps/water'

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4fd0f5]'

/** Sipfall and its key: pressing it drops the app's water over this half of the section. */
export function SipfallDemo() {
  const { t, lang } = useLanguage()
  const canvasRef = useRef(null)
  const stopRef = useRef(null)
  const [state, setState] = useState('idle') // idle | falling | done | unavailable
  const falling = state === 'falling'

  useEffect(() => () => stopRef.current?.(), [])

  const press = () => {
    if (falling) return
    const stop = dropWater(canvasRef.current, () => setState('done'))
    stopRef.current = stop
    setState(stop ? 'falling' : 'unavailable')
  }

  return (
    <div className="md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-12">
      <div className="flex items-center gap-5 md:max-lg:col-span-2">
        <SipfallFace surprised={falling} className="h-24 w-24 shrink-0 sm:h-28 sm:w-28" />
        <h3 className="text-[clamp(1.75rem,2.6vw,2.5rem)] leading-none">Sipfall</h3>
      </div>
      <div className="mt-6 max-w-[40ch] text-[1.0625rem] leading-[1.6]">
        <p>{t('home.sipfall.description')}</p>
        <p className="mt-3 text-[#b9c9ee]">{t('home.sipfall.facts')}</p>
      </div>

      {/* The water is an animation, so there is no key with reduced motion */}
      {state !== 'unavailable' && (
        <div className="mt-8 flex items-center gap-5 motion-reduce:hidden md:max-lg:mt-0">
          <button
            type="button"
            onClick={press}
            aria-disabled={falling}
            aria-label={t('home.sipfall.keyLabel')}
            className={`group h-[8.125rem] w-[9.25rem] shrink-0 cursor-pointer touch-manipulation rounded-[28px] bg-linear-to-b from-[#1b3377] to-[#050f2b] px-[9px] pb-[17px] pt-[7px] shadow-[inset_0_1px_1px_#ffffff38,0_16px_28px_#0007] ${FOCUS}`}
          >
            <span
              className={`relative flex h-full flex-col items-center justify-between overflow-hidden rounded-[21px] bg-[#0b1f56] py-2.5 shadow-[0_0_0_1px_#6fb9ef80,0_5px_7px_#0007] transition-transform duration-200 group-active:translate-y-2 ${falling ? 'translate-y-2' : ''}`}
            >
              <svg
                viewBox="0 0 200 100"
                preserveAspectRatio="none"
                aria-hidden
                className={`absolute inset-x-0 -bottom-3 h-[72%] w-full transition-transform duration-700 ${falling ? 'translate-y-full' : ''}`}
              >
                <path fill="#1f5fdb" d="M0 12C33 2 67 2 100 12S167 22 200 12V100H0Z" />
                <path fill="none" stroke="#fff" strokeWidth="3.5" d="M0 12C33 2 67 2 100 12S167 22 200 12" />
              </svg>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="relative h-6 w-6">
                <path d="M12 2.5c4 5 7 8.3 7 12a7 7 0 0 1-14 0c0-3.7 3-7 7-12z" />
              </svg>
              <span className="relative text-lg font-semibold">{t('home.sipfall.key')}</span>
            </span>
          </button>
          <p role="status">{t(state === 'done' ? 'home.sipfall.sip' : 'home.sipfall.press')}</p>
        </div>
      )}

      <div className="mt-8 md:max-lg:col-span-2">
        <p className="font-medium">{t('home.sipfall.soon')}</p>
        <a
          href={lang === 'en' ? 'https://sipfall.com/' : 'https://sipfall.com/es'}
          target="_blank"
          rel="noopener"
          className={`mt-1 inline-flex min-h-11 items-center font-medium text-[#4fd0f5] underline underline-offset-4 ${FOCUS}`}
        >
          {t('home.sipfall.visit')}
        </a>
      </div>

      <canvas ref={canvasRef} aria-hidden style={SHORE_MASKS} className="pointer-events-none absolute -top-10 left-0 z-10 h-[calc(100%+2.5rem)] w-full [mask:var(--shore-y)] lg:-left-10 lg:top-0 lg:h-full lg:w-[calc(100%+2.5rem)] lg:[mask:var(--shore-x)]" />
    </div>
  )
}
