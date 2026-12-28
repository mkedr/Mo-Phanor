import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { CHAPTER_FILE, GUIDE_EMAILS_ON } from '@/lib/follow-up'
import { LOAN_FACTORY } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What information this website collects, how Mo Phanor uses it, and the choices you have.',
  alternates: { canonical: '/privacy' },
}

const link = 'text-[#0F766E] font-medium hover:underline'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-heading text-2xl font-bold text-black mb-4">{title}</h2>
      <div className="text-black/80 leading-relaxed space-y-4">{children}</div>
    </section>
  )
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main className="pt-24 pb-16">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-black mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground">Last updated: December 2026</p>
          </div>

          <Section title="Who this policy covers">
            <p>
              This policy explains how Mo Phanor, Mortgage Decision Coach (NMLS# 2420740), handles information collected
              through this website. It does not cover mortgage or HELOC applications. Those are completed on Loan
              Factory&apos;s own website, and the{' '}
              <a href={LOAN_FACTORY.privacy} target="_blank" rel="noopener noreferrer" className={link}>
                Loan Factory Privacy Notice
              </a>{' '}
              applies to them.
            </p>
          </Section>

          <Section title="Information you give us">
            <p>When you request the free guide or join the newsletter, the form asks for:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Your first name</li>
              <li>Your email address</li>
              <li>Whether you are buying in Georgia, and your phone number, if you choose to give them</li>
              <li>Whether you agree to receive text messages</li>
              <li>The topics you want to hear about</li>
            </ul>
            {CHAPTER_FILE && (
              <p>
                When you request the free book chapter, the form asks for your first name, your email address and
                whether you want the newsletter.
              </p>
            )}
            <p>
              Your answers to the Personal Bias Profile stay in your browser unless you ask us to email you the results.
              If you do, we use your first name and email address to send them, and we keep your name, email address and
              results so Mo can follow up. To prevent misuse of that form, we also keep scrambled codes made from your
              email address and IP address, which are cleared when the form is next used on a later day. If you don&apos;t
              ask for the email, we only count that a profile was completed.
            </p>
            <p>
              Please do not send Social Security numbers, bank details or other sensitive financial information through
              this website.
            </p>
          </Section>

          <Section title="Information collected automatically">
            <p>
              Like most websites, our hosting provider may log basic technical details when you visit, such as your IP
              address, browser type and the pages requested. These logs help keep the site running and secure.
            </p>
            <p>
              We also use Vercel Web Analytics to see which pages and buttons people find useful. It records the page
              you visit, the site that sent you here, your approximate location, your device and browser type, and
              whether you downloaded something or clicked a link to book a call, apply or order the book. It does not
              use cookies, and we do not send it your name, email address or phone number. It recognizes repeat page
              views with a code made from your browser&apos;s request, which is discarded after 24 hours. See our{' '}
              <a href="/cookie-policy" className={link}>
                Cookie Policy
              </a>
              .
            </p>
          </Section>

          <Section title="How we use your information">
            <ul className="list-disc pl-6 space-y-2">
              <li>To send the guide, newsletter or event details you asked for</li>
              {GUIDE_EMAILS_ON && (
                <li>
                  To send guide readers a short series of follow-up emails. Every email has an unsubscribe link
                </li>
              )}
              <li>To reply to your questions and follow up about your request</li>
              <li>To send text messages if you have opted in to them</li>
              <li>To run, protect and improve the website</li>
              <li>To meet legal and licensing obligations</li>
            </ul>
          </Section>

          <Section title="Who we share it with">
            <p>
              We do not sell or rent your personal information, and we do not share it with third parties for their
              marketing. We share it only with:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Companies that host the website, store form submissions, measure visits and deliver email for us</li>
              <li>Loan Factory, if you ask for help with a loan</li>
              <li>Regulators, courts or others when the law requires it</li>
            </ul>
          </Section>

          <Section title="Links to other websites">
            <p>
              Booking a call takes you to Zoom, and applying for a loan takes you to Loan Factory. Our social media links
              also lead to other companies&apos; websites. Each has its own privacy policy, which applies once you leave
              this site.
            </p>
          </Section>

          <Section title="Text messages">
            <p>
              We only send text messages if you check the text message box on a form. Reply STOP to any text to opt out, or HELP for assistance. See our{' '}
              <a href="/terms" className={link}>
                SMS Policy and Terms
              </a>{' '}
              for details.
            </p>
          </Section>

          <Section title="How long we keep it">
            <p>
              We keep your information for as long as we need it for the purposes above or as the law requires. You can
              ask us to delete it sooner.
            </p>
          </Section>

          <Section title="Your choices">
            <p>
              You can ask to see, correct or delete the information you gave us, or to stop hearing from us, by
              contacting us below. We may need to confirm your identity first, and some records may have to be kept by
              law.
            </p>
          </Section>

          <Section title="Children">
            <p>This website is meant for adults. We do not knowingly collect information from children under 13.</p>
          </Section>

          <Section title="Changes to this policy">
            <p>If this policy changes, we will post the new version here and update the date at the top.</p>
          </Section>

          <Section title="Contact">
            <p>
              Mo Phanor
              <br />
              Phone:{' '}
              <a href="tel:+14046922444" className={link}>
                404-692-2444
              </a>
              <br />
              Email:{' '}
              <a href="mailto:talktomo@mophanor.com" className={link}>
                talktomo@mophanor.com
              </a>
            </p>
          </Section>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
