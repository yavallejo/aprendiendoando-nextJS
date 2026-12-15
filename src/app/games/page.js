import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { GamesGrid } from '@/components/GamesGrid'

export const metadata = {
  title: 'Juegos',
  description: 'Juegos casuales hechos por AprendiendoAndo: gratis, en el navegador y sin descargar.',
  alternates: { canonical: 'https://www.aprendiendoando.com/games' },
}

export default function GamesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main style={{ paddingTop: 'var(--header-height)' }}>
        <GamesGrid />
      </main>
      <Footer />
    </div>
  )
}
