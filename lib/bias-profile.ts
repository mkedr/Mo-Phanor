// The Personal Bias Profile and Bias Buster Checklist from The Biased Buyer (Chapters 2 to 11 and Appendix A).
// The ten questions follow the book, with a few terms explained for visitors who haven’t read it. An A answer signals high susceptibility, B moderate, C low.

export interface Bias {
  name: string
  chapter: number
  question: string
  answers: [string, string, string]
  buyer: string
  summary: string
  buster: string
  action: string
  watch: string
}

export const BIASES: Bias[] = [
  {
    name: 'Confirmation bias',
    chapter: 2,
    question: 'You walk into a home and within a few minutes you feel certain it is the one. What happens next?',
    answers: [
      'I start noticing all the reasons it is perfect and stop paying close attention to the flaws.',
      'I feel the pull, but I deliberately go looking for what is wrong with it.',
      'I rarely feel certain that fast; I stay neutral until I have seen the inspection.',
    ],
    buyer: 'The Love-at-First-Sight Buyer',
    summary:
      'You decide fast, often in the first few minutes of a showing, and then your mind gets to work defending that choice. You still see the old roof and the flood note on the disclosure. They just start to feel less important. The same pull works on lenders: when a loan officer is warm and helpful, you may assume the rate is fair without comparing it.',
    buster: 'The Devil’s Advocate Tour',
    action:
      'Go back for a second showing whose only job is to find reasons not to buy. Bring five questions that could make you walk away, and find the real answer to each before you offer.',
    watch:
      'You already go looking for what’s wrong with a home you like, which is the right instinct. Keep it from fading in a house you really want.',
  },
  {
    name: 'Anchoring bias',
    chapter: 3,
    question:
      'A home is listed at $389,000. The comparable sales nearby (recent sales of similar homes, or “comps”) suggest it is worth about $345,000. How do you feel about an offer of $370,000?',
    answers: [
      'It feels like a good deal, since it is nineteen thousand below asking.',
      'It feels too high, since it is well above what the comparables support.',
      'I am not sure; I would want to study the comps more before reacting.',
    ],
    buyer: 'The Bargain-Feeling Buyer',
    summary:
      'The first number you see becomes your measuring stick. An offer below a high list price feels like a win, even when nearby sales say the home is worth less. You can do the same with a mortgage: a small drop from a lender’s first quote feels like a victory, even when other lenders would quote less.',
    buster: 'The Blank Slate Valuation',
    action:
      'Write your own value for the home from comparable sales before you look at the list price, so your number becomes the anchor. For the loan, compare quotes from several lenders for the same loan on the same day.',
    watch: 'You can tell when a price is above what the comps support. Make that a habit, not a reaction.',
  },
  {
    name: 'The endowment effect',
    chapter: 4,
    question:
      'Rate how much this sounds like you: “When I imagine living in a home, I quickly start picturing my furniture, my routines, and my life there.”',
    answers: [
      'Very much like me; I fall for places fast and completely.',
      'Somewhat; I imagine it, but I can still step back and evaluate.',
      'Not much; I stay focused on the practical facts of the property.',
    ],
    buyer: 'The Already-Moved-In Buyer',
    summary:
      'You picture your furniture, your routines and your holidays in a home before you own a single nail of it. Once a place feels like yours, it feels worth more, and walking away feels like losing something. That attachment can follow you to the loan: you may take the first terms offered because shopping around feels like risking the house.',
    buster: 'The Inspector’s Walk',
    action:
      'Tour the second time as a skeptical building inspector, checklist in hand. Look hard at the roof, systems, foundation and drainage. Treat the mortgage as a separate decision: a different loan keeps the same house.',
    watch: 'You picture your life in a home but can still step back. That gets harder the more often you visit.',
  },
  {
    name: 'Social proof',
    chapter: 5,
    question:
      'Two close friends recently bought homes and keep encouraging you to do the same. How much does that influence you?',
    answers: [
      'A lot; it makes me feel behind, like I should be buying too.',
      'Some; I notice the pressure but try to decide on my own numbers.',
      'Little; what others are doing rarely shifts my financial decisions.',
    ],
    buyer: 'The Keeping-Up Buyer',
    summary:
      'When friends buy, you feel behind. Other people’s choices can set your timeline, your neighborhood and your price, even though nothing about your own finances changed. A crowded open house can feel like proof of value, and a lender everyone uses can feel like the only choice.',
    buster: 'The Anonymous Budget Test',
    action:
      'Ask what you would spend if no one would ever know the price. The gap between that number and your target is what you’d be paying to keep up with other people. Spend it only if you mean to. Treat any recommended lender as one quote among several.',
    watch: 'You notice the pressure and try to decide on your own numbers. Write your number down now, so it’s harder for others to change it.',
  },
  {
    name: 'Loss aversion',
    chapter: 6,
    question:
      'You have lost two bidding wars. A third house appears, and you are told offers are due in two days. What is your instinct?',
    answers: [
      'Do whatever it takes to win this one; I cannot stand to lose again.',
      'I feel the urgency, but I hold to my ceiling and my process.',
      'I stay calm; there will always be another house.',
    ],
    buyer: 'The Must-Win Buyer',
    summary:
      'Losing a house hurts more than winning one feels good, and after a lost offer or two, you want to stop losing. That’s when buyers go past the ceiling, or maximum price, they set while calm, give up the inspection or rush the timeline. The same fear can show up as anxiety about when to lock your rate.',
    buster: 'The 48-Hour Rule',
    action:
      'Before you waive any contingency or go above your ceiling, take a 48-hour pause. Set the rule at the start of your search and tell your agent it’s non-negotiable. Decide your rate-lock plan in advance too.',
    watch: 'You hold your ceiling when you feel urgency, but a lost offer or two can wear that down. Set your rule before a deadline tests it.',
  },
  {
    name: 'The sunk cost fallacy',
    chapter: 7,
    question:
      'You have spent three weeks and several hundred dollars pursuing a home, and the inspection turns up a serious, costly problem. What do you do?',
    answers: [
      'I look hard for a way to make it work, since I have put so much into it.',
      'I feel the pull to continue, but I force myself to judge it fresh.',
      'I walk away without much trouble; past effort does not bind me.',
    ],
    buyer: 'The All-In Buyer',
    summary:
      'Once you’ve put time, money and hope into a home, walking away feels like wasting all of it. So when an inspection or appraisal brings bad news, you look for a way to make it work instead of judging the deal fresh. The same pull can keep you with a lender because you’ve already done the paperwork.',
    buster: 'The Day-Zero Test',
    action:
      'When a deal turns bad, ask: if I found this home today, knowing what I know now, would I be excited to pursue it? If the answer is no, write “Day-Zero says no.” Before you leave a signed contract, ask your agent or attorney what it would cost you.',
    watch: 'You make yourself judge a deal fresh, but it takes effort. A written rule makes it easier.',
  },
  {
    name: 'Present bias',
    chapter: 8,
    question:
      'Your loan officer offers two options and says one “saves you a hundred and ninety dollars a month.” What goes through your mind?',
    answers: [
      'A hundred and ninety a month sounds great; I lean toward that one.',
      'I want to see what that difference adds up to over the life of the loan.',
      'I always think in long-term totals before I react to a monthly figure.',
    ],
    buyer: 'The Monthly-Payment Buyer',
    summary:
      'You feel today’s monthly payment far more than the years of cost behind it. A lower payment sounds great, and the longer-term trade-off, like more total interest or a rate that can change later, fades into the background.',
    buster: 'The Lifetime Cost Label',
    action:
      'Before you react to a monthly figure, multiply it by the number of months in the loan. Ask your loan officer to show every option in total cost as well as monthly payment.',
    watch: 'You want to see the long-term total, which is the right question. Make sure you always get the answer.',
  },
  {
    name: 'Decision fatigue',
    chapter: 9,
    question:
      'Rate how much this sounds like you: “By the time I am deep in a big, complicated process, I am tired enough that I just want it to be over.”',
    answers: [
      'Very much like me; I run out of patience and start rushing decisions.',
      'Somewhat; I get tired, but I try to slow down for the big choices.',
      'Not much; I can stay careful even at the end of a long process.',
    ],
    buyer: 'The Just-Get-It-Done Buyer',
    summary:
      'By the end of a long search you’re tired, and some of the biggest money decisions arrive right when you have the least energy left. That’s when it’s easy to sign a Closing Disclosure without noticing what changed from the Loan Estimate. It isn’t carelessness. Everyone’s energy for decisions runs low.',
    buster: 'The Five-Number Rule',
    action:
      'Before you sign any loan document, write down five numbers: interest rate, APR, total origination charges, total monthly payment, and total interest over the life of the loan. Compare every loan on the same five, and check your Closing Disclosure against your Loan Estimate.',
    watch: 'You slow down for big choices when you’re tired, but closing tests everyone.',
  },
  {
    name: 'Mental accounting',
    chapter: 10,
    question:
      'You are buying a new-construction home, and the upgrade consultant prices a kitchen package as “just fifty-eight dollars a month.” How do you respond?',
    answers: [
      'That sounds small and manageable; I am inclined to add it.',
      'I want to know the full cost, with interest, over thirty years, first.',
      'I would not finance an upgrade without seeing its true lifetime price.',
    ],
    buyer: 'The Small-Payments Buyer',
    summary:
      'Your mind sorts money into buckets, and the mortgage bucket can feel like money that’s already spent. So an upgrade priced as a little more each month feels small, even though you pay interest on it for as long as you keep the loan. Upgrades and “a little more house” both slip in this way.',
    buster: 'The One-Account Rule',
    action:
      'Before you finance any addition, figure out its full cost with interest and ask: would I pay this amount in cash today? If not, leave it out of the mortgage.',
    watch: 'You want the full cost before you add something, which protects you. Keep that habit when you’re choosing upgrades for a new home.',
  },
  {
    name: 'Optimism bias',
    chapter: 11,
    question:
      'Rate how much this sounds like you: “When I picture owning a home, I assume major repairs and worst-case costs probably will not happen to me.”',
    answers: [
      'Very much like me; I tend to expect things will be fine.',
      'Somewhat; I hope for the best but try to plan for trouble.',
      'Not much; I assume things will break and budget for it.',
    ],
    buyer: 'The It’ll-Be-Fine Buyer',
    summary:
      'You expect the furnace to hold, repairs to wait and rates to fall in time to refinance. Hope is healthy, but taxes, insurance, maintenance and surprise repairs are part of owning a home. A loan that only works if rates drop is a bet, not a plan.',
    buster: 'The Pessimist’s Pro Forma',
    action:
      'Before you finalize an offer, build a first-year budget that assumes a 15% income drop and a $15,000 repair, plus a higher rate if your loan is adjustable. If it still works, you have room. If not, you’ve found your true ceiling.',
    watch: 'You hope for the best but try to plan for trouble. Make the plan concrete.',
  },
]

