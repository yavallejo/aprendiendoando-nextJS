import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { formatDate, getPosts } from '@/lib/blog'

export const metadata = {
  title: 'Artículos',
  description:
    'Guías prácticas en español sobre Git, terminal, productividad en Mac y desarrollo web.',
  alternates: { canonical: 'https://www.aprendiendoando.com/blog' },
}

export default async function BlogPage() {
  const posts = await getPosts()
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main style={{ paddingTop: 'var(--header-height)' }}>
        <div className="max-w-3xl mx-auto px-6 py-16">
          <h1 className="text-4xl md:text-5xl text-foreground">Artículos</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Guías prácticas sobre Git, terminal, productividad en Mac y desarrollo web, basadas en
            los videos del canal y ampliadas con comandos, alternativas y soluciones a problemas
            comunes.
          </p>
          <ul className="mt-10 divide-y divide-border">
            {posts.map((post) => (
              <li key={post.slug} className="py-8">
                <time dateTime={post.date} className="text-sm text-muted-foreground">
                  {formatDate(post.date)}
                </time>
                <h2 className="mt-2 text-2xl text-foreground normal-case!">
                  <Link href={`/blog/${post.slug}`} className="hover:underline underline-offset-4">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 text-muted-foreground">{post.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  )
}
