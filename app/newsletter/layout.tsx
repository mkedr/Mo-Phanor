import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Newsletter',
  description: 'Mortgage decision tips, market insights and behavioral economics strategies for smarter homebuying, sent to your inbox.',
  openGraph: {
    url: '/newsletter',
    images: ['/og-image.png'],
    title: 'Newsletter | Mo Phanor',
    description: 'Mortgage decision tips and behavioral economics strategies for smarter homebuying.',
  },
}

export default function NewsletterLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
