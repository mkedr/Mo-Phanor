import { NextResponse } from 'next/server'
import { denyUnlessAdmin } from '@/lib/admin-auth'
import { readSubmissions } from '@/lib/form-storage'

export const dynamic = 'force-dynamic'

export async function GET() {
  const denied = await denyUnlessAdmin()
  if (denied) return denied

  try {
    const subscriptions = await readSubmissions<{ id: string; submittedAt: string }>('subscriptions')
    subscriptions.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
    return NextResponse.json(subscriptions, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('Error fetching subscriptions:', error)
    return NextResponse.json({ error: 'Failed to fetch subscriptions' }, { status: 500 })
  }
}
