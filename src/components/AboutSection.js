'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'

const FACTS = [
  ['home.factWork', 'about.feature1Desc'],
  ['home.factTeams', 'about.feature2Desc'],
  ['home.factCommunity', 'about.feature3Desc'],
]

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <section id="about-me" className="py-[clamp(4rem,9vw,8rem)]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-10 px-6 md:grid-cols-12 md:gap-6">
        <div className="relative aspect-4/5 w-full max-w-sm overflow-hidden rounded-xl bg-muted md:col-span-4 md:max-w-none">
          <Image
            src="/yan-vallejo.jpg"
            alt={t('about.imageAlt')}
            fill
            sizes="(min-width: 1200px) 368px, (min-width: 768px) 33vw, (min-width: 432px) 384px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="md:col-span-8 md:pl-6 lg:pl-12">
          <h2 className="text-[clamp(2rem,3.2vw,3rem)] leading-[1.05]">
            {t('about.heading')}
          </h2>
          <p className="mt-6 max-w-[62ch] text-[1.0625rem] leading-[1.6] text-muted-foreground">
            {t('about.introBefore')}
            <strong className="text-foreground">AprendiendoAndo</strong>
            {t('about.introAfter')}
          </p>

          <dl className="mt-10 border-t border-border">
            {FACTS.map(([term, description]) => (
              <div
                key={term}
                className="grid grid-cols-1 gap-1 border-b border-border py-5 sm:grid-cols-[10rem_1fr] sm:gap-6"
              >
                <dt className="font-medium">{t(term)}</dt>
                <dd className="max-w-[62ch] text-muted-foreground">{t(description)}</dd>
              </div>
            ))}
          </dl>

          <Link
            href="/about"
            className="mt-8 inline-block rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {t('home.aboutMore')}
          </Link>
        </div>
      </div>
    </section>
  )
}
