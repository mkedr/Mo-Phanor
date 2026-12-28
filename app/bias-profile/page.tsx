import type { Metadata } from 'next'
import { BiasProfile } from '@/components/bias-profile'

const description =
  'Answer 10 questions from The Biased Buyer to see which money biases pull on you most when you buy a home, and what to do about each one.'

export const metadata: Metadata = {
  title: 'Your Personal Bias Profile',
  description,
  alternates: { canonical: '/bias-profile' },
  openGraph: { url: '/bias-profile', images: ['/og-image.png'], title: 'Your Personal Bias Profile | Mo Phanor', description },
}

// Resend only delivers to visitors from a verified domain. The email form stays off the live site until both settings
// are in place in Vercel: RESEND_API_KEY and EMAIL_FROM, e.g. "Mo Phanor <mo@mophanor.com>". Previews always show it.
const canEmail =
  Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM) || process.env.VERCEL_ENV === 'preview'

export default function BiasProfilePage() {
  return <BiasProfile canEmail={canEmail} />
}
