import Image from 'next/image'
import Link from 'next/link'
import { Play } from 'lucide-react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { POST_SLUGS, formatDate, getPost } from '@/lib/blog'

const siteUrl = 'https://www.aprendiendoando.com'

export const dynamicParams = false

export function generateStaticParams() {
  return POST_SLUGS.map((slug) => ({ slug }))
}

const thumbnail = (videoId) => `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`

export async function generateMetadata({ params }) {
  const { slug } = await params
  const { meta } = await getPost(slug)
  const url = `${siteUrl}/blog/${slug}`
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: meta.title,
      description: meta.description,
      url,
      locale: 'es_ES',
      publishedTime: meta.date,
      images: [thumbnail(meta.videoId)],
    },
  }
}

export default async function PostPage({ params }) {
  const { slug } = await params
  const { meta, Content } = await getPost(slug)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    inLanguage: 'es',
    image: thumbnail(meta.videoId),
    mainEntityOfPage: `${siteUrl}/blog/${slug}`,
    author: { '@type': 'Person', name: 'Yan Vallejo', url: `${siteUrl}/about` },
  }

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main style={{ paddingTop: 'var(--header-height)' }}>
        <article lang="es" className="max-w-3xl mx-auto px-6 py-16">
          <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground">
            ← Artículos
          </Link>
          <h1 className="mt-6 text-3xl md:text-5xl text-foreground normal-case!">{meta.title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Por{' '}
            <Link href="/about" className="underline underline-offset-4 hover:text-foreground">
              Yan Vallejo
            </Link>{' '}
            · <time dateTime={meta.date}>{formatDate(meta.date)}</time>
          </p>
          {/* A link, not an embed: the YouTube player would set third-party cookies */}
          <a
            href={`https://www.youtube.com/watch?v=${meta.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 block overflow-hidden rounded-xl border border-border"
          >
            <span className="relative block aspect-video">
              <Image
                src={thumbnail(meta.videoId)}
                alt=""
                fill
                priority
                sizes="(min-width: 768px) 720px, 100vw"
                className="object-cover"
              />
            </span>
            <span className="flex items-center gap-2 p-4 text-sm text-foreground group-hover:underline">
              <Play size={16} aria-hidden />
              Ver el video original en YouTube
            </span>
          </a>
          <div className="article mt-10">
            <Content />
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
