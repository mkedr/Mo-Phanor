'use client'

import { useEffect, useRef, useState } from 'react'
import { track } from '@vercel/analytics'
import { Printer, RotateCcw } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { Button } from '@/components/ui/button'
import { EmailResults } from '@/components/email-results'
import { BIASES, ENVELOPE, scoreProfile, type Bias } from '@/lib/bias-profile'
import { BOOK, BOOK_CALL, BOOK_PATH, BOOK_READY, BOOKING_URL } from '@/lib/site'

const TOTAL = BIASES.length
const primary = 'bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold px-8 py-6 text-base'

// Answers leave this page only when the visitor asks for them by email. Don't pass them to track().
export function BiasProfile({ canEmail }: { canEmail: boolean }) {
  const [step, setStep] = useState(-1) // -1 is the welcome screen, TOTAL is the results
  const [answers, setAnswers] = useState<(number | undefined)[]>([])
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  // Take keyboard and screen reader users to the new question or the results.
  useEffect(() => {
    if (!moved.current) return
    window.scrollTo({ top: 0 })
    heading.current?.focus({ preventScroll: true })
  }, [step])

  const go = (next: number) => {
    moved.current = true
    if (next === TOTAL) track('Bias profile completed')
    setStep(next)
  }
  const restart = () => {
    setAnswers([])
    go(-1)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteNav />
      <main className="flex-1 container mx-auto px-4 pt-28 md:pt-36 pb-20 print:pt-0 print:pb-0">
        <div className="max-w-3xl mx-auto">
          {step === -1 && (
            <>
              <h1 ref={heading} tabIndex={-1} className="font-heading text-4xl md:text-5xl font-bold text-foreground text-balance mb-6 outline-none">
                Your Personal Bias Profile
              </h1>
              <div className="space-y-4 text-lg leading-relaxed text-black/80 mb-8">
                <p>
                  Buying a home is a big decision, and our brains take shortcuts. These 10 questions show which money
                  biases you lean on most, so you can set a rule for each one before you shop.
                </p>
                <p>
                  Pick the answer that sounds most like you, not the one you think is right. It takes about five minutes.{' '}
                  {canEmail
                    ? 'Your answers stay on this page unless you choose to email yourself the results.'
                    : 'Your answers stay on this page. They are not saved or sent to anyone.'}
                </p>
              </div>
              <Button onClick={() => go(0)} className={primary}>
                Start the profile
              </Button>
              <p className="mt-8 text-sm text-black/70">
                From <em>{BOOK.title}</em> by Mo Phanor.
              </p>
            </>
          )}

          {step >= 0 && step < TOTAL && (
            <Question
              key={step}
              index={step}
              heading={heading}
              value={answers[step]}
              onChange={(value) => setAnswers((all) => Object.assign([...all], { [step]: value }))}
              onBack={() => go(step - 1)}
              onNext={() => go(step + 1)}
            />
          )}

          {step === TOTAL && <Results answers={answers} heading={heading} onRestart={restart} canEmail={canEmail} />}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

function Question({
  index,
  heading,
  value,
  onChange,
  onBack,
  onNext,
}: {
  index: number
  heading: React.RefObject<HTMLHeadingElement | null>
  value: number | undefined
  onChange: (value: number) => void
  onBack: () => void
  onNext: () => void
}) {
  const [missing, setMissing] = useState(false)
  const { question, answers } = BIASES[index]

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        if (value === undefined) setMissing(true)
        else onNext()
      }}
    >
      <p className="font-semibold text-[#0F766E] mb-2">
        Question {index + 1} of {TOTAL}
      </p>
      <div className="h-2 rounded-full bg-[#DCE6E8] mb-8" aria-hidden="true">
        <div className="h-2 rounded-full bg-[#0F766E]" style={{ width: `${((index + 1) / TOTAL) * 100}%` }} />
      </div>
      <h1 ref={heading} tabIndex={-1} id="question" className="font-heading text-2xl md:text-3xl font-bold text-foreground leading-snug mb-6 outline-none">
        {question}
      </h1>
      <div role="radiogroup" aria-labelledby="question" className="space-y-3 mb-6">
        {answers.map((answer, i) => (
          <label
            key={answer}
            className={`flex items-start gap-4 rounded-lg border-2 bg-white p-4 md:p-5 cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-[#0F766E] ${
              value === i ? 'border-[#0F766E] bg-[#E6F2F0]' : 'border-gray-300 hover:border-[#0F766E]'
            }`}
          >
            <input
              type="radio"
              name="answer"
              checked={value === i}
              onChange={() => {
                setMissing(false)
                onChange(i)
              }}
              className="mt-1 h-5 w-5 shrink-0 accent-[#0F766E]"
            />
            <span className="text-black leading-relaxed">
              <strong>{'ABC'[i]}.</strong> {answer}
            </span>
          </label>
        ))}
      </div>
      {missing && (
        <p role="alert" className="text-red-700 mb-4">
          Pick the answer that sounds most like you to continue.
        </p>
      )}
      <div className="flex justify-between gap-4">
        <Button type="button" variant="outline" onClick={onBack} className="bg-white px-6 py-6 text-base">
          Back
        </Button>
        <Button type="submit" className={primary}>
          {index + 1 === TOTAL ? 'See my results' : 'Next'}
        </Button>
      </div>
    </form>
  )
}

