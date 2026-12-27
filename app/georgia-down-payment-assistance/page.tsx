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

const DCA = 'https://dca.georgia.gov/affordable-housing/home-ownership/georgia-dream-mortgage-products'
const GEORGIA_DREAM = `${DCA}/georgia-dream`
const GEORGIA_DREAM_FAQ = `${DCA}/georgia-dream/georgia-dream-loan`
const GEORGIA_DREAM_RULES = 'https://dca.georgia.gov/document/resources/georgia-dream-standard-matrix/download'
const LENDER_LIST = `${DCA}/georgia-dream-lenders-0`
const INVEST_ATLANTA = 'https://www.investatlanta.com/homebuyers/homebuyer-programs-downpayment-assistance'
const FULTON =
  'https://fultoncountyga.gov/-/media/Departments/Community-Development/Homeownership-Program/HOP-documents-May-13-2026/Program-Overview-2026-HOP.pdf'
const GWINNETT =
  'https://www.gwinnettcounty.gov/government/departments/planning-development/services/hud-programs/down-payment-assistance'
const COBB = 'https://www.cobbcounty.gov/board/county-clerk/boards-authorities/housing-authority-cobb-county/mortgage-program'

export const metadata = landingMetadata(
  '/georgia-down-payment-assistance',
  'Georgia Down Payment Assistance',
  'What Georgia Dream and local down payment programs offer, who qualifies, when you pay the money back, and the trade-offs to weigh first.',
)

