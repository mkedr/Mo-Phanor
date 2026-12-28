'use client'

import { useState } from 'react'
import { track } from '@vercel/analytics'
import { emailProfile } from '@/app/actions/email-profile'
import { Button } from '@/components/ui/button'

const input =
  'w-full rounded-lg border-2 border-gray-300 bg-white px-4 py-3 text-black outline-none focus:border-transparent focus:ring-2 focus:ring-[#0F766E]'

/** Optional: sends the visitor their results and gives Mo a lead. */
export function EmailResults({ answers }: { answers: number[] }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'saved'>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    setError('')
    setStatus('sending')
    try {
      const result = await emailProfile(answers, formData)
      if (result.status === 'error') {
        setError(result.message)
        setStatus('idle')
        return
      }
      setStatus(result.status)
      track('Bias profile email request')
    } catch {
      setError('Something went wrong. Please try again, or print your results instead.')
      setStatus('idle')
    }
  }

  return (
    <section className="rounded-xl bg-[#F5F5F0] p-6 md:p-8 mb-8 print:hidden">
      <h2 className="font-heading text-2xl font-bold text-foreground mb-2">Email me my results</h2>
      {status === 'sent' || status === 'saved' ? (
        <p role="status" className="text-black leading-relaxed">
          {status === 'sent'
            ? 'Your results are on their way. If you don’t see them in a few minutes, check your spam folder.'
            : 'We have your request, but the email couldn’t go out just now. Please print your results so you have a copy.'}
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <p className="text-black/80 leading-relaxed mb-5">Optional. Keep a copy to use during your search.</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="profileFirstName" className="mb-1 block text-sm font-medium text-black">
                First name
              </label>
              <input id="profileFirstName" name="firstName" autoComplete="given-name" maxLength={40} required className={input} />
            </div>
            <div>
              <label htmlFor="profileEmail" className="mb-1 block text-sm font-medium text-black">
                Email address
              </label>
              <input id="profileEmail" name="email" type="email" autoComplete="email" required className={input} />
            </div>
          </div>
          <div className="hidden" aria-hidden="true">
            <label htmlFor="profileWebsite">Leave this empty</label>
            <input id="profileWebsite" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <label className="flex items-start gap-3 text-sm text-black mb-5 cursor-pointer">
            <input type="checkbox" name="newsletter" value="yes" className="mt-0.5 h-5 w-5 shrink-0 accent-[#0F766E]" />
            Send me the newsletter too (optional). I can unsubscribe at any time.
          </label>
          {error && (
            <p role="alert" className="text-sm text-red-700 mb-4">
              {error}
            </p>
          )}
          <Button type="submit" disabled={status === 'sending'} className="bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold px-8 py-6 text-base">
            {status === 'sending' ? 'Sending...' : 'Email my results'}
          </Button>
          <p className="text-sm text-black/70 mt-4">
            Mo gets a copy of your name, email and results so he can follow up. See the{' '}
            <a href="/privacy" className="text-[#0F766E] font-medium underline">
              Privacy Policy
            </a>
            .
          </p>
        </form>
      )}
    </section>
  )
}
