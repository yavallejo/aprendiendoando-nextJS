'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowLeft, Maximize } from 'lucide-react'
import { useLanguage } from './LanguageProvider'

const FRAME_H = 'calc(100dvh - var(--header-height) - 120px)'

export function GamePlayer({ game }) {
  const { t } = useLanguage()
  const frameRef = useRef(null)

  const goFullscreen = () => {
    const el = frameRef.current
    if (el?.requestFullscreen) el.requestFullscreen().catch(() => { window.location.href = game.playPath })
    else window.location.href = game.playPath // iOS Safari: no element fullscreen → open the game itself
  }

  const links = Object.entries(game.links ?? {}).filter(([, url]) => url)
  const portrait = game.orientation === 'portrait'

  return (
    <section className="max-w-6xl mx-auto px-4 py-4 flex flex-col items-center">
      <div className="w-full flex items-center justify-between gap-3 h-[56px]">
        <Link href="/games" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={16} aria-hidden />
          {t('games.back')}
        </Link>
        <h1 className="text-lg md:text-2xl font-semibold text-foreground truncate">{game.title}</h1>
        <button
          type="button"
          onClick={goFullscreen}
          className="inline-flex items-center gap-2 h-10 px-3 rounded-xl text-sm text-foreground bg-accent/40 hover:bg-accent/70 transition-colors"
        >
          <Maximize size={16} aria-hidden />
          <span className="hidden sm:inline">{t('games.fullscreen')}</span>
        </button>
      </div>
      <div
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
          className="rounded-2xl border-0 w-full h-full bg-[#2b0b5e]"
        />
      </div>
      {links.length > 0 && (
        <p className="mt-4 text-sm text-muted-foreground">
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
