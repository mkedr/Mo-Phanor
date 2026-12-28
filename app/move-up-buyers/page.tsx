import { ComparisonTable, LandingPage, Points, Section, Sources, landingMetadata } from '@/components/landing-page'

export const metadata = landingMetadata(
  '/move-up-buyers',
  'Move-Up Buyers in Georgia',
  'Buy first or sell first? Compare the ways to move from your current Georgia home to the next one, and what each does to your cash and payment.',
)

export default function MoveUpBuyersPage() {
  return (
    <LandingPage
      title="Buying your next home while you still own this one"
      intro="The hard part of moving up is the order. Sell first and you may have to move twice. Buy first and you may carry two homes. I help Georgia homeowners compare the options before a listing or an offer sets the timeline."
      image="/images/move-up-buyers.jpg"
      closing={{
        title: 'Decide the order before you list',
        text: 'Bring your current mortgage balance and a rough idea of what you want next. A free 30-minute call is enough to see which paths are realistic.',
      }}
    >
      <Section title="Four ways to make the move">
        <ComparisonTable
          columns={['Path', 'What it gives you', 'What it asks of you']}
          rows={[
            [
              'Sell, then buy',
              'You know exactly how much cash you have, and only one mortgage counts against you.',
              'You may need a short-term place to live, or a deal that lets you stay on after the sale.',
            ],
            [
              'Buy with a sale contingency',
              'Your purchase depends on your current home selling, so you are not stuck with both.',
              'A seller with other offers may turn you down.',
            ],
            [
              'Buy first and carry both',
              'You move once and sell an empty house.',
              'You need the income to qualify with both payments and the savings to handle a slow sale.',
            ],
            [
              'Borrow against your current home',
              'Your equity helps pay for the next home before the first one sells.',
              'It adds a payment and closing costs, and your current home secures the debt. Set it up before you list.',
            ],
          ]}
        />
      </Section>

      <Section
        title="What lenders look at"
        intro="If your current home is under contract but won't close before you buy, conventional lenders generally count both housing payments. They can leave out the old one when they have the signed sales contract and proof that the buyer's financing conditions are cleared."
        shaded
      />

      <Section title="The four decisions, for a second purchase">
        <Points
          items={[
            {
              title: 'Payment comfort',
              text: 'Start with the payment you want, not the one your equity makes possible. Taxes and insurance often rise with the price.',
            },
            {
              title: 'Total cost over time',
              text: 'If your current rate is low, include the cost of giving it up. That belongs in the price of moving.',
            },
            {
              title: 'Savings left over',
              text: 'You don’t have to put all your sale proceeds into the next house. Decide what you want to keep first.',
            },
            {
              title: 'Future options',
              text: 'Keeping the first home as a rental is a separate decision, with its own risks. Weigh it on its own numbers.',
            },
          ]}
        />
      </Section>

      <Section title="The thinking trap to watch for" shaded
        intro="Most of us anchor on what we paid for our home, or what a neighbor got for theirs. Neither tells you what a buyer will pay today. We plan with a cautious sale price, so a lower offer doesn't break the whole move."
      />

      <Sources
        checked="December 27, 2026"
        links={[
          {
            label: 'Fannie Mae Selling Guide: how a current home affects qualifying',
            href: 'https://selling-guide.fanniemae.com/sel/b3-6-06/qualifying-impact-other-real-estate-owned',
          },
        ]}
      />
    </LandingPage>
  )
}
