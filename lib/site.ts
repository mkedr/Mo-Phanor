// Single source for links used across the site. Change them here, not in the pages.
export const SITE_URL = 'https://mophanor.com'

export const BOOKING_URL = 'https://scheduler.zoom.us/mophanor/30-mins-with-mo'
// One name for the call everywhere: "free 30-minute call".
export const BOOK_CALL = 'Book a Free Call'
export const MORTGAGE_URL = 'https://www.loanfactory.com/mophanor'
export const HELOC_URL =
  'https://heloc.loanfactory.com/account/heloc/register?referrer=198e6c01-d4bf-48db-9114-ca1bdabe1898'

// The free guide. Its words live in guide-source/buyers-bias-guide.html.
export const GUIDE_FILE = '/guides/buyers-bias-guide.pdf'
export const GUIDE_FILE_NAME = 'Buyers-Bias-Guide-Mo-Phanor.pdf'

export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/in/mophanor',
  facebook: 'https://www.facebook.com/profile.php?id=61578502449388',
  spotify: 'https://open.spotify.com/show/0XegqpnBr9J5P2y8742yJQ',
  tiktok: 'https://www.tiktok.com/@mortgagedecisioncoach',
  substack: 'https://substack.com/@mophanor',
}

// Licensing and privacy pages published by Loan Factory, Inc.
export const LOAN_FACTORY = {
  licensing: 'https://www.loanfactory.com/state-licenses',
  privacy: 'https://www.loanfactory.com/privacy',
  disclosures: 'https://www.loanfactory.com/disclosure',
}

// The "Buy the Book" links in the menu and footer appear once title, cover and buyUrl are all set.
export const BOOK: {
  title: string | null
  subtitle: string | null
  headline: string | null
  cover: string | null
  buyUrl: string | null
} = {
  title: 'The Biased Buyer',
  subtitle: 'How Your Brain Hijacks the Homebuying Process and What to Do About It',
  headline: 'Know what you want before someone tells you what you can afford.',
  cover: '/images/the-biased-buyer-cover.jpg',
  buyUrl: 'https://www.amazon.com/dp/B0HC97HZVT?spcref=PRINT_LISTING',
}

export const BOOK_READY = Boolean(BOOK.title && BOOK.cover && BOOK.buyUrl)
export const BOOK_PATH = '/buy-the-book'

// The free extras promised in the back of the book. The reading guide's card appears on the page once this is set,
// e.g. '/guides/suggested-reading.pdf'.
export const BONUSES_PATH = '/reader-bonuses'
export const READING_GUIDE: string | null = null

// How Mo is paid. Loan Factory should approve this wording, and any change to it, before it goes live.
// Set it to null to hide the FAQ question "How do you get paid?".
export const HOW_MO_IS_PAID: string | null =
  "The call and the coaching are free. If you get a loan through me, I'm paid a commission when it closes. Your Loan Estimate lists the loan's costs, and you never owe me anything for deciding not to move forward."
