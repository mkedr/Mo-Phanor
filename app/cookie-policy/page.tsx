import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'How the Mo Phanor website uses cookies.',
  alternates: { canonical: '/cookie-policy' },
}

const link = 'text-[#2A9D8F] font-medium hover:underline'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-heading text-2xl font-bold text-black mb-4">{title}</h2>
      <div className="text-black/80 leading-relaxed space-y-4">{children}</div>
    </section>
  )
}

// Update this page if advertising, embedded tools or analytics that use cookies are ever added to the site.
export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main className="pt-24 pb-16">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-black mb-4">Cookie Policy</h1>
            <p className="text-muted-foreground">Last updated: December 2026</p>
          </div>

          <Section title="What cookies are">
            <p>Cookies are small text files that a website can store in your browser.</p>
          </Section>

          <Section title="Cookies on this website">
            <p>
              This website does not set advertising or analytics cookies when you visit. The only cookie it sets is a
              sign-in cookie for the person who manages the site, which visitors never receive.
            </p>
            <p>
              We count visits and clicks with Vercel Web Analytics, which works without cookies. Our{' '}
              <a href="/privacy" className={link}>
                Privacy Policy
              </a>{' '}
              explains what it records.
            </p>
          </Section>

          <Section title="Other websites">
            <p>
              Links to book a call, apply for a loan, order the book or follow us on social media take you to other
              companies&apos; websites. Those sites may set their own cookies, which are covered by their own policies.
            </p>
          </Section>

          <Section title="Managing cookies">
            <p>You can block or delete cookies at any time in your browser settings.</p>
          </Section>

          <Section title="Changes and contact">
            <p>
              If this changes, we will update this page and the date at the top. See our{' '}
              <a href="/privacy" className={link}>
                Privacy Policy
              </a>{' '}
              for how we handle personal information, or email{' '}
              <a href="mailto:talktomo@mophanor.com" className={link}>
                talktomo@mophanor.com
              </a>{' '}
              with questions.
            </p>
          </Section>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
