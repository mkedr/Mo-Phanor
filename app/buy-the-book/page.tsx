import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { ChapterForm } from '@/components/chapter-form'
import { CHAPTER_FILE } from '@/lib/follow-up'
import { BONUSES_PATH, BOOK, BOOK_PATH, BOOK_READY } from '@/lib/site'

const description = BOOK.headline ?? 'Order the book by Mo Phanor, Mortgage Decision Coach.'

export const metadata: Metadata = {
  title: BOOK.title ?? 'Buy the Book',
  description,
  alternates: { canonical: BOOK_PATH },
  openGraph: {
    title: `${BOOK.title ?? 'Buy the Book'} | Mo Phanor`,
    description,
    url: BOOK_PATH,
    images: [BOOK.cover ?? '/og-image.png'],
  },
  // Keep the page out of search results until the book details are in place.
  ...(!BOOK_READY && { robots: { index: false, follow: true } }),
}

export default function BuyTheBookPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteNav />
      <main className="flex-1 flex items-center bg-gradient-to-br from-white to-[#DCE6E8] pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 md:gap-20 items-center">
            <div className="flex justify-center">
              {BOOK.cover ? (
                <Image
                  src={BOOK.cover}
                  alt={`Cover of ${BOOK.title ?? 'the book'} by Mo Phanor`}
                  width={800}
                  height={1204}
                  priority
                  className="w-60 md:w-80 h-auto -rotate-6 shadow-2xl"
                />
              ) : (
                <div className="w-60 md:w-80 aspect-[2/3] -rotate-6 shadow-2xl bg-foreground text-white flex flex-col justify-between p-8">
                  <p className="font-heading text-3xl font-bold text-balance">{BOOK.title ?? 'Book cover'}</p>
                  <p className="text-sm">Mo Phanor</p>
                </div>
              )}
            </div>
            <div className="text-center md:text-left">
              {BOOK.title && (
                <p className="mb-5 text-foreground">
                  <span className="block font-heading text-xl font-bold">{BOOK.title}</span>
                  {BOOK.subtitle}
                </p>
              )}
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-balance mb-6">
                {BOOK.headline ?? BOOK.title ?? 'Buy the Book'}
              </h1>
              <div className="space-y-4 text-lg leading-relaxed text-foreground mb-10">
                <p>
                  Most people learn how mortgages work while they&apos;re being sold one. By then, the first number they
                  heard, the house they fell for and the fear of losing it are already shaping the decision.
                </p>
                <p>
                  <em>The Biased Buyer</em> shows you how to spot those biases, understand the terms and ask the right
                  questions before you sit down with a lender, so the decision stays yours.
                </p>
              </div>
              {BOOK.buyUrl ? (
                <a
                  href={BOOK.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border-2 border-foreground px-10 py-4 font-semibold text-foreground hover:bg-foreground hover:text-white transition-colors"
                >
                  Order {BOOK.title ?? 'the Book'}
                </a>
              ) : (
                <p className="text-lg text-foreground">Coming soon</p>
              )}
              <p className="mt-8 text-foreground">
                Already have the book?{' '}
                <a href={BONUSES_PATH} className="font-semibold text-[#0F766E] underline underline-offset-2">
                  Claim your free reader bonuses
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
      {CHAPTER_FILE && (
        <section id="free-chapter" className="bg-white py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-md">
              <h2 className="mb-4 font-heading text-3xl font-bold text-balance text-foreground">Read a chapter for free</h2>
              <p className="mb-8 text-lg leading-relaxed text-foreground">
                Not sure yet? Start with one chapter of <em>{BOOK.title}</em>.
              </p>
              <ChapterForm />
            </div>
          </div>
        </section>
      )}
      <SiteFooter />
    </div>
  )
}
