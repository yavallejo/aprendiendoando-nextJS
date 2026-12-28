'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import { GAMES } from '@/data/games'

export function GameSection() {
  const { t, lang } = useLanguage()
  const game = GAMES[0]

  return (
    // The artwork is dark in both themes, so the text is always white
    <section className="relative isolate overflow-hidden bg-[#3b0784] py-[clamp(4rem,9vw,8rem)] text-white">
      <Image
        src={game.backdrop}
        alt=""
        fill
        sizes="(max-aspect-ratio: 1672/941) 180vh, 100vw"
        className="-z-20 object-cover"
      />
      {/* Keeps the text above 4.5:1 over the light clouds */}
      <div className="absolute inset-0 -z-10 bg-[#12002f]/55 md:bg-transparent md:bg-linear-to-r md:from-[#12002f]/80 md:via-[#12002f]/55 md:to-[#12002f]/10" />

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-7">
          <h2 className="text-[clamp(2rem,3.2vw,3rem)] leading-[1.05]">
            {t('home.gameTitle')}
          </h2>
          <p className="mt-4 max-w-[48ch] text-[1.0625rem] leading-[1.6]">
            {game.description[lang]}
          </p>
          <Link
            href={`/games/${game.slug}`}
            className="mt-8 inline-flex min-h-11 items-center rounded-[10px] bg-[hsl(var(--accent-brand))] px-5 font-medium text-[#0A2233] transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {t('home.gamePlay')}
          </Link>
        </div>
        <div className="md:col-span-5 md:justify-self-end">
          <Image
            src={`/images/games/${game.slug}/1.jpg`}
            alt={game.title}
            width={824}
            height={1464}
            sizes="260px"
            className="h-auto w-full max-w-[260px] rounded-xl"
          />
        </div>
      </div>
    </section>
  )
}
