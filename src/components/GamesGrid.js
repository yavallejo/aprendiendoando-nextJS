'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Gamepad2 } from 'lucide-react'
import { useLanguage } from './LanguageProvider'
import { Card, CardContent } from '@/components/ui/card'
import { GAMES } from '@/data/games'

export function GamesGrid() {
  const { t, lang } = useLanguage()
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">{t('games.title')}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{t('games.subtitle')}</p>
      <p className="mt-3 max-w-2xl text-muted-foreground">{t('games.about')}</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GAMES.map((game) => (
          <Card key={game.slug} className="overflow-hidden rounded-2xl transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lg">
            <Link href={`/games/${game.slug}`} className="block" aria-label={`${t('games.play')}: ${game.title}`}>
              <div className="relative aspect-[9/16] max-h-[420px] w-full bg-[#2b0b5e]">
                <Image src={game.thumb} alt={game.title} fill unoptimized className="object-contain" />
              </div>
            </Link>
            <CardContent className="p-5">
              <h2 className="text-xl font-semibold text-foreground">{game.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{game.description[lang] ?? game.description.es}</p>
              <Link
                href={`/games/${game.slug}`}
                className="mt-4 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-medium bg-[hsl(var(--accent-brand))] text-[hsl(var(--accent-brand-foreground))] hover:opacity-90 transition-[opacity,transform] duration-200 active:scale-[0.98]"
              >
                <Gamepad2 size={18} aria-hidden />
                {t('games.play')}
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
