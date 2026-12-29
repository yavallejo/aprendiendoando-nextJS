'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import { GAMES } from '@/data/games'
import { BrewCommand } from '@/components/home/apps/BrewCommand'
import { FluidZonesDemo, FluidZonesIcon } from '@/components/home/apps/FluidZonesDemo'
import { SipfallDemo } from '@/components/home/apps/SipfallDemo'
import { WordFloatDemo } from '@/components/home/apps/WordFloatDemo'
import { SHORE_X, SHORE_Y } from '@/components/home/apps/shore'

/** Yan's apps and game, each with a small part that works. FluidZones leads. */
export function AppsSection() {
  const { t, lang } = useLanguage()
  const game = GAMES[0]

  return (
    <section
      aria-labelledby="apps-title"
      className="pt-[clamp(4rem,9vw,8rem)] [--edge:max(1.5rem,calc((100cqw-1200px)/2+1.5rem))]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 id="apps-title" className="text-[clamp(2rem,3.2vw,3rem)] leading-[1.05]">
          {t('home.appsTitle')}
        </h2>
        <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.6] text-muted-foreground">
          {t('home.appsIntro')}
        </p>
      </div>

      {/* The three are dark in both themes, so their text is always white */}
      <div className="mt-12 bg-[#171310] px-6 py-16 text-white lg:grid lg:grid-cols-[minmax(0,24rem)_minmax(0,65rem)] lg:items-center lg:gap-12 lg:py-24 lg:pl-[var(--edge)] xl:gap-16">
        <div>
          <h3 className="flex items-center gap-4 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-none">
            <FluidZonesIcon className="h-16 w-16 shrink-0" />
            FluidZones
          </h3>
          <p className="mt-8 font-heading text-[clamp(2.25rem,3.6vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.02em]">
            {t('home.fluidzones.headline.0')} <span className="block">{t('home.fluidzones.headline.1')}</span>
          </p>
          <p className="mt-6 max-w-[42ch] text-[1.0625rem] leading-[1.6]">{t('home.fluidzones.description')}</p>
          <p className="mt-3 max-w-[42ch] text-[1.0625rem] leading-[1.6] text-[#c9bdb3]">{t('home.fluidzones.story')}</p>
          <a
            href={`https://fluidzones.com/${lang === 'en' ? 'en' : 'es'}`}
            target="_blank"
            rel="noopener"
            className="mb-4 mt-8 inline-flex min-h-11 items-center rounded-[10px] bg-[hsl(var(--accent-brand))] px-5 font-medium text-[#0A2233] transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {t('home.fluidzones.get')}
          </a>
          <BrewCommand />
          <p className="mt-3 max-w-[42ch] text-[0.9375rem] leading-[1.5] text-[#c9bdb3]">{t('home.fluidzones.needs')}</p>
        </div>
        <div className="mt-12 lg:mt-0">
          <FluidZonesDemo />
        </div>
      </div>

      <div className="text-white lg:grid lg:grid-cols-[minmax(0,calc(var(--edge)+(100cqw-2*var(--edge))*0.6))_minmax(0,1fr)]">
        <div className="relative isolate overflow-hidden bg-[#3b0784] px-6 pb-24 pt-16 lg:py-20 lg:pl-[var(--edge)] lg:pr-16">
          <Image src={game.backdrop} alt="" fill sizes="(min-width: 1024px) 65vw, 200vw" className="-z-20 object-cover" />
          {/* Keeps the text above 4.5:1 over the light clouds */}
          <div className="absolute inset-0 -z-10 bg-[#12002f]/50" />
          <div className="grid h-full items-center gap-12 md:grid-cols-2 lg:gap-8">
            <div>
              <h3>
                <Image
                  src="/play/word-float/art/logo.webp"
                  alt={game.title}
                  width={1200}
                  height={636}
                  sizes="280px"
                  className="-ml-2 h-auto w-[min(17.5rem,80%)]"
                />
              </h3>
              <p className="mt-6 max-w-[40ch] text-[1.0625rem] leading-[1.6]">{game.description[lang]}</p>
              <Link
                href={`/games/${game.slug}`}
                className="mt-8 inline-flex min-h-11 items-center rounded-[10px] bg-[hsl(var(--accent-brand))] px-5 font-medium text-[#0A2233] transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {t('home.gamePlay')}
              </Link>
            </div>
            <WordFloatDemo />
          </div>
        </div>

        <div className="relative bg-[#0b1f4d] px-6 pb-16 pt-12 lg:flex lg:flex-col lg:justify-center lg:py-20 lg:pl-14 lg:pr-[var(--edge)]">
          <svg viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden className="absolute -left-10 top-0 hidden h-full w-[41px] lg:block">
            <path fill="#0b1f4d" d={SHORE_X.area} />
            <path fill="none" stroke="#fff" strokeWidth="5" vectorEffect="non-scaling-stroke" d={SHORE_X.line} />
          </svg>
          <svg viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden className="absolute -top-10 left-0 h-[41px] w-full lg:hidden">
            <path fill="#0b1f4d" d={SHORE_Y.area} />
            <path fill="none" stroke="#fff" strokeWidth="5" vectorEffect="non-scaling-stroke" d={SHORE_Y.line} />
          </svg>
          <SipfallDemo />
        </div>
      </div>
    </section>
  )
}
