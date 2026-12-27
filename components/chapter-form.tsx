'use client'

import { useState } from 'react'
import { track } from '@vercel/analytics'
import { requestChapter } from '@/app/actions/chapter-request'

const input =
  'w-full rounded-lg border-2 border-gray-300 px-4 py-3 text-black outline-none focus:border-transparent focus:ring-2 focus:ring-[#2A9D8F]'
const button =
  'inline-block w-full rounded-md bg-foreground px-8 py-4 text-center font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50'

/** Asks for a first name and email, then shows the download button for the free chapter. */
export function ChapterForm() {
  const [file, setFile] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    setError('')
    setSending(true)
    try {
      const result = await requestChapter(formData)
      if ('file' in result) {
        setFile(result.file)
        track('Chapter download')
      } else {
        setError(result.error)
      }
    } catch {
      setError('Something went wrong. Please try again, or call Mo at 404-692-2444.')
    } finally {
      setSending(false)
    }
  }

  if (file) {
    return (
      <div role="status">
        <p className="mb-4 text-lg text-foreground">Your free chapter is ready.</p>
        <a href={file} target="_blank" rel="noopener noreferrer" className={button}>
          Open the chapter
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="chapterFirstName" className="mb-1 block text-sm font-medium text-foreground">
          First name
        </label>
        <input id="chapterFirstName" name="firstName" autoComplete="given-name" required className={input} />
      </div>
      <div>
        <label htmlFor="chapterEmail" className="mb-1 block text-sm font-medium text-foreground">
          Email address
        </label>
        <input id="chapterEmail" name="email" type="email" autoComplete="email" required className={input} />
      </div>
      <label className="flex items-start gap-3 text-sm text-foreground">
        <input type="checkbox" name="newsletter" value="yes" className="mt-0.5 h-5 w-5 shrink-0" />
        Send me Mo&apos;s newsletter too (optional). You can unsubscribe at any time.
      </label>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <button type="submit" disabled={sending} className={button}>
        {sending ? 'One moment...' : 'Get the free chapter'}
      </button>
      <p className="text-sm text-muted-foreground">
        See the{' '}
        <a href="/privacy" className="underline">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  )
}
