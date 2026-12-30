import {
  ComparisonTable,
  LandingPage,
  Points,
  Section,
  Sources,
  TextLink,
  landingMetadata,
} from '@/components/landing-page'

const INTANGIBLE_TAX = 'https://dor.georgia.gov/intangible-recording-tax'
const TRANSFER_TAX = 'https://dor.georgia.gov/real-estate-transfer-tax'
const HOMESTEAD = 'https://georgia.gov/apply-homestead-exemption'
const LAWYER_RULING = 'https://law.justia.com/cases/georgia/supreme-court/2003/s03u1451-1.html'
const LOAN_LENGTH_RULE =
  'https://www.troutman.com/insights/georgia-amends-intangible-recording-tax-statute-and-expands-loans-exempt-from-tax/'
const CLOSING_DISCLOSURE = 'https://www.consumerfinance.gov/owning-a-home/closing-disclosure/'

export const metadata = landingMetadata(
  '/georgia-closing-costs',
  'Georgia Closing Costs for Home Buyers',
  "What Georgia home buyers pay at closing, including the state's mortgage tax, the transfer tax, and why a lawyer handles your closing.",
)

export default function GeorgiaClosingCostsPage() {
  return (
    <LandingPage
      title="What you pay to close on a home in Georgia"
      intro="Your down payment isn't the only cash you need. Georgia has a tax on most mortgages, a tax on the sale and a rule that a lawyer handles the closing. Knowing them early keeps your savings plan honest."
      secondary={{ label: 'See down payment help', href: '/georgia-down-payment-assistance' }}
      closing={{
        title: 'Want to see your own numbers?',
        text: 'In a free 30-minute call, we can list the costs for your price range and decide how much cash you want left after closing.',
      }}
    >
      <Section title="The costs that are particular to Georgia">
        <ComparisonTable
          columns={['Cost', 'How it works', 'Example']}
          rows={[
            [
              'Intangible recording tax',
              'A one-time tax on the mortgage: $1.50 for every $500 borrowed, up to $25,000. The lender owes it but can pass it on to you. It applies to loans with principal due more than 62 months after signing, which covers most home loans.',
              'A $300,000 loan: $900',
            ],
            [
              'Real estate transfer tax',
              'A tax on the sale: $1 for the first $1,000 and 10 cents for each $100 after that. The seller owes it by law, but the contract can make it your cost.',
              'A $350,000 home: $350',
            ],
            [
              'Closing attorney',
              "Georgia's Supreme Court has ruled that only a lawyer licensed in the state can handle the closing. Ask who the lawyer represents and what the fee covers.",
              'Varies, so ask for a quote',
            ],
          ]}
        />
      </Section>

      <Section title="The other costs to plan for" shaded>
        <Points
          items={[
            { title: 'Lender fees', text: 'Charges for making the loan, plus points if you choose to pay for a lower rate.' },
            { title: 'Appraisal and credit report', text: 'The lender orders these to check the home’s value and your credit.' },
            { title: 'Title search and insurance', text: 'These check who owns the home and protect against ownership claims.' },
            { title: 'Homeowners insurance', text: 'Lenders usually want the first year paid by closing.' },
            {
              title: 'Property tax and escrow',
              text: 'You may put money aside in advance for upcoming tax and insurance bills.',
            },
            { title: 'Inspection', text: 'You normally pay for this before closing, so keep cash ready for it.' },
          ]}
        />
      </Section>

      <Section title="How to keep the total under control">
        <Points
          items={[
            {
              title: 'Compare Loan Estimates line by line',
              text: 'Every lender uses the same form. Compare lender fees separately from taxes and insurance, which should be similar wherever you borrow.',
            },
            {
              title: 'Ask about seller help',
              text: 'A seller can agree to pay some of your costs. Loan programs limit how much, so check before you write the offer.',
            },
            {
              title: 'Be careful with "no closing cost" loans',
              text: 'The costs are usually covered by a higher rate or a bigger loan. That can still suit you if you plan to move or refinance soon.',
            },
            {
              title: 'Review the final numbers early',
              text: (
                <>
                  You receive a <TextLink href={CLOSING_DISCLOSURE}>Closing Disclosure</TextLink> at least three business
                  days before closing. Compare it with your Loan Estimate and ask about anything that changed.
                </>
              ),
            },
          ]}
        />
      </Section>

      <Section
        title="After you move in: the homestead exemption"
        intro={
          <>
            If you owned and lived in the home as your legal residence on January 1, you can apply for a homestead
            exemption, which can lower your property tax. The deadline is April 1, and you apply through your county or
            city. <TextLink href={HOMESTEAD}>See how to apply on Georgia.gov</TextLink>.
          </>
        }
        shaded
      />

      <Sources
        checked="December 27, 2026"
        links={[
          { label: 'Georgia Department of Revenue: intangible recording tax', href: INTANGIBLE_TAX },
          { label: 'Troutman Pepper Locke: 2025 change to which loans are taxed', href: LOAN_LENGTH_RULE },
          { label: 'Georgia Department of Revenue: real estate transfer tax', href: TRANSFER_TAX },
          { label: 'Supreme Court of Georgia: ruling on real estate closings', href: LAWYER_RULING },
          { label: 'Georgia.gov: homestead exemption', href: HOMESTEAD },
          { label: 'Consumer Financial Protection Bureau: Closing Disclosure', href: CLOSING_DISCLOSURE },
        ]}
      />
    </LandingPage>
  )
}
