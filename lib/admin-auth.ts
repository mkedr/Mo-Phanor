import { createHmac, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

const COOKIE = 'admin_session'
const MAX_AGE_SECONDS = 60 * 60 * 8

const sign = (value: string, secret: string) => createHmac('sha256', secret).update(value).digest('hex')

function matches(a: string, b: string) {
  // Compare fixed-length digests so the check takes the same time for any input.
  return timingSafeEqual(Buffer.from(sign(a, 'compare')), Buffer.from(sign(b, 'compare')))
}

export function isCorrectPassword(password: unknown) {
  const secret = process.env.ADMIN_PASSWORD
  return Boolean(secret) && typeof password === 'string' && matches(password, secret!)
}

export async function startAdminSession() {
  const expires = String(Date.now() + MAX_AGE_SECONDS * 1000)
  ;(await cookies()).set(COOKIE, `${expires}.${sign(expires, process.env.ADMIN_PASSWORD!)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: MAX_AGE_SECONDS,
  })
}

export async function endAdminSession() {
  ;(await cookies()).delete(COOKIE)
}

export async function isAdmin() {
  const secret = process.env.ADMIN_PASSWORD
  if (!secret) return false
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? '').split('.')
  return Boolean(expires && signature) && matches(signature, sign(expires, secret)) && Number(expires) > Date.now()
}

/** Returns a 401 response when the visitor is not signed in as admin, otherwise null. */
export async function denyUnlessAdmin() {
  return (await isAdmin()) ? null : NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
}
