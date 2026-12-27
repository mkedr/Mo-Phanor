import { LandingPage, Notice, Points, Section, TextLink, landingMetadata } from '@/components/landing-page'

export const metadata = landingMetadata(
  '/realtors',
  'For Georgia Realtors',
  'A mortgage partner who helps your first-time buyers understand their options and choose with confidence. Workshops, a free buyer guide and a direct line.',
)

// TODO(Mo): add a response time here once you've chosen one you can keep, e.g. "I reply to agents within two business hours."
export default function RealtorsPage() {
  return (
    <LandingPage
      title="Your buyers decide better when they understand the loan"
      intro="First-time buyers freeze, second-guess and change their minds when the financing is a mystery. I help your Georgia clients choose a mortgage they can explain, so they come to you with a payment they are comfortable with."
      image="/images/first-time-buyers.jpg"
      closing={{
        title: 'Let’s see if we work well together',
        text: 'Book a free 30-minute call. Tell me how you like to work, what your buyers struggle with and what you need from a lender.',
      }}
    >
      <Section title="What your clients get">
        <Points
          items={[
            { title: 'A budget they chose', text: 'We start with the payment that fits their life, then look at price. The approval limit doesn’t set the search.' },
            { title: 'Two or three real scenarios', text: 'They see the payment, the total cost, the cash left after closing and the flexibility of each option, side by side.' },
            { title: 'No pressure', text: 'I explain the trade-offs and give a recommendation. The decision stays with them.' },
          ]}
        />
      </Section>

      <Section title="What we can do together" shaded>
        <Points
          items={[
            {
              title: 'First-time buyer workshop',
              text: 'A plain-English session on budgets, loan choices and the mental traps that cost buyers money. We can plan it for your clients or your office.',
            },
            {
              title: 'A guide for your buyers',
              text: (
                <>
                  Share the <TextLink href="/#free-guide">free Buyer’s Bias Guide</TextLink>. If you’d like a version with
                  both our names on it, let’s talk about how to do that properly.
                </>
              ),
            },
            {
              title: 'A direct line',
              text: (
                <>
                  Call me at <TextLink href="tel:+14046922444">404-692-2444</TextLink> when a client has a question or an
                  offer needs a closer look.
                </>
              ),
            },
            {
              title: 'Georgia answers to share',
              text: (
                <>
                  Send clients my pages on{' '}
                  <TextLink href="/georgia-down-payment-assistance">down payment help</TextLink> and{' '}
                  <TextLink href="/georgia-closing-costs">closing costs</TextLink>.
                </>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Who I’m a good fit for">
        <Points
          items={[
            { title: 'Good fit', text: 'Nervous first-time buyers, clients comparing several loan options, move-up buyers working out whether to sell first, and investors.' },
            { title: 'Not the best fit', text: 'Buyers who need an approval in 48 hours, or who want the lowest advertised rate and nothing else.' },
          ]}
        />
        <div className="mt-10">
          <Notice>
            <p>
              Your clients are always free to choose their own lender. Federal law bars paying for referrals, so nothing
              here depends on sending me business. I’m licensed in Georgia only.
            </p>
          </Notice>
        </div>
      </Section>
    </LandingPage>
  )
}
