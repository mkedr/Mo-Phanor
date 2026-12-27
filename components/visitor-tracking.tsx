'use client'

import { useEffect } from 'react'
import { track } from '@vercel/analytics'
import { Analytics } from '@vercel/analytics/next'
import { BOOK, BOOKING_URL, HELOC_URL, MORTGAGE_URL } from '@/lib/site'

// Clicks are matched by link address, so new buttons are counted without extra code.
const TRACKED_LINKS = [
  { url: BOOKING_URL, event: 'Book a call click' },
  { url: MORTGAGE_URL, event: 'Apply click', loan: 'Mortgage' },
  { url: HELOC_URL, event: 'Apply click', loan: 'HELOC' },
  ...(BOOK.buyUrl ? [{ url: BOOK.buyUrl, event: 'Order book click' }] : []),
]

function onClick(event: MouseEvent) {
  const link = (event.target as Element | null)?.closest?.('a')
  const match = link && TRACKED_LINKS.find(({ url }) => link.href === url)
  if (!match) return
  const placement = link.closest('nav, header') ? 'Menu' : link.closest('footer') ? 'Footer' : 'Page'
  track(match.event, { placement, ...(match.loan && { loan: match.loan }) })
}

/** Counts page visits and clicks without cookies. Never send names, emails or phone numbers to track(). */
export function VisitorTracking() {
  useEffect(() => {
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  // Mo's own visits to the admin pages are left out.
  return <Analytics beforeSend={(event) => (new URL(event.url).pathname.startsWith('/admin') ? null : event)} />
}
