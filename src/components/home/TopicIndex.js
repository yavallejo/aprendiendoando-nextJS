'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
const MAX_TITLES = 3
// Where a link leaves a topic, as a share of the viewport height. Matches scroll-mt below.
const ANCHOR = 0.36

export function TopicIndex({ groups, onView }) {
  const { t } = useLanguage()
  const sectionRef = useRef(null)

  // Report the topic to show. The keyboard leaves with the end of the section, so the
  // topics share the scroll that happens while it is still fixed, not a line on the screen.
  useEffect(() => {
    const section = sectionRef.current
    const items = [...section.querySelectorAll('[data-topic]')]
    if (items.length === 0) return
    let frame = 0
    let last = null

    const update = () => {
      frame = 0
      const viewport = window.innerHeight
      const boxes = items.map((item) => item.getBoundingClientRect())
      const top = boxes[0].top
      if (top > viewport * 0.7) {
        last = null
        return
      }
      const listHeight = boxes.at(-1).bottom - top
      const start = viewport * ANCHOR
      const scrollable = section.getBoundingClientRect().bottom - top - viewport * 1.12 + start
      const offset = ((start - top) / Math.max(scrollable, 1)) * listHeight

      // A link to a topic shows that topic, wherever it leaves the page
      const linked = items.findIndex(
        (item, i) => `#${item.id}` === window.location.hash && Math.abs(boxes[i].top - start) < 3
      )
      const passed = boxes.findLastIndex((box) => box.top - top <= offset)
      const key = items[linked >= 0 ? linked : Math.max(passed, 0)].dataset.topic
      if (key !== last) onView(key)
      last = key
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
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
          <div key={group.key} id={`tema-${group.id}`} data-topic={group.key} className="mt-10 scroll-mt-[36svh] border-t border-border pt-6">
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
