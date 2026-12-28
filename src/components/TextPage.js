'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { TextSections } from '@/components/TextSections'
import { useLanguage } from '@/components/LanguageProvider'
import { PAGES } from '@/data/pages'

export function TextPage({ page }) {
  const { t, lang } = useLanguage()
  const { updated } = PAGES[page]
  const { title, intro, sections } = PAGES[page][lang]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main style={{ paddingTop: 'var(--header-height)' }}>
        <article className="max-w-3xl mx-auto px-6 py-16 text-muted-foreground leading-relaxed">
          <h1 className="text-4xl md:text-5xl text-foreground normal-case!">{title}</h1>
          {updated && (
            <p className="mt-4 text-sm">
              {t('pages.updated')}{' '}
              <time dateTime={updated}>
                {new Date(updated).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-ES', {
                  dateStyle: 'long',
                  timeZone: 'UTC',
                })}
              </time>
            </p>
          )}
          <p className="mt-6 text-lg">{intro}</p>
          <TextSections sections={sections} />
        </article>
      </main>
      <Footer />
    </div>
  )
}
