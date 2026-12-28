import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { permanentRedirect } from 'next/navigation'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { articlePath, formatArticleDate, getArticles } from '@/lib/articles'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Articles & Resources',
  description:
    'Decision frameworks, market context, and mortgage guidance without jargon. Expert articles to help you make confident mortgage decisions.',
  alternates: { canonical: '/articles' },
  openGraph: {
    url: '/articles',
    images: ['/og-image.png'],
    title: 'Articles & Resources | Mo Phanor',
    description: 'Decision frameworks, market context, and mortgage guidance without jargon.',
  },
}

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string | string[] }>
}) {
  // Articles used to open at /articles?view=<slug>. Keep those links working.
  const { view } = await searchParams
  if (typeof view === 'string' && view) permanentRedirect(articlePath(encodeURIComponent(view)))

  const articles = await getArticles()

  return (
    <div className="min-h-screen bg-background">
      <SiteNav />

      <section className="bg-primary py-16 md:py-24 pt-28 md:pt-40">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
              ARTICLES & RESOURCES
            </h1>
            <p className="text-lg md:text-xl text-white leading-relaxed max-w-3xl mx-auto">
              Decision frameworks to choose confidently, market context without predictions, and mortgage guidance without jargon.
            </p>
          </div>
        </div>
      </section>

      {articles.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-foreground/80">No articles yet. Check back soon!</p>
        </div>
      ) : (
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <p className="text-foreground/80 mb-8">
                {articles.length} article{articles.length !== 1 ? 's' : ''} available
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <Link
                    key={article.id}
                    href={articlePath(article.slug)}
                    className="bg-card rounded-xl overflow-hidden shadow hover:shadow-lg transition-shadow group"
                  >
                    <div className="relative aspect-[16/9]">
                      {article.image ? (
                        <Image
                          src={article.image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent" />
                      )}
                      {article.featured && (
                        <span className="absolute top-3 left-3 px-2 py-1 bg-primary text-white text-xs font-medium rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      {article.category && (
                        <span className="text-primary text-xs font-medium mb-2 block">{article.category}</span>
                      )}
                      <h2 className="font-heading text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {article.title}
                      </h2>
                      {article.subtitle && (
                        <p className="text-foreground/80 text-sm line-clamp-2 mb-3">{article.subtitle}</p>
                      )}
                      <div className="flex items-center justify-between text-xs text-foreground/80">
                        <span>{formatArticleDate(article.publishedAt)}</span>
                        <span className="text-primary font-medium">Read More &rarr;</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  )
}
