'use client'

import Image from 'next/image'
import { useLanguage } from '@/components/LanguageProvider'

const CHANNEL_URL = 'https://www.youtube.com/@AprendiendoAndo'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring'

export function YouTubeSection({ videos = [], subscriberCount = null }) {
  const { t, lang } = useLanguage()
  const locale = lang === 'en' ? 'en-US' : 'es-ES'
  const [latest, ...rest] = videos.slice(0, 6)

  return (
    <section id="videos" className="py-[clamp(4rem,9vw,8rem)]">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-12 max-w-[62ch]">
          <h2 className="text-[clamp(2rem,3.2vw,3rem)] leading-[1.05]">
            {t('youtube.headline')}
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-[1.6] text-muted-foreground">
            {t('youtube.description')}
            {subscriberCount != null &&
              ` ${t('home.subscribersPre')} ${subscriberCount.toLocaleString(locale)} ${t('home.subscribersPost')}`}
          </p>
        </div>

        {latest && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Video
                video={latest}
                locale={locale}
                sizes="(min-width: 1200px) 672px, (min-width: 1024px) 56vw, 100vw"
              />
            </div>
            {rest.length > 0 && (
              <ul className="flex flex-col gap-4 lg:col-span-5">
                {rest.map((video) => (
                  <li key={video.id}>
                    <Video
                      video={video}
                      locale={locale}
                      sizes="(min-width: 640px) 160px, 128px"
                      compact
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={`${CHANNEL_URL}?sub_confirmation=1`}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center rounded-[10px] bg-[hsl(var(--accent-brand))] px-5 font-medium text-[#0A2233] transition-[filter] hover:brightness-95 ${focusRing}`}
          >
            {t('home.subscribe')}
          </a>
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-sm underline underline-offset-4 ${focusRing}`}
          >
            {t('youtube.viewAll')}
          </a>
        </div>
      </div>
    </section>
  )
}

function Video({ video, locale, sizes, compact = false }) {
  const { t } = useLanguage()

  return (
    <a
      href={`https://www.youtube.com/watch?v=${video.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`group rounded-xl ${compact ? 'flex items-start gap-4' : 'block'} ${focusRing}`}
    >
      <div
        className={`relative aspect-video overflow-hidden rounded-xl bg-muted ${compact ? 'w-32 shrink-0 sm:w-40' : 'w-full'}`}
      >
        <Image
          src={video.thumbnail || `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
          // The link text already names the video
          alt=""
          fill
          sizes={sizes}
          className="object-cover"
        />
      </div>
      <div className={`min-w-0 ${compact ? '' : 'mt-4'}`}>
        <h3
          lang={video.title ? 'es' : undefined}
          className={`normal-case underline-offset-4 group-hover:underline ${compact ? 'line-clamp-3 text-base leading-snug sm:line-clamp-2' : 'text-[1.25rem] leading-snug'}`}
        >
          {video.title || t('youtube.badge')}
        </h3>
        <PublishedDate value={video.publishedAt} locale={locale} />
      </div>
    </a>
  )
}

// The feed gives ISO dates; the channel page gives Spanish text ("hace 2 días") or nothing
function PublishedDate({ value, locale }) {
  if (!value) return null

  const date = new Date(value)
  const relative = Number.isNaN(date.getTime())

  return (
    <p
      lang={relative ? 'es' : undefined}
      className="mt-1 text-sm text-muted-foreground"
      // Month abbreviations can differ between the server's and the browser's ICU
      suppressHydrationWarning
    >
      {relative
        ? value
        : date.toLocaleDateString(locale, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            timeZone: 'UTC',
          })}
    </p>
  )
}
