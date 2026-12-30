import { ComparisonTable, LandingPage, Points, Section, Sources, landingMetadata } from '@/components/landing-page'

export const metadata = landingMetadata(
  '/investors',
  'Real Estate Investor Loans in Georgia',
  'How DSCR and other investor loans work, what lenders check, and how to test a Georgia rental before you buy it.',
)

export default function InvestorsPage() {
  return (
    <LandingPage
      title="Finance a Georgia rental with the bad months in mind"
      intro="A rental can look good on a spreadsheet and still drain your savings. I help investors compare loan options and test the deal against vacancies, repairs and higher costs before they commit."
      image="/images/real-estate-investor.jpg"
      closing={{
        title: 'Have a property in mind?',
        text: 'Bring the price, the expected rent and your best guess at expenses. We can look at the financing options in a free 30-minute call.',
      }}
    >
      <Section title="Three common ways to finance a rental">
        <ComparisonTable
          columns={['Loan type', 'How you qualify', 'When to consider it']}
          rows={[
            [
              'Conventional investment loan',
              'Your income, credit, debts and savings, with some credit for rent.',
              'Your income is easy to document and you own few financed properties.',
            ],
            [
              'DSCR loan',
              "Mainly the property's rent compared with its housing payment. Personal income documents are typically not required.",
              'You are self-employed, or your tax returns understate what you can afford.',
            ],
            [
              'Other non-QM loans',
              'Alternatives such as bank statements, depending on the program.',
              'Your situation doesn’t fit standard rules.',
            ],
          ]}
        />
        <p className="mt-6 text-foreground/85 max-w-3xl">
          Flexible qualifying usually has a price. Compare the rate, fees, reserves and any penalty for paying off early.
        </p>
      </Section>

      <Section
        title="What DSCR means"
        intro="DSCR stands for debt service coverage ratio. Divide the monthly rent by the full monthly housing payment, including taxes, insurance and any association dues."
        shaded
      >
        <Points
          items={[
            { title: 'Above 1.0', text: 'The rent is more than the housing payment.' },
            { title: 'Exactly 1.0', text: 'The rent covers the payment and nothing else.' },
            { title: 'Below 1.0', text: 'You add money every month, even when the home is rented.' },
          ]}
        />
        <p className="mt-8 text-foreground/85 max-w-3xl">
          The ratio leaves out repairs, vacancies and management. A property can pass the lender’s test and still lose
          money.
        </p>
      </Section>

      <Section title="Test the deal before you make an offer">
        <Points
          items={[
            { title: 'An empty stretch', text: 'Can you cover the full payment for a few months without rent?' },
            { title: 'A major repair', text: 'What happens to your savings if the roof or the air conditioning fails in year one?' },
            { title: 'Lower rent', text: 'Does it still work if the rent comes in below the listing’s estimate?' },
            { title: 'Higher taxes and insurance', text: 'A sale can lead to a new tax assessment. Don’t rely on the seller’s old bill.' },
            { title: 'Local rental rules', text: 'Check city and association limits, especially for short-term rentals.' },
            { title: 'Your exit', text: 'How and when could you sell or refinance, and what would it cost?' },
          ]}
        />
      </Section>

      <Section title="The thinking trap to watch for" shaded
        intro="Once we like a property, we look for reasons to buy it. That is confirmation bias. Write down the numbers that would make you walk away before you see the house, and hold yourself to them."
      />

      <Sources
        checked="December 27, 2026"
        links={[{ label: 'Loan Factory: DSCR loan program', href: 'https://www.loanfactory.com/dscr-loan' }]}
      />
    </LandingPage>
  )
}
