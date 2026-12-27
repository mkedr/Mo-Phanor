// Single source for links used across the site. Change them here, not in the pages.
export const SITE_URL = 'https://mophanor.com'

export const BOOKING_URL = 'https://scheduler.zoom.us/mophanor/30-mins-with-mo'
// One name for the call everywhere: "free 30-minute call".
export const BOOK_CALL = 'Book a Free Call'
export const MORTGAGE_URL = 'https://www.loanfactory.com/mophanor'
export const HELOC_URL =
  'https://heloc.loanfactory.com/account/heloc/register?referrer=198e6c01-d4bf-48db-9114-ca1bdabe1898'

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

// Real client reviews only, used with permission. The homepage section stays hidden while this is empty.
// Example entry: { quote: '...', name: 'First name, last initial', detail: 'First-time buyer, Atlanta' }
export const REVIEWS: { quote: string; name: string; detail?: string }[] = []

// How Mo is paid, in Mo's own words, approved by Loan Factory.
// The FAQ question "How do you get paid?" stays hidden until this is set.
export const HOW_MO_IS_PAID: string | null = null
