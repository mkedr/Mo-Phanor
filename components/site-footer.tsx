import Image from 'next/image'
import Link from 'next/link'
import { CalendarDays, Mail, Phone } from 'lucide-react'
 
const linkClass = 'hover:text-primary transition-colors'
 
const BOOKING_URL = 'https://scheduler.zoom.us/mophanor/30-mins-with-mo'
 
// TODO(Mo): set your business email, e.g. 'mo@example.com'. The email line stays hidden until this is set.
const CONTACT_EMAIL: string | null = null
 
// TODO(Mo): add the Loan Factory logo to /public/images and set the path, e.g. '/images/loan-factory-logo.png'.
// The logo stays hidden until this is set.
const LOAN_FACTORY_LOGO: string | null = null
 
const externalServices = [
  { label: 'Book a Consultation', href: BOOKING_URL },
  {
    label: 'Apply for Mortgage',
    href: 'https://www.loanfactory.com/mophanor',
  },
  {
    label: 'Apply for HELOC',
    href: 'https://heloc.loanfactory.com/account/heloc/register?referrer=198e6c01-d4bf-48db-9114-ca1bdabe1898',
  },
]
 
const internalServices = [
  { label: 'Who I Help', href: '/who-i-help' },
  { label: 'Articles', href: '/articles' },
]
 
const resources = [
  { label: 'Newsletter', href: '/newsletter' },
  { label: 'Free Guide', href: '/#free-guide' },
  { label: 'FAQ', href: '/faq' },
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
    <footer className="bg-white border-t border-[#D1D5DB] py-12">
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
                  <span className="font-medium text-foreground">Loan Officer</span> · NMLS# 2420740
                </p>
                <p>
                  <span className="font-medium text-foreground">Loan Factory</span> · NMLS# 320841
                </p>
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
              <p className="mt-4 text-xs text-muted-foreground/80 italic">
                Mortgage Decision Coach™ is a brand of Mo Phanor.
              </p>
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
                  Book a call
                </a>
 
                {/* Social Media Icons */}
                <div className="flex items-center gap-4">
                  <a
                    href="https://www.linkedin.com/in/mophanor"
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
                    href="https://www.facebook.com/profile.php?id=61578502449388"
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
                    href="https://open.spotify.com/show/0XegqpnBr9J5P2y8742yJQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-[#1DB954] transition-colors duration-200 hover:scale-110 transform"
                    aria-label="Spotify"
                  >
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
 
          {/* Licensing Section */}
          <div className="border-t border-border pt-8">
            <div className="text-center mb-6">
              <h4 className="font-heading font-semibold text-foreground mb-3">NMLS Licensing</h4>
              <p className="text-xs text-muted-foreground mb-1">
                <a href={NMLS_INDIVIDUAL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Mo Phanor NMLS# 2420740
                </a>
              </p>
              <p className="text-xs text-muted-foreground mb-1">
                <a href={NMLS_COMPANY} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Loan Factory, NMLS# 320841
                </a>
              </p>
              <p className="text-xs text-muted-foreground">Licensed in: Georgia (GA)</p>
            </div>
 
            {/* Equal Housing Logo */}
            <div className="flex justify-center mb-6">
              <Image
                src="/images/equal-housing-official.jpg"
                alt="Equal Housing Opportunity"
                width={120}
                height={120}
                className="object-contain"
              />
            </div>
 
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
 
            <p className="text-xs text-muted-foreground text-center mb-2">
              © {year} Mo Phanor • All rights reserved
            </p>
            <p className="text-xs text-muted-foreground/60 text-center">
              Built by{' '}
              <a
                href="https://remisimmons.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-muted-foreground transition-colors"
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
 
