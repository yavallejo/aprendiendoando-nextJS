'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from './LanguageProvider'
import { SipfallFace } from '@/components/home/apps/SipfallFace'
import { GAMES } from '@/data/games'

const BUTTON =
  'inline-flex min-h-11 items-center rounded-[10px] bg-[hsl(var(--accent-brand))] px-5 font-medium text-[#0A2233] transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground'

/** Yan's Mac apps and browser games. FluidZones leads, as on the home page. */
export function AppsCatalog() {
  const { t, lang } = useLanguage()
  const home = lang === 'en' ? 'en' : 'es'

  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24 pt-16">
      <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05]">{t('games.title')}</h1>
      <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.6] text-muted-foreground">{t('games.subtitle')}</p>

      <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
        <li className="grid items-center gap-6 md:col-span-2 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-12">
          <ZonesArt />
          <Entry title="FluidZones" kind={t('games.macApp')} text={t('home.fluidzones.description')} note={t('home.fluidzones.needs')} large>
            <a href={`https://fluidzones.com/${home}`} target="_blank" rel="noopener" className={BUTTON}>
              {t('home.fluidzones.get')}
            </a>
          </Entry>
        </li>

        <li>
          <SipfallArt />
          <Entry title="Sipfall" kind={t('games.macApp')} text={t('home.sipfall.description')} note={t('home.sipfall.soon')} className="mt-6">
            <a href={lang === 'en' ? 'https://sipfall.com/' : 'https://sipfall.com/es'} target="_blank" rel="noopener" className={BUTTON}>
              {t('home.sipfall.visit')}
            </a>
          </Entry>
        </li>

        {GAMES.map((game) => (
          <li key={game.slug}>
            <div className="relative isolate flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[2rem] bg-[#3b0784]">
              <Image src={game.backdrop} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-10 object-cover" />
              <Image src={game.logo} alt="" width={1200} height={636} sizes="400px" className="h-auto w-[62%]" />
            </div>
            <Entry title={game.title} kind={t('games.browserGame')} text={game.description[lang] ?? game.description.es} note={t('games.free')} className="mt-6">
              <Link href={`/games/${game.slug}`} aria-label={`${t('games.play')}: ${game.title}`} className={BUTTON}>
                {t('games.play')}
              </Link>
            </Entry>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Entry({ title, kind, text, note, large = false, className = '', children }) {
  return (
    <div className={className}>
      <h2 className={large ? 'text-[clamp(1.75rem,3vw,2.75rem)] leading-none' : 'text-[1.75rem] leading-none'}>{title}</h2>
      <p className="mt-3 text-muted-foreground">{kind}</p>
      <p className="mt-4 max-w-[48ch] text-[1.0625rem] leading-[1.6]">{text}</p>
      <p className="mt-2 max-w-[48ch] leading-[1.6] text-muted-foreground">{note}</p>
      <div className="mt-6">{children}</div>
    </div>
  )
}

/** The icon of FluidZones at a large size: its three zones are windows on a screen */
function ZonesArt() {
  const zone = 'relative rounded-2xl before:absolute before:left-4 before:top-4 before:h-2.5 before:w-2.5 before:rounded-full before:bg-[#171310]/35 before:shadow-[1rem_0_#17131059,2rem_0_#17131059]'
  return (
    <div
      aria-hidden
      className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-[#171310] bg-[radial-gradient(#ffffff14_1px,transparent_1.5px),radial-gradient(60%_80%_at_20%_100%,#5a270d,transparent),radial-gradient(60%_80%_at_90%_10%,#38264f,transparent)] [background-size:40px_40px,auto,auto] p-[7%]"
    >
      <div className="grid h-full grid-cols-[1.4fr_1fr] grid-rows-2 gap-3 sm:gap-4">
        <div className={`${zone} row-span-2 bg-linear-to-br from-[#FF9A4D] to-[#C73700]`} />
        <div className={`${zone} bg-[#cba6f7]`} />
        <div className={`${zone} bg-[#F3F1EF]`} />
      </div>
    </div>
  )
}

function SipfallArt() {
  return (
    <div aria-hidden className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[2rem] bg-[#0b1f4d]">
      <svg viewBox="0 0 800 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[42%] w-full">
        <path fill="#1f5fdb" d="M0 40C67 10 133 10 200 40S333 70 400 40 533 10 600 40 733 70 800 40V200H0Z" />
        <path
          fill="none"
          stroke="#fff"
          strokeWidth="5"
          vectorEffect="non-scaling-stroke"
          d="M0 40C67 10 133 10 200 40S333 70 400 40 533 10 600 40 733 70 800 40"
        />
      </svg>
      <SipfallFace className="relative w-[30%]" />
    </div>
  )
}
