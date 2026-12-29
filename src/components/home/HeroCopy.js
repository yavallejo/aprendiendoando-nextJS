'use client'

import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import { GAMES } from '@/data/games'

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
const BUTTON = `inline-flex h-12 items-center justify-center rounded-[10px] px-5 font-medium transition-colors ${FOCUS}`
const TOGGLE = `min-h-10 items-center rounded-[10px] border border-input px-3 text-sm text-foreground transition-colors hover:bg-accent aria-pressed:bg-accent ${FOCUS}`

const gameHref = `/games/${GAMES[0].slug}`

// In-page anchors stay native so scroll-margin and smooth scrolling apply
function SmartLink({ href, ...props }) {
  return href.startsWith('#') ? <a href={href} {...props} /> : <Link href={href} {...props} />
}

/**
 * Left column of the hero. `board` sits between the intro and the topic keys so
 * that on mobile it shows up there; on desktop it moves to its own column.
 */
export function HeroCopy({
  groups,
  topic,
  announced,
  onPreview,
  keysEnabled,
  onToggleKeys,
  soundEnabled,
  onToggleSound,
  board,
}) {
  const { t, mounted } = useLanguage()

  const describe = (group) => {
    const name = t(`home.topics.${group.key}`)
    if (group.count > 0) {
      const [first] = group.posts
      const unit = t(group.count === 1 ? 'home.articleOne' : 'home.articleMany')
      return { name, count: `${group.count} ${unit}`, href: `/blog/${first.slug}`, label: first.title, lang: 'es' }
    }
    if (group.key === 'j') return { name, href: gameHref, label: t('home.gamePlay') }
    return { name, href: '#videos', label: t('home.watch') }
  }

  const current = describe(groups.find((group) => group.key === topic) ?? groups[0])
  const pressed = groups.find((group) => group.key === announced)
  const announcement = pressed ? describe(pressed) : null

  return (
    <>
      <div className="flex flex-col justify-end pt-10 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:min-h-[calc(52svh-4rem)] lg:pt-6">
        {/* On desktop it leaves its column, over the empty corner above the keyboard */}
        <h1 className="relative z-10 text-[clamp(2.75rem,5.2vw,5rem)] lg:w-[10.4em] lg:text-[clamp(2.75rem,min(5.2vw,8.4svh),5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-balance text-foreground">
          {t('home.title')}
        </h1>
        <p className="mt-6 max-w-[62ch] text-[1.0625rem] leading-[1.6] text-muted-foreground">{t('home.intro')}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#articulos"
            className={`${BUTTON} bg-[hsl(var(--accent-brand))] text-[hsl(var(--accent-brand-foreground))] hover:bg-[hsl(var(--accent-brand)/0.85)]`}
          >
            {t('home.read')}
          </a>
          <a href="#videos" className={`${BUTTON} border border-input text-foreground hover:bg-accent`}>
            {t('home.watch')}
          </a>
        </div>
      </div>

      {board}

      <div className="mt-4 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:min-h-[48svh] lg:pt-7">
        <nav aria-label={t('home.topicsLabel')}>
          <ul className="flex flex-wrap gap-1 sm:gap-2">
            {groups.map((group) => {
              const name = t(`home.topics.${group.key}`)
              const letter = group.key.toUpperCase()
              const href = group.count > 0 ? `#tema-${group.id}` : group.key === 'j' ? gameHref : '#videos'
              return (
                <li key={group.key}>
                  <SmartLink
                    href={href}
                    aria-label={`${letter}: ${name}`}
                    aria-current={group.key === topic ? 'true' : undefined}
                    title={name}
                    onMouseEnter={() => onPreview(group.key)}
                    onFocus={() => onPreview(group.key)}
                    onClick={() => onPreview(group.key)}
                    className={`flex h-11 w-11 items-center justify-center rounded-lg border-b-4 border-[hsl(40_75%_42%)] bg-[hsl(var(--accent-brand))] font-heading text-lg font-semibold text-[hsl(var(--accent-brand-foreground))] motion-safe:transition-[transform,border-width] aria-[current=true]:translate-y-0.5 aria-[current=true]:border-b-2 aria-[current=true]:outline-2 aria-[current=true]:outline-offset-2 aria-[current=true]:outline-foreground ${FOCUS}`}
                  >
                    <span aria-hidden>{letter}</span>
                  </SmartLink>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mt-4 min-h-[88px] rounded-[10px] border border-border bg-card px-4 py-3">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{current.name}</span>
            {current.count && ` · ${current.count}`}
          </p>
          <SmartLink
            href={current.href}
            lang={current.lang}
            className={`mt-1 line-clamp-2 font-medium leading-snug text-foreground underline underline-offset-4 ${FOCUS}`}
          >
            {current.label}
          </SmartLink>
        </div>
        <p className="sr-only" aria-live="polite">
          {announcement &&
            [announcement.name, announcement.count, announcement.label].filter(Boolean).join('. ')}
        </p>

        <p className="mt-4 text-sm text-muted-foreground">
          <span className="mouse:hidden">{t('home.hintTouch')}</span>
          <span className="hidden mouse:inline">{t('home.hint')}</span>
        </p>
        {/* Reserved height: the toggles need JS */}
        <div className="mt-3 flex min-h-10 flex-wrap gap-2">
          {mounted && (
            <>
              <button type="button" aria-pressed={keysEnabled} onClick={onToggleKeys} className={`hidden mouse:inline-flex ${TOGGLE}`}>
                {t(keysEnabled ? 'home.keysOn' : 'home.keysOff')}
              </button>
              <button type="button" aria-pressed={soundEnabled} onClick={onToggleSound} className={`inline-flex ${TOGGLE}`}>
                {t(soundEnabled ? 'home.soundOn' : 'home.soundOff')}
              </button>
            </>
          )}
        </div>
      </div>
    </>
  )
}
