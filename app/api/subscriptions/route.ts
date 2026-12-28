import { NextResponse } from 'next/server'
import { denyUnlessAdmin } from '@/lib/admin-auth'
import { readSubmissions } from '@/lib/form-storage'

export const dynamic = 'force-dynamic'

interface SignUp {
  id: string
  interests?: string[]
  submittedAt: string
}

type GuideRequest = Omit<SignUp, 'submittedAt'> & { downloadedAt: string }

export async function GET() {
  const denied = await denyUnlessAdmin()
  if (denied) return denied

  try {
    const [newsletter, guide] = await Promise.all([
      readSubmissions<SignUp>('subscriptions'),
      readSubmissions<GuideRequest>('downloads'),
    ])
    const signUps: SignUp[] = [
      ...newsletter,
      // Tagged so guide requests can be told apart from newsletter sign-ups on the admin page.
      ...guide.map(({ downloadedAt, ...request }) => ({
        ...request,
        interests: ['Free guide', ...(request.interests ?? [])],
        submittedAt: downloadedAt,
      })),
    ]
    signUps.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
    return NextResponse.json(signUps, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('Error fetching subscriptions:', error)
    return NextResponse.json({ error: 'Failed to fetch subscriptions' }, { status: 500 })
  }
}
