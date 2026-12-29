import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { HomeStage } from '@/components/home/HomeStage'
import { AppsSection } from '@/components/home/AppsSection'
import { YouTubeSection } from '@/components/YouTubeSection'
import { AboutSection } from '@/components/AboutSection'
import { ContactSection } from '@/components/ContactSection'
import { groupPosts } from '@/data/topics'
import { getPosts } from '@/lib/blog'
import { getYouTubeData } from '@/lib/youtube'

export const revalidate = 3600

export const metadata = {
  title: 'AprendiendoAndo - Productividad y desarrollo web para Mac',
  description:
    'Aprende productividad para desarrolladores en Mac: terminal, Git, herramientas y WordPress avanzado para optimizar tu flujo de trabajo diario.',
}

/** Used when YouTube returns nothing: the videos the articles are based on */
function videosFromPosts(posts) {
  return posts
    .filter((post) => post.videoId)
    .slice(0, 6)
    .map(({ videoId, title }) => ({
      id: videoId,
      title,
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      publishedAt: '',
    }))
}

export default async function HomePage() {
  const [posts, { videos, subscriberCount }] = await Promise.all([getPosts(), getYouTubeData()])

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* overflow-x-clip, not hidden: hidden would break the sticky canvas */}
      <main data-skip-reveal className="overflow-x-clip pt-16 [container-type:inline-size]">
        <HomeStage groups={groupPosts(posts)} />
        <YouTubeSection
          videos={videos.length > 0 ? videos : videosFromPosts(posts)}
          subscriberCount={subscriberCount}
        />
        <AppsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
