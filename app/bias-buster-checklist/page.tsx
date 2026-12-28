import type { Metadata } from 'next'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { PrintButton } from '@/components/print-button'
import { BIASES, ENVELOPE } from '@/lib/bias-profile'
import { BOOK } from '@/lib/site'

const description = 'The Bias Busters from The Biased Buyer in one printable checklist to take through your home search.'

export const metadata: Metadata = {
  title: 'The Bias Buster Checklist',
  description,
  alternates: { canonical: '/bias-buster-checklist' },
  openGraph: { url: '/bias-buster-checklist', images: ['/og-image.png'], title: 'The Bias Buster Checklist | Mo Phanor', description },
}

const items = [
  ...BIASES.map(({ buster, name, chapter, action }) => ({ title: buster, note: `${name}, Chapter ${chapter}`, action })),
  { title: ENVELOPE.name, note: `Your plan, Chapter ${ENVELOPE.chapter}`, action: ENVELOPE.action },
]

export default function ChecklistPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background print:bg-white">
      <SiteNav />
      <main className="flex-1 container mx-auto px-4 pt-28 md:pt-36 pb-20 print:p-0 print:max-w-none">
        <div className="max-w-3xl mx-auto print:max-w-none">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground text-balance mb-5 print:text-2xl print:mb-1">
            The Bias Buster Checklist
          </h1>
          <p className="text-lg leading-relaxed text-black/80 mb-6 print:text-xs print:mb-2">
            One rule for each bias in <em>{BOOK.title}</em>. Start with the two or three that match your profile, and set
            them while you’re calm.
          </p>
          <PrintButton />
          <ul className="mt-10 space-y-4 print:mt-0 print:space-y-0">
            {items.map(({ title, note, action }) => (
              <li
                key={title}
                className="flex gap-4 rounded-xl bg-white border border-border p-5 md:p-6 break-inside-avoid print:rounded-none print:border-0 print:border-b print:px-0 print:py-1.5 print:gap-3"
              >
                <span aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 rounded border-2 border-[#0F766E] print:h-4 print:w-4 print:mt-0.5" />
                <div>
                  <h2 className="font-heading text-lg font-bold text-foreground print:text-[13px] print:inline">{title}</h2>
                  <p className="text-sm text-black/70 mb-2 print:text-[11px] print:inline print:ml-2">{note}</p>
                  <p className="text-black/80 leading-relaxed print:text-[11.5px] print:leading-snug">{action}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-black/70 print:mt-2 print:text-[10px]">
            Mo Phanor, Mortgage Decision Coach™, Loan Officer, NMLS# 2420740. Licensed in Georgia. 404-692-2444,
            mophanor.com. Equal Housing Opportunity. General education, not financial advice or a commitment to lend.
          </p>
          <p className="mt-6 print:hidden">
            <a href="/bias-profile" className="text-[#0F766E] font-semibold underline underline-offset-2">
              Not sure where to start? Take the Personal Bias Profile.
            </a>
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