function Results({
  answers,
  heading,
  onRestart,
  canEmail,
}: {
  answers: (number | undefined)[]
  heading: React.RefObject<HTMLHeadingElement | null>
  onRestart: () => void
  canEmail: boolean
}) {
  const { high, moderate } = scoreProfile(answers)

  return (
    <>
      <h1 ref={heading} tabIndex={-1} className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6 outline-none">
        Your results
      </h1>
      <div className="text-lg leading-relaxed text-black/80 space-y-4 mb-10">
        <p>
          <strong className="text-black">
            You answered A on {high.length} of {TOTAL} questions.
          </strong>{' '}
          An A answer means that bias is likely to pull on you hard, B means it has some pull, and C means it’s less
          likely to move you.
        </p>
        {high.length >= 5 && (
          <p>You are not unusually flawed. You are unusually honest, and you now have a clear map of where to focus.</p>
        )}
        {high.length > 0 && (
          <p>
            These are your starting point, not a verdict. Pick your top two and turn each one into a written rule while
            you’re calm, so your future self can follow it when the pressure arrives.
          </p>
        )}
        {high.length === 0 && moderate.length > 0 && (
          <p>
            None of the ten biases is a high risk for you right now. That’s a strong start. Moderate biases tend to grow
            when the pressure rises, though, so pick one or two of your B answers to build a rule around.
          </p>
        )}
        {high.length === 0 && moderate.length === 0 && (
          <p>
            None of the ten biases is likely to move you much today. That’s rare. Biases are strongest under pressure,
            though, so take the profile again once you’re actively shopping. Start with this:
          </p>
        )}
      </div>

      {high.length > 0 && (
        <Group title="Your highest-risk biases">
          {high.map((bias) => (
            <Card key={bias.name} bias={bias} title={bias.buyer} text={bias.summary} />
          ))}
        </Group>
      )}
      {moderate.length > 0 && (
        <Group title="Biases to keep an eye on">
          {moderate.map((bias) => (
            <Card key={bias.name} bias={bias} text={bias.watch} />
          ))}
        </Group>
      )}
      {high.length === 0 && moderate.length === 0 && (
        <div className="rounded-xl bg-white border border-border p-6 md:p-8 mb-12">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-2">{ENVELOPE.name}</h2>
          <p className="text-sm text-black/70 mb-4">Chapter {ENVELOPE.chapter}</p>
          <p className="text-black leading-relaxed">{ENVELOPE.action}</p>
        </div>
      )}

      {BOOK_READY && (
        <p className="text-lg leading-relaxed text-black/80 mb-10 print:hidden">
          Don’t have the book yet? Each bias has its own chapter in{' '}
          <a href={BOOK_PATH} className="text-[#0F766E] font-semibold underline underline-offset-2">
            {BOOK.title}
          </a>
          .
        </p>
      )}

      {canEmail && <EmailResults answers={answers as number[]} />}

      <div className="flex flex-wrap gap-3 mb-12 print:hidden">
        <Button variant="outline" onClick={() => window.print()} className="bg-white">
          <Printer className="w-4 h-4 mr-2" aria-hidden="true" />
          Print or save as PDF
        </Button>
        <Button variant="outline" onClick={onRestart} className="bg-white">
          <RotateCcw className="w-4 h-4 mr-2" aria-hidden="true" />
          Start over
        </Button>
      </div>
      <p className="text-sm text-black/70 mb-12">
        Your results disappear when you leave this page, so print them if you want a copy. This profile is general education, not a
        psychological assessment, financial advice or a commitment to lend. Mo Phanor, NMLS# 2420740.
      </p>

      <section className="rounded-xl bg-[#0B2545] text-white p-8 print:hidden">
        <h2 className="font-heading text-2xl font-bold mb-3">Put your profile to work</h2>
        <p className="text-white/90 leading-relaxed mb-6">
          Get the checklist with all twelve Bias Busters, or bring your results to a free 30-minute call and we’ll apply
          them to your own numbers.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild className={primary}>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              {BOOK_CALL}
            </a>
          </Button>
          <Button asChild variant="outline" className="border-white bg-transparent text-white hover:bg-white hover:text-[#0B2545] px-8 py-6 text-base">
            <a href="/bias-buster-checklist">See the checklist</a>
          </Button>
        </div>
      </section>
    </>
  )
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-5">{title}</h2>
      <div className="space-y-5">{children}</div>
    </section>
  )
}

function Card({ bias, title, text }: { bias: Bias; title?: string; text: string }) {
  return (
    <div className="rounded-xl bg-white border border-border p-6 md:p-8 break-inside-avoid">
      <h3 className="font-heading text-xl font-bold text-foreground mb-1">{title ?? bias.name}</h3>
      <p className="text-sm text-black/70 mb-4">
        {title && `${bias.name}, `}Chapter {bias.chapter}
      </p>
      <p className="text-black/80 leading-relaxed mb-5">{text}</p>
      <div className="rounded-lg bg-[#E6F2F0] p-4 md:p-5">
        <p className="font-semibold text-black mb-1">Your Bias Buster: {bias.buster}</p>
        <p className="text-black/80 leading-relaxed">{bias.action}</p>
      </div>
    </div>
  )
}
