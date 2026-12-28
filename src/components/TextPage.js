'use client'

import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { useLanguage } from '@/components/LanguageProvider'
import { PAGES } from '@/data/pages'

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g

// Splitting on LINK yields text, label, url, text, label, url, ...
function RichText({ children }) {
  const parts = children.split(LINK)
  return parts.map((part, i) => {
    if (i % 3 === 0) return part
    if (i % 3 === 2) return null
    const href = parts[i + 1]
    const className = 'text-foreground underline underline-offset-4 hover:opacity-80'
    if (href.startsWith('/')) return <Link key={i} href={href} className={className}>{part}</Link>
    const external = href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return <a key={i} href={href} className={className} {...external}>{part}</a>
  })
}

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
          {sections.map(({ heading, body = [], list }) => {
            // A paragraph ending in ":" introduces the list; otherwise it follows it
            const lead = body.filter((p) => p.endsWith(':'))
            const rest = body.filter((p) => !p.endsWith(':'))
            return (
              <div key={heading} className="mt-10 space-y-4">
                <h2 className="text-2xl text-foreground normal-case!">{heading}</h2>
                {lead.map((p) => <p key={p}><RichText>{p}</RichText></p>)}
                {list && (
                  <ul className="list-disc pl-5 space-y-2">
                    {list.map((item) => <li key={item}><RichText>{item}</RichText></li>)}
                  </ul>
                )}
                {rest.map((p) => <p key={p}><RichText>{p}</RichText></p>)}
              </div>
            )
          })}
        </article>
      </main>
      <Footer />
    </div>
  )
}
