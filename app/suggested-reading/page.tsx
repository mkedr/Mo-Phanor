import type { Metadata } from 'next'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { PrintButton } from '@/components/print-button'
import { BOOK } from '@/lib/site'

const description = 'The books, research and free tools behind The Biased Buyer, with a short note on each.'

export const metadata: Metadata = {
  title: 'Suggested Reading and Research',
  description,
  alternates: { canonical: '/suggested-reading' },
  openGraph: { url: '/suggested-reading', images: ['/og-image.png'], title: 'Suggested Reading and Research | Mo Phanor', description },
}

// Appendix C of The Biased Buyer, in the book's wording. Links go to free, official sources.
const sections: { title: string; items: { title: string; by: string; note: string; link?: { label: string; href: string } }[] }[] = [
  {
    title: 'Foundations: How the Mind Decides',
    items: [
      { title: 'Thinking, Fast and Slow', by: 'Daniel Kahneman', note: 'The single most important source behind this book. Kahneman’s account of System 1 and System 2 thinking, anchoring, loss aversion, and optimism runs underneath nearly every chapter. The most accessible chapters for our purposes are those on prospect theory and the two systems. A landmark, and surprisingly readable.' },
      { title: 'Nudge: Improving Decisions About Health, Wealth, and Happiness', by: 'Richard H. Thaler and Cass R. Sunstein', note: 'The practical, policy-minded application of behavioral economics. Most relevant here for its central insight, the one this whole book rests on, that good outcomes come from better decision architecture rather than greater willpower.' },
      { title: 'Predictably Irrational', by: 'Dan Ariely', note: 'The friendliest door into cognitive bias for a general reader. It does not address real estate, but it makes the patterns vivid and memorable, and it pairs well with this book as a lighter companion.' },
      { title: 'The Optimism Bias', by: 'Tali Sharot', note: 'A focused, approachable treatment of the optimism bias from Chapter 11, including why the brain is wired to expect the best and what that costs us. Useful if the hidden-costs chapter struck a nerve.' },
    ],
  },
  {
    title: 'Behavioral Economics Meets the Housing Market',
    items: [
      { title: '“Loss Aversion and Seller Behavior: Evidence from the Housing Market”', by: 'David Genesove and Christopher Mayer, Quarterly Journal of Economics (2001)', note: 'The foundational study connecting loss aversion to real estate. It documents how sellers who paid more for their homes hold out for higher prices even in falling markets, at real cost to themselves. Behind an academic paywall, but the finding shaped Chapters 4 and 6 of this book.' },
      { title: 'Irrational Exuberance', by: 'Robert J. Shiller', note: 'Particularly the chapters on housing. Shiller shows how individual psychology aggregates into market-wide booms and busts. Best read for context on why the market around you behaves as it does, and why timing it is harder than it looks.' },
      { title: 'Misbehaving: The Making of Behavioral Economics', by: 'Richard H. Thaler', note: 'Part memoir, part history of the field, and the original home of the mental accounting and endowment effect ideas in Chapters 4 and 10. A warm, story-driven account of how these concepts were discovered.' },
    ],
  },
  {
    title: 'Consumer Mortgage Behavior and Practical Data',
    items: [
      { title: 'Mortgage Market Activity and Trends', by: 'Consumer Financial Protection Bureau (annual reports)', note: 'Freely available and genuinely useful. The CFPB’s data on how few buyers shop for a mortgage, and what that costs them, underlies the one-lender findings cited throughout this book. Start here if you want the numbers behind the argument.', link: { label: 'See the CFPB’s reports', href: 'https://www.consumerfinance.gov/data-research/research-reports/?topics=home-mortgage-disclosure-act' } },
      { title: 'Owning a Home', by: 'Consumer Financial Protection Bureau (consumer toolkit and rate-shopping tools)', note: 'A free, plain-language set of tools for comparing loan estimates and understanding closing costs. The closest thing to a neutral, no-sales-pressure guide to the mortgage mechanics this book asks you to navigate.', link: { label: 'Open the CFPB’s tools', href: 'https://www.consumerfinance.gov/owning-a-home/' } },
      { title: 'National Housing Survey', by: 'Fannie Mae (monthly)', note: 'Freely available data on what homebuyers expect, believe, and decide. A good window into how the typical buyer thinks, and therefore into the biases this book is built around.', link: { label: 'Read about the survey', href: 'https://www.fanniemae.com/data-and-insights/surveys-indices/national-housing-survey/about-national-housing-survey' } },
      { title: 'HUD-Approved Housing Counseling', by: 'U.S. Department of Housing and Urban Development', note: 'Not a book but a resource. Free or low-cost counseling from HUD-approved counselors is available in most areas and is especially valuable for first-time buyers and those using FHA or other government-backed loans. A real human counterweight to the pressures this book describes.', link: { label: 'Find a counselor near you', href: 'https://www.consumerfinance.gov/find-a-housing-counselor/' } },
    ],
  },
]

export default function SuggestedReadingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background print:bg-white">
      <SiteNav />
      <main className="flex-1 container mx-auto px-4 pt-28 md:pt-36 pb-20 print:p-0 print:max-w-none">
        <div className="max-w-3xl mx-auto print:max-w-none">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground text-balance mb-5 print:text-2xl print:mb-2">
            Suggested Reading and Research
          </h1>
          <div className="text-lg leading-relaxed text-black/80 mb-6 print:text-sm print:mb-3">
            <p>
              <em>{BOOK.title}</em> stands on the work of many researchers and writers who studied how people actually make
              decisions. If any chapter sparked your curiosity, these sources are where to follow it. None of them is
              required to use the book well.
            </p>
          </div>
          <PrintButton />
          {sections.map(({ title, items }) => (
            <section key={title} className="mt-12 print:mt-5">
              <h2 className="font-heading text-2xl font-bold text-[#0F766E] mb-5 print:text-base print:mb-2 break-after-avoid">{title}</h2>
              <ul className="space-y-7 print:space-y-3">
                {items.map((item) => (
                  <li key={item.title} className="break-inside-avoid print:text-xs">
                    <h3 className="font-heading text-lg font-bold text-foreground print:text-sm">{item.title}</h3>
                    <p className="text-sm text-black/70 mb-2 print:text-xs print:mb-0.5">{item.by}</p>
                    <p className="text-black/80 leading-relaxed print:leading-snug">{item.note}</p>
                    {item.link && (
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 text-[#0F766E] font-semibold underline underline-offset-2 print:mt-0.5"
                      >
                        {item.link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <div className="mt-12 rounded-xl bg-[#F5F5F0] p-6 md:p-8 print:mt-5 print:p-0 print:bg-white print:text-xs break-inside-avoid">
            <h2 className="font-heading text-xl font-bold text-foreground mb-3 print:text-sm print:mb-1">A closing word on sources</h2>
            <p className="text-black/80 leading-relaxed print:leading-snug">
              Behavioral economics is a living field, and some early findings have been refined or qualified by later
              research. I have tried throughout this book to lean on the patterns that are well established and to be honest
              where the science is still settling. If you read deeply enough to find the places where the experts disagree,
              you will have learned the most important lesson of all, which is to hold your own conclusions with the same
              humility this book asks you to bring to the biggest purchase of your life.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
