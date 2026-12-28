'use client'

import Image from 'next/image'
import useSWR from 'swr'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/components/LanguageProvider'
import { Youtube, Users, Play, ExternalLink } from 'lucide-react'

const fetcher = (url) => fetch(url).then((res) => res.json())

export function YouTubeSection() {
  const { t, lang } = useLanguage()
  const { data, isLoading } = useSWR('/api/youtube', fetcher)
  const subscriberCount = data?.subscriberCount ?? null
  const videos = data?.videos ?? []

  const dateLocale = lang === 'en' ? 'en-US' : 'es-ES'

  // The HTML fallback of /api/youtube returns relative dates ("hace 2 días"), or none
  const formatDate = (value) => {
    const date = new Date(value)
    if (!value || Number.isNaN(date.getTime())) return value
    return date.toLocaleDateString(dateLocale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <section id="videos" className="relative py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium uppercase tracking-wider text-muted-foreground border border-border/50 rounded-full">
              {t('youtube.badge')}
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="dark:gradient-text gradient-text-light">
                {t('youtube.headline')}
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl">
              {t('youtube.description')}
            </p>
          </div>

          {/* Subscriber count (primary CTA lives in the sticky header) */}
          <div className="flex flex-col items-start md:items-end gap-4">
            {subscriberCount != null ? (
              <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-accent/30 border border-border/50">
                <Users size={18} className="text-muted-foreground" />
                <span className="text-lg font-semibold text-foreground">
                  {subscriberCount.toLocaleString(dateLocale)}
                </span>
                <span className="text-sm text-muted-foreground">{t('youtube.subscribers')}</span>
              </div>
            ) : null}
          </div>
        </div>

        {/* Videos grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading &&
            Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="aspect-video rounded-lg bg-accent/50 motion-safe:animate-pulse" aria-hidden />
            ))}
          {videos.slice(0, 6).map((video) => (
            <a
              key={video.id}
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Card className="overflow-hidden bg-card/50 border-border/50 hover:border-border transition-all duration-300 card-hover">
                {/* Video thumbnail */}
                <div className="relative aspect-video bg-accent/50 overflow-hidden">
                  {video.thumbnail ? (
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      sizes="(min-width: 1024px) 320px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-accent to-accent/50">
                      <Play size={40} className="text-muted-foreground/50" />
                    </div>
                  )}

                  {/* Play overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors duration-300 ease-out">
                    <div className="w-14 h-14 flex items-center justify-center rounded-full bg-white/90 text-black opacity-0 group-hover:opacity-100 group-hover:scale-100 transform scale-90 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)]">
                      <Play size={24} fill="currentColor" />
                    </div>
                  </div>
                </div>

                {/* Video meta content */}
                <div className="p-5">
                  <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-foreground/80 transition-colors mb-2">
                    {video.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(video.publishedAt)}
                  </p>
                </div>
              </Card>
            </a>
          ))}
        </div>

        {/* View all videos link */}
        <div className="mt-10 text-center">
          <Button
            asChild
            variant="ghost"
            className="text-muted-foreground hover:text-foreground"
          >
            <a
              href="https://www.youtube.com/@AprendiendoAndo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              {t('youtube.viewAll')}
              <ExternalLink size={16} />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
