import { cache } from 'react'
import { list, put } from '@vercel/blob'
import sample from '@/data/articles.json'

const STORAGE_KEY = 'data/articles.json'

export interface Article {
  id: string
  title: string
  subtitle: string
  content: string
  image: string
  slug: string
  publishedAt: string
  featured: boolean
  author?: string
  readTime?: string
  category?: string
  updatedAt?: string
}

export interface Store {
  articles: Article[]
  lastUpdated?: string
}

export const defaults: Store = {
  articles: [{
    id: "four-mortgage-decisions",
    title: "The 4 Mortgage Decisions That Actually Matter",
    subtitle: "Stop obsessing over the rate. Here's what actually shapes your financial outcome.",
    content: `The mortgage industry wants you focused on the rate...`,
    image: "",
    slug: "four-mortgage-decisions",
    publishedAt: "2026-03-05",
    featured: true,
    author: "Mo Phanor",
    readTime: "8 min read",
    category: "Mortgage Strategy"
  }],
  lastUpdated: new Date().toISOString()
}

/** Reads the saved articles. Throws if storage can't be read, so nobody saves over articles they couldn't load. */
export async function readStore(): Promise<Store> {
  const { blobs } = await list({ prefix: 'data/' })
  const blob =
    blobs.find((b) => b.pathname === STORAGE_KEY) ||
    blobs
      .filter((b) => b.pathname.startsWith('data/articles'))
      .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())[0]
  if (!blob) return defaults

  const res = await fetch(`${blob.url}?_=${Date.now()}`, { cache: 'no-store' })
  if (!res.ok) throw new Error(`Could not read stored articles (${res.status})`)
  const data = await res.json()
  return {
    ...data,
    articles: (data.articles || []).map((a: Article) => ({
      ...a,
      content: a.content || '',
      author: a.author || 'Mo Phanor',
      readTime: a.readTime || '5 min read',
      category: a.category || 'Mortgage Strategy',
    })),
  }
}

/** Articles for public pages. Without storage set up (local development), shows the sample in data/articles.json. */
export const getArticles = cache(async (): Promise<Article[]> => {
  try {
    return (await readStore()).articles
  } catch (error) {
    if (!process.env.BLOB_READ_WRITE_TOKEN) return sample.articles
    throw error
  }
})

export async function saveStore(store: Store): Promise<void> {
  store.lastUpdated = new Date().toISOString()
  
  // IMPORTANT: allowOverwrite must be true for blob updates
  await put(STORAGE_KEY, JSON.stringify(store, null, 2), {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,  // Required for updates
  })
}

export const articlePath = (slug: string) => `/articles/${slug}`

export const formatArticleDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
