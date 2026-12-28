import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { Button } from '@/components/ui/button'
import { BOOK_CALL, BOOKING_URL } from '@/lib/site'

// Shared building blocks for the audience and Georgia pages.

export function landingMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { url: path, title: `${title} | Mo Phanor`, description, images: ['/og-image.png'] },
    twitter: { card: 'summary_large_image', title: `${title} | Mo Phanor`, description, images: ['/og-image.png'] },
  }
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className="text-primary font-semibold underline underline-offset-2 hover:text-[#115E59]"
    >
      {children}
    </a>
  )
}

function BookButton() {
  return (
    <Button size="lg" asChild className="h-12 bg-primary hover:bg-[#115E59] text-white font-semibold px-8">
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
        {BOOK_CALL}
      </a>
    </Button>
  )
}

export function LandingPage({
  title,
  intro,
  image,
  secondary,
  closing,
  children,
}: {
  title: string
  intro: string
  image?: string
  secondary?: { label: string; href: string }
  closing: { title: string; text: string }
  children: ReactNode
}) {
  return (
    <div className="min-h-screen bg-white">
      <SiteNav />
      <main>
        <section className="bg-gradient-to-br from-white to-[#DCE6E8] pt-28 md:pt-40 pb-14 md:pb-20">
          <div className="container mx-auto px-4">
            <div className={`max-w-6xl mx-auto ${image ? 'grid md:grid-cols-[1.3fr_1fr] gap-10 md:gap-16 items-center' : ''}`}>
              <div className={image ? '' : 'max-w-3xl'}>
                <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance mb-5">
                  {title}
                </h1>
                <p className="text-lg md:text-xl text-foreground/85 leading-relaxed mb-8">{intro}</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                  <BookButton />
                  {secondary && <TextLink href={secondary.href}>{secondary.label}</TextLink>}
                </div>
              </div>
              {image && (
                <Image
                  src={image}
                  alt=""
                  width={1024}
                  height={1024}
                  priority
                  className="w-full aspect-[4/3] md:aspect-square object-cover rounded-xl"
                />
              )}
            </div>
          </div>
        </section>

        {children}

        <section className="bg-foreground py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-white text-balance mb-4">{closing.title}</h2>
              <p className="text-lg text-white/90 leading-relaxed mb-8">{closing.text}</p>
              <BookButton />
              <p className="mt-6 text-white/90">
                Or call{' '}
                <a href="tel:+14046922444" className="font-semibold text-white underline underline-offset-2">
                  404-692-2444
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export function Section({
  title,
  intro,
  shaded = false,
  children,
}: {
  title: string
  intro?: ReactNode
  shaded?: boolean
  children?: ReactNode
}) {
  return (
    <section className={`py-14 md:py-20 ${shaded ? 'bg-background' : 'bg-white'}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-foreground text-balance mb-4">{title}</h2>
          {intro && <p className="text-lg text-foreground/85 leading-relaxed max-w-3xl">{intro}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  )
}

/** A list of short titled points, laid out in columns on larger screens. */
export function Points({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <dl className={`grid gap-x-12 gap-y-8 md:grid-cols-2 ${items.length % 3 === 0 ? 'lg:grid-cols-3' : ''}`}>
      {items.map((item) => (
        <div key={item.title} className="border-t-2 border-primary pt-4">
          <dt className="font-heading text-lg font-bold text-foreground mb-2">{item.title}</dt>
          <dd className="text-foreground/85 leading-relaxed">{item.text}</dd>
        </div>
      ))}
    </dl>
  )
}

/** A comparison table that becomes stacked blocks on phones. */
export function ComparisonTable({ columns, rows }: { columns: string[]; rows: ReactNode[][] }) {
  return (
    <table className="w-full text-left text-foreground block md:table">
      <thead className="sr-only md:not-sr-only md:table-header-group">
        <tr className="border-b-2 border-foreground">
          {columns.map((column) => (
            <th key={column} scope="col" className="py-3 pr-6 font-heading font-bold">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block md:table-row-group">
        {rows.map((row, index) => (
          <tr key={index} className="block md:table-row border-b border-border py-4 md:py-0 align-top">
            {row.map((cell, i) =>
              i === 0 ? (
                <th key={i} scope="row" className="block md:table-cell md:py-4 md:pr-6 font-bold">
                  {cell}
                </th>
              ) : (
                <td key={i} className="block md:table-cell mt-2 md:mt-0 md:py-4 md:pr-6 leading-relaxed">
                  <span className="md:hidden font-semibold">{columns[i]}: </span>
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function Notice({ children }: { children: ReactNode }) {
  return <div className="bg-[#EDF1F5] rounded-xl p-6 text-foreground leading-relaxed space-y-3">{children}</div>
}

/** Official sources and the date they were last checked. Update the date whenever the facts are re-checked. */
export function Sources({ checked, links }: { checked: string; links: { label: string; href: string }[] }) {
  return (
    <section className="bg-white border-t border-border py-10">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-sm text-foreground/85">
          <h2 className="font-heading font-bold text-foreground mb-2">Sources, last checked {checked}</h2>
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.href}>
                <TextLink href={link.href}>{link.label}</TextLink>
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-3xl">
            This page is general education, not a loan offer or legal or tax advice. Rules, limits and funding can change
            without notice.
          </p>
        </div>
      </div>
    </section>
  )
}
