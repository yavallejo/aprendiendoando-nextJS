'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
const MAX_TITLES = 3

export function TopicIndex({ groups, onView }) {
  const { t } = useLanguage()
  const sectionRef = useRef(null)

  // Report the group crossing a thin band near the top, where anchor links leave it
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) onView(entry.target.dataset.topic)
        })
      },
      { rootMargin: '-15% 0px -80% 0px' }
    )
    sectionRef.current.querySelectorAll('[data-topic]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [groups, onView])

  return (
    <section
      ref={sectionRef}
      id="articulos"
      aria-labelledby="articulos-title"
      className="py-[clamp(4rem,9vw,8rem)] lg:col-span-5 lg:col-start-1 lg:row-start-3 lg:min-h-svh"
    >
      <h2 id="articulos-title" className="text-[clamp(2rem,3.2vw,3rem)] leading-[1.05] text-foreground">
        {t('home.articlesTitle')}
      </h2>
      <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.6] text-muted-foreground">
        {t('home.articlesIntro')}
      </p>

      {groups
        .filter((group) => group.count > 0)
        .map((group) => (
          <div key={group.key} id={`tema-${group.id}`} data-topic={group.key} className="mt-10 scroll-mt-20 border-t border-border pt-6">
            <h3 className="flex items-center gap-3 text-xl text-foreground">
              <span
                aria-hidden
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(var(--accent-brand))] text-base text-[hsl(var(--accent-brand-foreground))]"
              >
                {group.key.toUpperCase()}
              </span>
              {t(`home.topics.${group.key}`)}
            </h3>
            <ul className="mt-3">
              {group.posts.slice(0, MAX_TITLES).map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    lang="es"
                    className={`block py-2 text-[1.0625rem] leading-snug text-foreground underline-offset-4 hover:underline ${FOCUS}`}
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

      <Link href="/blog" className={`mt-10 inline-block py-2 font-medium text-foreground underline underline-offset-4 ${FOCUS}`}>
        {t('home.allArticles')}
      </Link>
    </section>
  )
}
