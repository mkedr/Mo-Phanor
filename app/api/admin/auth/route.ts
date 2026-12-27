import { NextResponse } from 'next/server'
import { endAdminSession, isAdmin, isCorrectPassword, startAdminSession } from '@/lib/admin-auth'

export async function GET() {
  return NextResponse.json({ authenticated: await isAdmin() })
}

export async function POST(request: Request) {
  try {
    const { password } = await request.json()

    if (!process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: 'Admin password not configured' }, { status: 500 })
    }
    if (!isCorrectPassword(password)) {
      return NextResponse.json({ error: 'Invalid password' }, { status: 401 })
    }

    await startAdminSession()
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Auth error:', error)
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 })
  }
}

export async function DELETE() {
  await endAdminSession()
  return NextResponse.json({ success: true })
}
