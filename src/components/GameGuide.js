'use client'

import Image from 'next/image'
import { TextSections } from '@/components/TextSections'
import { useLanguage } from '@/components/LanguageProvider'
import { GAME_GUIDES } from '@/data/gameGuides'

export function GameGuide({ slug }) {
  const { lang } = useLanguage()
  const guide = GAME_GUIDES[slug]?.[lang]
  if (!guide) return null

  return (
    <article className="max-w-3xl mx-auto px-6 py-16 text-muted-foreground leading-relaxed">
      <h2 className="text-3xl md:text-4xl text-foreground normal-case!">{guide.title}</h2>
      <p className="mt-4 text-lg">{guide.intro}</p>
      <div className="mt-8 grid grid-cols-3 gap-3 md:gap-6">
        {guide.shots.map((caption, i) => (
          <figure key={caption}>
            <Image
              src={`/images/games/${slug}/${i + 1}.jpg`}
              alt={caption}
              width={824}
              height={1464}
              sizes="(min-width: 768px) 230px, 30vw"
              className="rounded-xl border border-border w-full h-auto"
            />
            <figcaption className="mt-2 text-xs md:text-sm">{caption}</figcaption>
          </figure>
        ))}
      </div>
      <TextSections sections={guide.sections} />
    </article>
  )
}
