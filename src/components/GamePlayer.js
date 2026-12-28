'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Maximize } from 'lucide-react'
import { useLanguage } from './LanguageProvider'

const FRAME_H = 'calc(100dvh - var(--header-height) - 120px)'

export function GamePlayer({ game }) {
  const { t, lang } = useLanguage()
  const frameRef = useRef(null)

  const goFullscreen = () => {
    const el = frameRef.current
    if (el?.requestFullscreen) el.requestFullscreen().catch(() => { window.location.href = game.playPath })
    else window.location.href = game.playPath // iOS Safari: no element fullscreen → open the game itself
  }

  const links = Object.entries(game.links ?? {}).filter(([, url]) => url)
  const portrait = game.orientation === 'portrait'

  return (
    <section className="max-w-6xl mx-auto px-4 pt-8 pb-4 lg:px-6 lg:pt-10">
      <div className="lg:relative lg:isolate lg:overflow-hidden lg:rounded-3xl lg:bg-[#2b0b5e] lg:grid lg:grid-cols-2 lg:items-center lg:gap-8 lg:px-14 lg:py-6">
        {game.backdrop && (
          <Image
            src={game.backdrop}
            alt=""
            fill
            sizes="1152px"
            className="hidden lg:block -z-10 object-cover"
          />
        )}
        <div className="flex items-center justify-between gap-3 h-[56px] lg:h-auto lg:flex-col lg:items-start lg:gap-0">
          <Link href="/games" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground lg:text-white/80 lg:hover:text-white transition-colors">
            <ArrowLeft size={16} aria-hidden />
            {t('games.back')}
          </Link>
          <h1 className="text-lg md:text-2xl font-semibold text-foreground truncate lg:mt-6 lg:text-6xl lg:leading-tight lg:text-white">{game.title}</h1>
          <p className="hidden lg:block mt-4 max-w-sm text-lg leading-relaxed text-white/90">{game.description[lang]}</p>
          <button
            type="button"
            onClick={goFullscreen}
            className="inline-flex items-center gap-2 h-10 px-3 rounded-xl text-sm text-foreground bg-accent/40 hover:bg-accent/70 lg:mt-8 lg:h-12 lg:px-5 lg:text-base lg:font-medium lg:bg-white lg:text-[#2b0b5e] lg:hover:bg-white/90 transition-colors"
          >
            <Maximize size={16} aria-hidden />
            <span className="hidden sm:inline">{t('games.fullscreen')}</span>
          </button>
        </div>
        <div
          className="mx-auto"
          style={{
            height: FRAME_H,
            width: portrait ? `min(100%, calc(${FRAME_H} * 9 / 16))` : '100%',
            minHeight: 420,
          }}
        >
          <iframe
            ref={frameRef}
            src={game.playPath}
            title={`${t('games.frameTitle')}: ${game.title}`}
            allow="autoplay; fullscreen"
            allowFullScreen
            className="rounded-2xl border-0 w-full h-full bg-[#2b0b5e] lg:shadow-2xl lg:shadow-black/50 lg:ring-1 lg:ring-white/25"
          />
        </div>
      </div>
      {links.length > 0 && (
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {t('games.alsoOn')}{' '}
          {links.map(([name, url], i) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
              {i > 0 ? ' · ' : ''}{name === 'itch' ? 'itch.io' : 'YouTube'}
            </a>
          ))}
        </p>
      )}
    </section>
  )
}
