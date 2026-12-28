'use server'

import { renderProfileEmail } from '@/lib/profile-email'
import { saveSubmission } from '@/lib/form-storage'
import { BIASES, scoreProfile } from '@/lib/bias-profile'

type Result = { status: 'sent' | 'saved' } | { status: 'error'; message: string }

async function sendEmail(email: Record<string, unknown>) {
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(email),
    })
    if (!response.ok) console.error('Could not send a profile email:', response.status, await response.text())
    return response.ok
  } catch (error) {
    console.error('Could not send a profile email:', error)
    return false
  }
}

/** Emails a visitor their Personal Bias Profile, and sends Mo the lead. */
export async function emailProfile(answers: number[], formData: FormData): Promise<Result> {
  // People never see this box. Bots that fill in every field do.
  if (formData.get('website')) return { status: 'sent' }

  // The name goes into an email to an address nobody has checked, so keep only what a name needs.
  const firstName = String(formData.get('firstName') ?? '')
    .replace(/[^\p{L}\p{M}' -]/gu, '')
    .trim()
    .slice(0, 40)
  const email = String(formData.get('email') ?? '').trim()
  const newsletter = formData.get('newsletter') === 'yes'

  if (!firstName) return { status: 'error', message: 'Please enter your first name.' }
  if (email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return { status: 'error', message: 'Please enter a valid email address.' }
  }
  if (!Array.isArray(answers) || answers.length !== BIASES.length || !answers.every((a) => [0, 1, 2].includes(a))) {
    return { status: 'error', message: 'Please answer all 10 questions first.' }
  }

  const { high, moderate } = scoreProfile(answers)
  const names = (biases: typeof high) => biases.map(({ name }) => name).join(', ') || 'None'

  let stored = false
  try {
    // Saved with the newsletter sign-ups so it shows on /admin/subscriptions. The interests tell them apart.
    await saveSubmission('subscriptions', {
      id: `bp_${crypto.randomUUID()}`,
      firstName,
      email,
      phone: '',
      state: '',
      smsConsent: false,
      interests: ['bias profile', ...(newsletter ? ['newsletter'] : []), `highest risk: ${names(high)}`],
      submittedAt: new Date().toISOString(),
    })
    stored = true
  } catch (error) {
    console.error('Could not save the profile request:', error)
  }

  const { RESEND_API_KEY, EMAIL_FROM } = process.env
  const [sent, told] = RESEND_API_KEY
    ? await Promise.all([
        EMAIL_FROM
          ? sendEmail({
              from: EMAIL_FROM,
              to: email,
              reply_to: 'talktomo@mophanor.com',
              subject: 'Your Personal Bias Profile',
              html: renderProfileEmail(firstName, high, moderate),
            })
          : false,
        sendEmail({
          from: EMAIL_FROM || 'Mo Phanor <onboarding@resend.dev>',
          to: 'talktomo@mophanor.com',
          reply_to: email,
          subject: `New Bias Profile: ${firstName}`,
          text: `Name: ${firstName}\nEmail: ${email}\nNewsletter: ${newsletter ? 'Yes' : 'No'}\n\nHighest-risk biases: ${names(high)}\nTo keep an eye on: ${names(moderate)}`,
        }),
      ])
    : [false, false]

  if (sent) return { status: 'sent' }
  if (stored || told) return { status: 'saved' }
  return { status: 'error', message: 'Something went wrong. Please try again, or print your results instead.' }
}
