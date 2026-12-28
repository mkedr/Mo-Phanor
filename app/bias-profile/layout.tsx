import type { Metadata } from 'next'

const description =
  'Answer 10 questions from The Biased Buyer to see which money biases pull on you most when you buy a home, and what to do about each one.'

export const metadata: Metadata = {
  title: 'Your Personal Bias Profile',
  description,
  alternates: { canonical: '/bias-profile' },
  openGraph: { url: '/bias-profile', images: ['/og-image.png'], title: 'Your Personal Bias Profile | Mo Phanor', description },
}

export default function BiasProfileLayout({ children }: { children: React.ReactNode }) {
  return children
}
