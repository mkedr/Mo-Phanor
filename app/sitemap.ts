import { MetadataRoute } from 'next'
import { articlePath, getArticles } from '@/lib/articles'
import { BONUSES_PATH, BOOK_PATH, BOOK_READY, SITE_URL } from '@/lib/site'

export const dynamic = 'force-dynamic'

const landingPages = [
  '/georgia-down-payment-assistance',
  '/georgia-closing-costs',
  '/move-up-buyers',
  '/investors',
  '/heloc',
  '/realtors',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL
  // An article storage problem shouldn't take the whole sitemap down.
  const articles = await getArticles().catch(() => [])
  
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/who-i-help`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/newsletter`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cookie-policy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    ...landingPages.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...articles.map((article) => ({
      url: `${baseUrl}${articlePath(article.slug)}`,
      lastModified: new Date(article.updatedAt || article.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...(BOOK_READY
      ? [BOOK_PATH, BONUSES_PATH, '/bias-profile', '/bias-buster-checklist', '/suggested-reading'].map((path) => ({
          url: `${baseUrl}${path}`,
          lastModified: new Date(),
          changeFrequency: 'monthly' as const,
          priority: 0.8,
        }))
      : []),
  ]
}
