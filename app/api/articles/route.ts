import { NextRequest, NextResponse } from 'next/server'
import { denyUnlessAdmin } from '@/lib/admin-auth'
import { defaults, getArticles, readStore, saveStore, type Article } from '@/lib/articles'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET() {
  try {
    return NextResponse.json(await getArticles(), {
      headers: { 'Cache-Control': 'no-store' }
    })
  } catch (e) {
    console.error('GET:', e)
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const denied = await denyUnlessAdmin()
  if (denied) return denied

  try {
    const body = await req.json()
    if (!body.title) return NextResponse.json({ error: 'Title required' }, { status: 400 })

    const store = await readStore()
    const baseSlug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    
    let slug = baseSlug
    let n = 1
    while (store.articles.some(a => a.slug === slug)) slug = `${baseSlug}-${n++}`

    const article: Article = {
      id: slug,
      title: body.title,
      subtitle: body.subtitle || '',
      content: body.content || '',
      image: body.image || '',
      slug,
      publishedAt: new Date().toISOString().split('T')[0],
      featured: body.featured || false,
      author: body.author || 'Mo Phanor',
      readTime: body.readTime || '5 min read',
      category: body.category || 'Mortgage Strategy',
      updatedAt: new Date().toISOString()
    }

    store.articles.unshift(article)
    await saveStore(store)
    return NextResponse.json({ success: true, article })
  } catch (e) {
    console.error('POST:', e)
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}

export async function PUT(req: Request) {
  const denied = await denyUnlessAdmin()
  if (denied) return denied

  try {
    const { id, ...updates } = await req.json()
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })

    const store = await readStore()
    const i = store.articles.findIndex(a => a.id === id)
    if (i === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    store.articles[i] = { ...store.articles[i], ...updates, updatedAt: new Date().toISOString() }
    await saveStore(store)
    return NextResponse.json({ success: true, article: store.articles[i] })
  } catch (e) {
    console.error('PUT:', e)
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  const denied = await denyUnlessAdmin()
  if (denied) return denied

  try {
    let id = req.nextUrl.searchParams.get('id')

    if (!id) {
      try {
        const body = await req.json()
        id = body.id
      } catch {
        // no body provided
      }
    }

    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })

    const store = await readStore()
    const i = store.articles.findIndex(a => a.id === id)
    if (i === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    store.articles.splice(i, 1)
    await saveStore(store)
    return NextResponse.json({ success: true })
  } catch (e) {
    console.error('DELETE:', e)
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}

export async function PATCH() {
  const denied = await denyUnlessAdmin()
  if (denied) return denied

  try {
    await saveStore(defaults)
    return NextResponse.json({ success: true, articles: defaults.articles })
  } catch (e) {
    console.error('PATCH:', e)
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}