export default function GeorgiaDownPaymentAssistancePage() {
  return (
    <LandingPage
      title="Down payment help in Georgia, and what it really costs"
      intro="State and local programs can cover part of your down payment or closing costs. Most of that help is a second loan with its own rules. Here is what the main programs offer and what to check before you count on one."
      secondary={{ label: 'See Georgia closing costs', href: '/georgia-closing-costs' }}
      closing={{
        title: 'Not sure if assistance is worth it for you?',
        text: 'In a free 30-minute call, we can look at how a program would change your payment, your cash after closing and your options later.',
      }}
    >
      <Section
        title="Georgia Dream, the statewide program"
        intro="The Georgia Department of Community Affairs runs Georgia Dream. It pairs a first mortgage with a second loan for the down payment. The second loan has no interest and no monthly payment."
      >
        <ComparisonTable
          columns={['Option', 'Who it is for', 'Most you can get']}
          rows={[
            ['Standard', 'All eligible buyers', '5% of the purchase price, up to $10,000'],
            [
              'PEN',
              'Public protectors, educators, healthcare workers and active military',
              '6% of the purchase price, up to $12,500',
            ],
            ['Choice', 'Households with a family member living with a disability', '6% of the purchase price, up to $12,500'],
          ]}
        />
        <div className="mt-10">
          <Notice>
            <p className="font-bold">You pay it back later.</p>
            <p>
              The state says the second loan generally has to be repaid when you sell, refinance, transfer ownership or
              stop using the home as your main residence. If you expect to do any of those soon, plan for it now.
            </p>
          </Notice>
        </div>
      </Section>

      <Section title="Who can qualify for Georgia Dream" shaded>
        <Points
          items={[
            {
              title: 'First-time buyers',
              text: 'You have not owned your main home in the past three years. Some areas and some veterans are exceptions.',
            },
            { title: 'Credit score', text: 'At least 640 for most applicants.' },
            { title: 'Your own money', text: 'At least $1,000 toward the purchase. A documented gift can count.' },
            {
              title: 'Savings limit',
              text: 'Liquid assets of no more than $20,000 or 20% of the sales price, whichever is greater.',
            },
            { title: 'Homebuyer class', text: 'You complete homebuyer education through an approved agency.' },
            { title: 'The home', text: 'You must live in it. Homes with two to four units are not eligible.' },
          ]}
        />
        <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mt-14 mb-4">
          Price and household income limits
        </h3>
        <ComparisonTable
          columns={['Where you buy', 'Highest price', 'Income, 1–2 people', 'Income, 3 or more']}
          rows={[
            ['Metro Atlanta, including Fulton, DeKalb, Cobb and Gwinnett', '$625,000', '$137,555', '$158,188'],
            ['Athens area: Clarke, Madison, Morgan, Oconee and Oglethorpe', '$525,000', '$118,152', '$135,875'],
            ['All other Georgia counties', '$475,000', '$101,700', '$116,955'],
          ]}
        />
        <p className="mt-6 text-foreground/85">
          The state also has <TextLink href={`${DCA}/homebuyers`}>other loan options</TextLink>, some with higher limits
          and some open to repeat buyers.
        </p>
      </Section>

      <Section
        title="Local programs around Atlanta"
        intro="Cities and counties run their own programs. Funding can run out, so confirm that a program is taking applications before you build a plan around it."
      >
        <ComparisonTable
          columns={['Program', 'Help available', 'Main conditions']}
          rows={[
            [
              <TextLink key="p" href={INVEST_ATLANTA}>City of Atlanta: ATL HomeNOW</TextLink>,
              'Up to $20,000',
              'Home inside the city limits. Household income limits apply. Forgiven after 10 years as your main home.',
            ],
            [
              <TextLink key="p" href={FULTON}>Fulton County Homeownership Program</TextLink>,
              'Up to $22,500, based on need',
              'First-time buyers. Price limit of $347,000 for existing homes and $367,000 for new ones. 20% is forgiven each year for five years.',
            ],
            [
              <TextLink key="p" href={GWINNETT}>Gwinnett County Homestretch</TextLink>,
              'Up to $10,000',
              'First-time buyers with income below 80% of the area median. Not repaid if you live there for at least five years.',
            ],
            [
              <TextLink key="p" href={COBB}>Cobb County My Home</TextLink>,
              'Ask the program for current amounts',
              'Open to repeat buyers. You must live in the home, and income and loan limits apply.',
            ],
          ]}
        />
        <p className="mt-6 text-foreground/85">
          Invest Atlanta also has programs for certain neighborhoods, including areas near the Beltline.
        </p>
      </Section>

      <Section title="Four questions to ask before you say yes" shaded>
        <Points
          items={[
            {
              title: 'Is the lender approved?',
              text: (
                <>
                  Each program works only through lenders it has approved. Check{' '}
                  <TextLink href={LENDER_LIST}>Georgia Dream&apos;s list</TextLink> or the local program before you choose
                  a lender, including me.
                </>
              ),
            },
            {
              title: 'How does the first mortgage compare?',
              text: 'Ask for the same home priced with and without assistance. Compare the rate, the fees and the total cost, not only the cash you need on closing day.',
            },
            {
              title: 'When is the help repaid or forgiven?',
              text: 'Moving or refinancing early can mean repaying some or all of it. Match the rules to how long you expect to stay.',
            },
            {
              title: 'What will you have left?',
              text: 'Assistance can protect your savings. It should not be the reason you stretch to a payment that is uncomfortable.',
            },
          ]}
        />
      </Section>

      <Sources
        checked="December 27, 2026"
        links={[
          { label: 'Georgia Department of Community Affairs: Georgia Dream amounts and limits', href: GEORGIA_DREAM },
          { label: 'Georgia Department of Community Affairs: Georgia Dream questions and answers', href: GEORGIA_DREAM_FAQ },
          { label: 'Georgia Department of Community Affairs: Georgia Dream loan rules (PDF)', href: GEORGIA_DREAM_RULES },
          { label: 'Invest Atlanta: homebuyer programs', href: INVEST_ATLANTA },
          { label: 'Fulton County: 2026 program overview (PDF)', href: FULTON },
          { label: 'Gwinnett County: down payment assistance', href: GWINNETT },
          { label: 'Cobb County: mortgage program', href: COBB },
        ]}
      />
    </LandingPage>
  )
}
