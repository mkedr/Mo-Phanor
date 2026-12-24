import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { BOOK, BOOK_PATH, BOOK_READY } from '@/lib/site'

const description = BOOK.headline ?? 'Order the book by Mo Phanor, Mortgage Decision Coach.'

export const metadata: Metadata = {
  title: 'Buy the Book',
  description,
  alternates: { canonical: BOOK_PATH },
  openGraph: {
    title: 'Buy the Book | Mo Phanor',
    description,
    url: BOOK_PATH,
    images: ['/og-image.png'],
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
                  width={640}
                  height={960}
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
              <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground text-balance mb-8">
                {BOOK.headline ?? BOOK.title ?? 'Buy the Book'}
              </h1>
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
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
