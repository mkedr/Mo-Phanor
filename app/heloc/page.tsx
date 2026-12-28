import {
  ComparisonTable,
  LandingPage,
  Notice,
  Points,
  Section,
  Sources,
  TextLink,
  landingMetadata,
} from '@/components/landing-page'
import { HELOC_URL } from '@/lib/site'

const CFPB_HELOC = 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-heloc-en-107/'
const CFPB_BROCHURE = 'https://files.consumerfinance.gov/f/documents/cfpb_heloc-brochure.pdf'

export const metadata = landingMetadata(
  '/heloc',
  'HELOCs for Georgia Homeowners',
  'How a home equity line of credit works, how it compares with a home equity loan or cash-out refinance, and the risks to weigh first.',
)

export default function HelocPage() {
  return (
    <LandingPage
      title="Should you borrow against your home?"
      intro="A home equity line of credit, or HELOC, lets you borrow against your home as you need the money. It can keep your current mortgage in place. It also puts your home behind the debt, so the decision deserves more than a quick application."
      image="/images/entryway.jpg"
      secondary={{ label: 'Already decided? Apply for a HELOC', href: HELOC_URL }}
      closing={{
        title: 'Talk it through before you apply',
        text: 'Tell me what the money is for and how you plan to pay it back. In a free 30-minute call, we can compare a HELOC with your other choices.',
      }}
    >
      <Section title="How a HELOC works">
        <Points
          items={[
            { title: 'You draw what you need', text: 'During the draw period, you can borrow up to your limit, pay it down and borrow again.' },
            { title: 'Then you repay', text: 'When the draw period ends, borrowing stops and payments are often much higher. Some plans want the full balance at once.' },
            { title: 'The rate can change', text: 'Most HELOCs have a variable rate, so your payment can rise even if you don’t borrow more.' },
          ]}
        />
        <div className="mt-10">
          <Notice>
            <p className="font-bold">Your home secures the loan.</p>
            <p>
              If you can’t keep up with the payments, you could lose your home. A lender can also freeze or lower your
              limit if your home’s value drops or your finances change, so don’t treat a HELOC as your only emergency fund.
            </p>
          </Notice>
        </div>
      </Section>

      <Section title="Three ways to use your equity" shaded>
        <ComparisonTable
          columns={['Option', 'How it works', 'Often suits']}
          rows={[
            [
              'HELOC',
              'A credit line, usually with a variable rate. Your current mortgage stays as it is.',
              'Costs that come in stages, such as a renovation.',
            ],
            [
              'Home equity loan',
              'One lump sum, usually with a fixed rate and equal payments. Your current mortgage stays as it is.',
              'One known cost, when you want a steady payment.',
            ],
            [
              'Cash-out refinance',
              'A new, larger mortgage replaces the one you have. Closing costs are generally higher.',
              'Times when the new rate and terms make sense for your whole balance.',
            ],
          ]}
        />
      </Section>

      <Section title="Before you sign">
        <Points
          items={[
            { title: 'What is it for?', text: 'A repair that protects the house is different from spending that will be gone before the debt is.' },
            { title: 'What if the rate rises?', text: 'Ask for the highest rate the plan allows and what your payment would be at that rate.' },
            { title: 'What happens after the draw period?', text: 'Get the later payment in writing, not only the first one.' },
            { title: 'What are the fees?', text: 'Ask about closing costs, annual fees, minimum draws and charges for closing the line early.' },
          ]}
        />
      </Section>

      <Section title="The thinking trap to watch for" shaded
        intro={
          <>
            A low first payment feels like the cost of the loan. That is present bias. Judge the HELOC by the payment you
            will owe later. If that still works, you can <TextLink href={HELOC_URL}>start an application</TextLink>.
          </>
        }
      />

      <Sources
        checked="December 27, 2026"
        links={[
          { label: 'Consumer Financial Protection Bureau: what is a HELOC?', href: CFPB_HELOC },
          { label: 'Consumer Financial Protection Bureau: HELOC brochure (PDF)', href: CFPB_BROCHURE },
        ]}
      />
    </LandingPage>
  )
}
