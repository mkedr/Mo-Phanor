import { GUIDE_EMAILS_ON } from '@/lib/follow-up'

/** Starts the email series in Resend. A failure is logged, so it never blocks the guide download. */
export async function startGuideEmails({ firstName, email }: { firstName: string; email: string }) {
  if (!GUIDE_EMAILS_ON) return
  try {
    const response = await fetch('https://api.resend.com/events/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ event: 'guide.requested', email, payload: { firstName } }),
    })
    if (!response.ok) console.error('Could not start the guide emails:', response.status, await response.text())
  } catch (error) {
    console.error('Could not start the guide emails:', error)
  }
}
