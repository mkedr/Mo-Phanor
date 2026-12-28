import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { ArticleContent } from '@/components/article-content'
import { ArticleSchema } from '@/components/json-ld'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { Button } from '@/components/ui/button'
import { articlePath, formatArticleDate, getArticles } from '@/lib/articles'
import { BOOKING_URL } from '@/lib/site'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

async function findArticle(params: Props['params']) {
  const slug = decodeURIComponent((await params).slug)
  return (await getArticles()).find((article) => article.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await findArticle(params)
  const url = articlePath(article.slug)
  const images = [article.image || '/og-image.png']
  return {
    title: article.title,
    description: article.subtitle,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: article.title,
      description: article.subtitle,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images,
    },
    twitter: { card: 'summary_large_image', title: article.title, description: article.subtitle, images },
  }
}

export default async function ArticlePage({ params }: Props) {
  const article = await findArticle(params)

  return (
    <div className="min-h-screen bg-background">
      <ArticleSchema
        title={article.title}
        description={article.subtitle}
        publishedAt={article.publishedAt}
        image={article.image || undefined}
      />
      <SiteNav />

      <main>
        <header className="container mx-auto px-4 pt-24 md:pt-32 pb-6">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-foreground/80 hover:text-primary mb-6 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All articles
            </Link>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              {article.title}
            </h1>
            {article.subtitle && <p className="text-lg md:text-xl text-foreground/80 mb-5">{article.subtitle}</p>}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-foreground/80 text-sm">
              {article.category && <span className="text-primary font-medium">{article.category}</span>}
              {article.author && <span>Written by {article.author}</span>}
              <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
              {article.readTime && <span>{article.readTime}</span>}
            </div>
          </div>
        </header>

        {article.image && (
          <div className="container mx-auto px-4 mb-8">
            <div className="relative aspect-[2/1] max-w-4xl mx-auto overflow-hidden rounded-lg">
              <Image
                src={article.image}
                alt=""
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 896px"
              />
            </div>
          </div>
        )}

        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-3xl mx-auto">
            <article className="text-foreground">
              {article.content ? (
                <ArticleContent content={article.content} />
              ) : (
                <p className="text-foreground/80 italic">
                  This article has no content yet. Check back soon for the full article.
                </p>
              )}
            </article>

            <section className="bg-muted rounded-xl p-8 mt-12">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                Ready to Apply These Insights to Your Situation?
              </h2>
              <p className="text-foreground/80 mb-6">
                If you&apos;ve read this far, you&apos;ve probably already gotten three different answers from three
                different people — and none of them felt quite right. A free 30-minute call isn&apos;t a sales pitch.
                It&apos;s a focused conversation to figure out which decisions actually matter most in your specific
                situation.
              </p>
              <Button size="lg" asChild className="bg-primary hover:bg-[#115E59] text-white font-semibold">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  Book a Free Call
                </a>
              </Button>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
