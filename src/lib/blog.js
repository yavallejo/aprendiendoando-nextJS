import { readdirSync } from 'node:fs'
import path from 'node:path'

const DIR = path.join(process.cwd(), 'src/content/blog')

export const POST_SLUGS = readdirSync(DIR)
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => file.replace(/\.mdx$/, ''))

/** @returns {Promise<{ slug: string, meta: object, Content: React.ComponentType }>} */
export async function getPost(slug) {
  const { default: Content, meta } = await import(`@/content/blog/${slug}.mdx`)
  return { slug, meta, Content }
}

/** Newest first */
export async function getPosts() {
  const posts = await Promise.all(POST_SLUGS.map(getPost))
  return posts
    .map(({ slug, meta }) => ({ slug, ...meta }))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('es-ES', { dateStyle: 'long', timeZone: 'UTC' })
}
