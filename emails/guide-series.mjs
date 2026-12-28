// The emails sent to people who request the free guide. Edit the words here, then run
// scripts/setup-guide-emails.mjs again. `wait` is the time since the previous email.

export const BOOKING_URL = 'https://scheduler.zoom.us/mophanor/30-mins-with-mo'
export const GUIDE_URL =
  'https://blobs.vusercontent.net/blob/CognitiveBiasGuide_Final-2-NnMS9yxYYBtWBdtEPIMDwWJkpmLB5F.pdf'

export const guideSeries = [
  {
    alias: 'guide-1-welcome',
    subject: 'Your guide to the 7 biases',
    preview: 'Start with the quiz for the bias that sounds most like you.',
    body: [
      'Thanks for requesting my guide to the 7 cognitive biases that shape mortgage decisions.',
      "You don't need to read it all at once. Pick the bias that sounds most like you, take its three-question quiz, and come back to the rest later. The last pages have a Decision Card you can print and take to a lender meeting.",
      "Over the next three weeks I'll send you one short email about each bias, with one thing you can do about it.",
      'If you have a question about your own situation, just reply. I read these myself.',
    ],
    button: { label: 'Open the guide', url: GUIDE_URL },
  },
  {
    alias: 'guide-2-anchoring',
    wait: '2 days',
    subject: 'The first rate you hear sticks',
    preview: 'Get a neutral number before a lender gives you theirs.',
    body: [
      'The first number you hear tends to become the one you judge every other number against. That is anchoring.',
      "If the first lender quotes you a high rate, a slightly lower one feels like a win, even when it isn't a good rate for you.",
      '<strong>Try this:</strong> before you talk to a lender, look up this week\'s average in the Freddie Mac Primary Mortgage Market Survey. It is a national average, so your own rate will differ, but it gives you a starting point that nobody is trying to sell you.',
    ],
  },
  {
    alias: 'guide-3-present-bias',
    wait: '3 days',
    subject: 'The monthly payment is only half the story',
    preview: 'Ask for one more number next to it.',
    body: [
      'A lower payment helps you today. The total interest is years away, so it is easy to ignore. That is present bias.',
      'Sometimes the lower payment really is the right choice. You just want to choose it knowing what it costs.',
      '<strong>Try this:</strong> when you compare two loans, ask for the monthly payment, the APR and the total interest over the full term, side by side. Then ask yourself which one you would still be happy with in five years.',
    ],
  },
  {
    alias: 'guide-4-choice-overload',
    wait: '3 days',
    subject: 'Too many loan options?',
    preview: 'Decide three things before you look at any of them.',
    body: [
      'When there are too many options, most people freeze or ask, "What does everyone else do?" That is choice overload.',
      "Everyone else doesn't have your income, your savings or your plans.",
      '<strong>Try this:</strong> before your next lender meeting, write down three things: the payment you can live with comfortably, the savings you want left after closing, and how long you expect to stay in the home. Use them to cut the list to two or three options.',
      "If you'd like help narrowing it down, that is what my free 30-minute call is for.",
    ],
  },
  {
    alias: 'guide-5-loss-aversion',
    wait: '3 days',
    subject: 'Before you raise your offer',
    preview: 'Set your limit while you are calm.',
    body: [
      'Losing something hurts more than gaining the same thing feels good. That is loss aversion, and it is strongest after you have already lost a house or two.',
      'It is how careful people end up offering more than they planned, or giving up an inspection they needed.',
      '<strong>Try this:</strong> before each showing, write down the most you will pay and the protections you will not give up. If you want to go past that number, wait an hour and talk to someone who is not in the bidding.',
    ],
  },
  {
    alias: 'guide-6-status-quo',
    wait: '3 days',
    subject: 'Your bank is one option',
    preview: 'Familiar is not the same as right for you.',
    body: [
      'Starting with the bank you already use is comfortable. Stopping there is status quo bias.',
      "Your bank may turn out to be the best choice. You won't know until you have something to compare it with.",
      '<strong>Try this:</strong> ask at least two other lenders for a Loan Estimate on the same day, for the same loan type and amount. It is a standard form, so you can compare the pages line by line.',
    ],
  },
  {
    alias: 'guide-7-sunk-cost',
    wait: '3 days',
    subject: "You're allowed to walk away",
    preview: 'The question to ask when something changes late.',
    body: [
      'After weeks of paperwork, it is hard to stop, even when the deal is no longer the one you agreed to. That is the sunk cost fallacy.',
      'The time and fees you have already spent are gone either way. What matters is what you would be agreeing to from here.',
      '<strong>Try this:</strong> compare your Closing Disclosure with your Loan Estimate, line by line, the day you get it. If something changed, ask the lender to explain it in writing. Then ask yourself, "If I were starting today, would I choose this?" Before you walk away from a signed contract, check with your agent or attorney what it would cost you.',
    ],
  },
  {
    alias: 'guide-8-recency',
    wait: '3 days',
    subject: 'Is now a good time to buy?',
    preview: 'Last month is not a forecast.',
    body: [
      'When rates or prices move for a few weeks, it feels as if they will keep going the same way. That is recency bias, and it can rush you or keep you waiting.',
      "Nobody can tell you for certain what rates will do next. You can know whether you're ready: steady income, savings left after closing, and a payment you're comfortable with.",
      "That is the last of the seven. If you're thinking about buying in Georgia, let's talk through your options. The call is free and takes 30 minutes, and you don't need to have applied for anything.",
    ],
    button: { label: 'Book a free call', url: BOOKING_URL },
  },
]