export const ENVELOPE = {
  name: 'The Sealed Envelope',
  chapter: 12,
  action:
    'While you’re calm, write down your maximum price, your deal-breakers and how many lenders you’ll compare. Seal it, and open it only when you make an offer or choose a loan.',
}

/** Answers are 0 for A, 1 for B and 2 for C, in question order. */
export function scoreProfile(answers: (number | undefined)[]) {
  return {
    high: BIASES.filter((_, i) => answers[i] === 0),
    moderate: BIASES.filter((_, i) => answers[i] === 1),
  }
}

// Appendix A, in the book's order, with some wording made plainer for visitors who haven't read it.
export const CHECKLIST: { stage: string; items: { name: string; chapter: number; action: string }[] }[] = [
  {
    stage: 'Before you search',
    items: [
      { name: 'The Pre-Search Ceiling Seal', chapter: 1, action: 'Before you tour anything or call a lender, write down your absolute maximum price, your ideal price, and the monthly payment you can truly sustain. Sign it, and store it where you must physically retrieve it.' },
      { name: 'The Anonymous Budget Test', chapter: 5, action: 'Ask what you would spend if no one in your life would ever know the number. The gap between that figure and your current target is what you’d be paying to keep up with other people.' },
    ],
  },
  {
    stage: 'During the search',
    items: [
      { name: 'The Devil’s Advocate Tour', chapter: 2, action: 'Before making any offer, return for a second showing whose only job is to find reasons not to buy. Bring five questions that could make you walk away, and research the honest answer to each.' },
      { name: 'The Blank Slate Valuation', chapter: 3, action: 'Write your own estimate of a home’s value, built only from comparable sales, before you look at the list price. Whatever you write first becomes your anchor instead of theirs.' },
      { name: 'The Inspector’s Walk', chapter: 4, action: 'Tour the second time as a skeptical building inspector, not a future owner. Carry a checklist, focus on the roof, systems, foundation, and drainage, and make the building earn your love before you give it.' },
    ],
  },
  {
    stage: 'At the offer and negotiation stage',
    items: [
      { name: 'The 48-Hour Rule', chapter: 6, action: 'Impose a mandatory forty-eight hour pause before waiving any contingency or exceeding your pre-set ceiling. Set this rule at the start of your search, and tell your agent it is non-negotiable.' },
      { name: 'The Day-Zero Test', chapter: 7, action: 'When a deal turns bad, ask: if I found this property today, knowing what I now know, would I be excited to start pursuing it? If the answer is no, your only reason to continue is sunk cost, which is not a reason.' },
      { name: 'The Lifetime Cost Label', chapter: 8, action: 'Multiply every monthly figure by the number of months in the loan (360 for a 30-year loan) before you react to it, and discuss every option in lifetime terms. Tell your loan officer to show you all options in total lifetime cost.' },
    ],
  },
  {
    stage: 'At the mortgage and closing stage',
    items: [
      { name: 'The Five-Number Rule', chapter: 9, action: 'Before signing any loan document, write down five numbers: interest rate, APR, total origination charges, total monthly payment, and total interest over the life of the loan. Compare every loan on the same five.' },
      { name: 'The One-Account Rule', chapter: 10, action: 'Before financing any addition, convert its cost to the full lifetime figure and ask: would I pay this amount, in cash, today? If the answer is no, do not let it slip into the mortgage.' },
    ],
  },
  {
    stage: 'Plan for life after closing',
    items: [
      { name: 'The Pessimist’s Pro Forma', chapter: 11, action: 'A pro forma is a budget based on what might happen. Before you finalize an offer, build a twelve-month budget that assumes a fifteen percent income drop, a $15,000 repair, and, for an ARM, a one-and-a-half point rate increase. If it still works, proceed with confidence.' },
    ],
  },
  {
    stage: 'The rule that brings it all together',
    items: [
      { name: 'The Sealed Envelope', chapter: 12, action: 'On day one, seal your maximum price, your non-negotiable deal-breakers, and the number of lenders you will compare in an envelope. Open it only when making an offer or choosing a loan, and compare what your calm self wrote to what you are about to do.' },
    ],
  },
]
