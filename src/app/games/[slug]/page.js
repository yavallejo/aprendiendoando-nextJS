import { notFound } from 'next/navigation'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { GameGuide } from '@/components/GameGuide'
import { GamePlayer } from '@/components/GamePlayer'
import { GAMES, getGame } from '@/data/games'

export const dynamicParams = false

export function generateStaticParams() {
  return GAMES.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const game = getGame(slug)
  if (!game) return {}
  return {
    title: game.title,
    description: game.description.es,
    alternates: { canonical: `https://www.aprendiendoando.com/games/${game.slug}` },
    openGraph: { images: [game.thumb] },
  }
}

export default async function GamePage({ params }) {
  const { slug } = await params
  const game = getGame(slug)
  if (!game) notFound()
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main style={{ paddingTop: 'var(--header-height)' }}>
        <GamePlayer game={game} />
        <GameGuide slug={game.slug} />
      </main>
      <Footer />
    </div>
  )
}
