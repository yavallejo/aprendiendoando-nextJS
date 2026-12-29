'use client'

import { useRef } from 'react'
import { useLanguage } from '@/components/LanguageProvider'
import { BrewCommand } from '@/components/home/apps/fluidzones/BrewCommand'
import { FluidZonesDemo } from '@/components/home/apps/fluidzones/Demo'
import { Coupon } from '@/components/home/apps/fluidzones/Coupon'
import { Dissolve } from '@/components/home/apps/fluidzones/Dissolve'
import { Features } from '@/components/home/apps/fluidzones/Features'
import { Field } from '@/components/home/apps/fluidzones/Field'
import { FluidZonesIcon } from '@/components/home/apps/fluidzones/Icon'

/** The lead of the apps section. `--edge`, set by the section, is where the 1200px column starts. */
export function FluidZones() {
  const { t, lang } = useLanguage()
  const fieldRef = useRef(null)
  const textRef = useRef(null)
  const screenRef = useRef(null)

  return (
    <div className="relative mt-48 bg-[#171310] text-white">
      <Dissolve />
      {/* The glow and the dots of fluidzones.com */}
      <div
        aria-hidden
        className="absolute inset-0 [mask-image:linear-gradient(transparent,#000_14rem,#000_calc(100%-14rem),transparent)] bg-[radial-gradient(#ffffff14_1px,transparent_1.5px),radial-gradient(48rem_36rem_at_12%_26rem,#5a270d99,transparent),radial-gradient(52rem_44rem_at_92%_52rem,#38264f99,transparent)] [background-size:56px_56px,auto,auto]"
      />

      <div className="relative px-6 pb-16 pt-12 lg:grid lg:grid-cols-[minmax(0,24rem)_minmax(0,65rem)] lg:items-center lg:gap-12 lg:pb-24 lg:pl-[var(--edge)] lg:pt-20 xl:gap-16">
        <div ref={textRef} className="relative z-20">
          <h3 className="flex items-center gap-4 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-none">
            <FluidZonesIcon className="h-16 w-16 shrink-0" />
            FluidZones
          </h3>
          <p className="mt-8 font-heading text-[clamp(2.5rem,4vw,3.875rem)] font-semibold leading-none tracking-[-0.03em]">
            <span className="text-[#ff7a2f] [text-shadow:0_0_48px_#ff7a2f80]">{t('home.fluidzones.headline.0')}</span>{' '}
            <span className="block">{t('home.fluidzones.headline.1')}</span>
          </p>
          <p className="mt-6 max-w-[42ch] text-[1.0625rem] leading-[1.6]">{t('home.fluidzones.description')}</p>
          <p className="mt-3 max-w-[42ch] text-[1.0625rem] leading-[1.6] text-[#d3c7bd]">{t('home.fluidzones.story')}</p>
          <a
            href={`https://fluidzones.com/${lang === 'en' ? 'en' : 'es'}`}
            target="_blank"
            rel="noopener"
            className="mb-4 mt-8 inline-flex min-h-11 items-center rounded-[10px] bg-[hsl(var(--accent-brand))] px-5 font-medium text-[#0A2233] transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {t('home.fluidzones.get')}
          </a>
          <BrewCommand />
          <p className="mt-3 max-w-[42ch] text-[0.9375rem] leading-[1.5] text-[#d3c7bd]">{t('home.fluidzones.needs')}</p>
        </div>
        <div className="mt-12 lg:mt-0">
          <FluidZonesDemo screenRef={screenRef} onLaunch={(zones) => fieldRef.current?.form(zones)} />
        </div>
        <Field ref={fieldRef} textRef={textRef} screenRef={screenRef} />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 pb-20 lg:pb-24">
        <Features />
        <Coupon />
      </div>
    </div>
  )
}
