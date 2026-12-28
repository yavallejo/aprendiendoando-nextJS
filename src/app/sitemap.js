import { GAMES } from '@/data/games'
import { getPosts } from '@/lib/blog'

const siteUrl = 'https://www.aprendiendoando.com'

export default async function sitemap() {
  const posts = await getPosts()
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/games`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/blog`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.date,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
    ...['about', 'privacy', 'terms'].map((page) => ({
      url: `${siteUrl}/${page}`,
      changeFrequency: 'yearly',
      priority: page === 'about' ? 0.6 : 0.2,
    })),
    ...GAMES.map((g) => ({
      url: `${siteUrl}/games/${g.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
  ]
}

