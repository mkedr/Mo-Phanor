'use server'

import { CHAPTER_FILE } from '@/lib/follow-up'
import { saveSubmission } from '@/lib/form-storage'

/** Saves who asked for the free chapter and returns the file's address, or an error to show. */
export async function requestChapter(formData: FormData): Promise<{ file: string } | { error: string }> {
  const firstName = String(formData.get('firstName') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()

  if (!CHAPTER_FILE) return { error: 'The free chapter is not available right now.' }
  if (!firstName) return { error: 'Please enter your first name.' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email address.' }

  try {
    // Saved with the newsletter sign-ups so it shows on /admin/subscriptions. The interests tell them apart.
    await saveSubmission('subscriptions', {
      id: `ch_${crypto.randomUUID()}`,
      firstName,
      lastName: '',
      email,
      phone: '',
      state: '',
      smsConsent: false,
      interests: ['free chapter', ...(formData.get('newsletter') === 'yes' ? ['newsletter'] : [])],
      submittedAt: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Could not save the chapter request:', error)
    return { error: 'Something went wrong. Please try again, or call Mo at 404-692-2444.' }
  }
  return { file: CHAPTER_FILE }
}
