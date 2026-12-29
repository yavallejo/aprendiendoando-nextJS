import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { AppsCatalog } from '@/components/AppsCatalog'

export const metadata = {
  title: 'Apps y juegos',
  description: 'Las apps para Mac y los juegos para el navegador que hace AprendiendoAndo: FluidZones, Sipfall y Word Float!.',
  alternates: { canonical: 'https://www.aprendiendoando.com/games' },
}

export default function GamesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main style={{ paddingTop: 'var(--header-height)' }}>
        <AppsCatalog />
      </main>
      <Footer />
    </div>
  )
}
