import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { Button } from '@/components/ui/button'
import { BOOK, BONUSES_PATH, READING_GUIDE } from '@/lib/site'

const description = 'Free extras for readers of The Biased Buyer by Mo Phanor.'

export const metadata: Metadata = {
  title: 'Reader Bonuses',
  description,
  alternates: { canonical: BONUSES_PATH },
  openGraph: { url: BONUSES_PATH, images: ['/og-image.png'], title: 'Reader Bonuses | Mo Phanor', description },
}

const bonuses = [
  {
    title: 'The Personal Bias Profile',
    text: 'Answer 10 questions to see which biases pull on you most, with a Bias Buster for each one. Takes about five minutes.',
    href: '/bias-profile',
    action: 'Take the profile',
  },
  {
    title: 'The Bias Buster Checklist',
    text: 'Every rule in one place. Print it and take it to showings, lender meetings and closing.',
    href: '/bias-buster-checklist',
    action: 'Open the checklist',
  },
  ...(READING_GUIDE
    ? [
        {
          title: 'The Suggested Reading guide',
          text: 'The books and research behind the ideas, for when you want to go deeper.',
          href: READING_GUIDE,
          action: 'Open the reading guide',
        },
      ]
    : []),
]

export default function ReaderBonusesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteNav />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-white to-[#DCE6E8] pt-32 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">
              <div className="flex-1">
                <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground text-balance mb-5">
                  Your reader bonuses
                </h1>
                <p className="text-lg leading-relaxed text-foreground">
                  Thank you for reading <em>{BOOK.title}</em>. These extras are free, and they’re made to travel with you
                  through your search.
                </p>
              </div>
              {BOOK.cover && (
                <Image src={BOOK.cover} alt={`Cover of ${BOOK.title}`} width={800} height={1204} priority className="w-36 md:w-44 h-auto shadow-xl" />
              )}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
              {bonuses.map(({ title, text, href, action }) => (
                <div key={title} className="flex flex-col rounded-xl bg-white border border-border p-7">
                  <h2 className="font-heading text-2xl font-bold text-foreground mb-3">{title}</h2>
                  <p className="text-black/80 leading-relaxed mb-6 flex-1">{text}</p>
                  <Button asChild className="self-start bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold">
                    <a href={href}>{action}</a>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Tell me how it goes</h2>
              <p className="text-lg leading-relaxed text-black/80 mb-6">
                I would love to hear about your homebuying journey: which biases you caught in yourself, and what you wish
                I had told you sooner. Your stories make the next edition better. I won’t share yours without asking you
                first.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="bg-[#1e3a5f] hover:bg-[#152a45] text-white font-semibold">
                  <a href="mailto:talktomo@mophanor.com?subject=My%20Biased%20Buyer%20story">Email Mo your story</a>
                </Button>
                <Button asChild variant="outline" className="bg-white">
                  <a href="/newsletter">Join the newsletter</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
