import Image from 'next/image'
import Link from 'next/link'
import { CalendarDays, Mail, Phone } from 'lucide-react'
import { BONUSES_PATH, BOOK_PATH, BOOK_READY, BOOKING_URL, HELOC_URL, LOAN_FACTORY, MORTGAGE_URL, SOCIAL } from '@/lib/site'

const linkClass = 'hover:text-primary transition-colors'

// TODO(Mo): set your business email, e.g. 'mo@example.com'. The email line stays hidden until this is set.
const CONTACT_EMAIL: string | null = null

// TODO(Mo): add the Loan Factory logo to /public/images and set the path, e.g. '/images/loan-factory-logo.png'.
// The logo stays hidden until this is set.
const LOAN_FACTORY_LOGO: string | null = null

const externalServices = [
  { label: 'Apply for Mortgage', href: MORTGAGE_URL },
  { label: 'Apply for a Home Equity Line (HELOC)', href: HELOC_URL },
]

const internalServices = [
  { label: 'Who I Help', href: '/who-i-help' },
  { label: 'Move-Up Buyers', href: '/move-up-buyers' },
  { label: 'Investors', href: '/investors' },
  { label: 'HELOC Guide', href: '/heloc' },
  { label: 'Realtor Partners', href: '/realtors' },
]

const resources = [
  { label: 'Articles', href: '/articles' },
  { label: 'Georgia Down Payment Help', href: '/georgia-down-payment-assistance' },
  { label: 'Georgia Closing Costs', href: '/georgia-closing-costs' },
  { label: 'Newsletter', href: '/newsletter' },
  { label: 'Free Guide', href: '/#free-guide' },
  { label: 'FAQ', href: '/faq' },
  ...(BOOK_READY ? [{ label: 'Buy the Book', href: BOOK_PATH }, { label: 'Reader Bonuses', href: BONUSES_PATH }] : []),
]

const legalLinks = [
  { label: 'Website Terms', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
  { label: 'Privacy Policy', href: '/privacy' },
]

const NMLS_INDIVIDUAL = 'https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/2420740'
const NMLS_COMPANY = 'https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/320841'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="print:hidden bg-white border-t border-[#D1D5DB] py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-8 lg:gap-10 mb-8">
            {/* Brand */}
            <div>
              <h3 className="font-heading font-bold text-2xl tracking-tight text-foreground">MO PHANOR</h3>
              <p className="text-primary font-medium text-sm mt-1">
                Mortgage Decision Coach<sup className="text-[10px]">™</sup>
              </p>
              <div className="mt-4 space-y-1 text-sm text-muted-foreground">
                <p>
                  <span className="font-medium text-foreground">Loan Officer</span> ·{' '}
                  <a href={NMLS_INDIVIDUAL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    NMLS# 2420740
                  </a>
                </p>
                <p>
                  <span className="font-medium text-foreground">Loan Factory</span> ·{' '}
                  <a href={NMLS_COMPANY} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    NMLS# 320841
                  </a>
                </p>
                <p>Licensed in: Georgia (GA)</p>
              </div>
              {LOAN_FACTORY_LOGO && (
                <Image
                  src={LOAN_FACTORY_LOGO}
                  alt="Loan Factory"
                  width={140}
                  height={40}
                  className="mt-4 h-10 w-auto object-contain"
                />
              )}
              <p className="mt-4 text-xs text-muted-foreground italic">
                Mortgage Decision Coach™ is a brand of Mo Phanor.
              </p>
              <Image
                src="/images/equal-housing-official.jpg"
                alt="Equal Housing Opportunity"
                width={80}
                height={80}
                className="mt-4 object-contain"
              />
            </div>

            {/* Services */}
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {externalServices.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {item.label}
                    </a>
                  </li>
                ))}
                {internalServices.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {resources.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-4">Contact</h4>
              <div className="space-y-4 text-sm text-muted-foreground">
                <div className="space-y-2">
                  <a href="tel:+14046922444" className={`${linkClass} flex items-center gap-2`}>
                    <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                    Direct: 404-692-2444
                  </a>
                  {CONTACT_EMAIL && (
                    <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} flex items-center gap-2 break-all`}>
                      <Mail className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                      {CONTACT_EMAIL}
                    </a>
                  )}
                </div>

                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-90 transition-opacity"
                >
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  Book a Free Call
                </a>

                {/* Social Media Icons */}
                <div className="flex items-center gap-4">
                  <a
                    href={SOCIAL.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-[#0A66C2] transition-colors duration-200 hover:scale-110 transform"
                    aria-label="LinkedIn"
                  >
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                  <a
                    href={SOCIAL.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-[#1877F2] transition-colors duration-200 hover:scale-110 transform"
                    aria-label="Facebook"
                  >
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                    </svg>
                  </a>
                  <a
                    href={SOCIAL.spotify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-[#1DB954] transition-colors duration-200 hover:scale-110 transform"
                    aria-label="Spotify"
                  >
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                    </svg>
                  </a>
                  <a
                    href={SOCIAL.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-[#000000] transition-colors duration-200 hover:scale-110 transform"
                    aria-label="TikTok"
                  >
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                    </svg>
                  </a>
                  <a
                    href={SOCIAL.substack}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-[#FF6719] transition-colors duration-200 hover:scale-110 transform"
                    aria-label="Substack"
                  >
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Legal */}
          <div className="border-t border-border pt-6">
            <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground mb-4">
              {legalLinks.map((item, i) => (
                <span key={item.label} className="flex items-center gap-4">
                  {i > 0 && <span aria-hidden="true">•</span>}
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </span>
              ))}
            </div>

            <p className="text-xs text-muted-foreground text-center mb-4">
              Licensing, disclosure and privacy information is published by Loan Factory, Inc. See{' '}
              <a href={LOAN_FACTORY.licensing} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                State Licensing
              </a>
              ,{' '}
              <a href={LOAN_FACTORY.privacy} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                Privacy Notice
              </a>{' '}
              and{' '}
              <a href={LOAN_FACTORY.disclosures} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                Mortgage Disclosures
              </a>
              .
            </p>

            <p className="text-xs text-muted-foreground text-center mb-2">
              © {year} Mo Phanor • All rights reserved
            </p>
            <p className="text-xs text-muted-foreground text-center">
              Built by{' '}
              <a
                href="https://remisimmons.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                RemiSimmons.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
