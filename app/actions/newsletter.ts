'use server'

import { saveSubmission } from '@/lib/form-storage'

interface Subscription {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  state: string
  smsConsent: boolean
  interests: string[]
  submittedAt: string
}

export async function submitNewsletter(formData: FormData) {
  const firstName = formData.get('firstName') as string
  const lastName = formData.get('lastName') as string
  const email = formData.get('email') as string
  const phone = formData.get('phone') as string
  const state = formData.get('state') as string
  // Consent only counts when there is a phone number to text.
  const smsConsent = formData.get('smsConsent') === 'yes' && Boolean(phone?.trim())
  const interests = formData.getAll('interests') as string[]

  // Validate required fields
  if (!firstName || !lastName || !email) {
    return { success: false, message: 'Please fill in all required fields.' }
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { success: false, message: 'Please enter a valid email address.' }
  }

  const subscription: Subscription = {
    id: `sub_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    firstName,
    lastName,
    email,
    phone: phone || '',
    state: state || '',
    smsConsent,
    interests,
    submittedAt: new Date().toISOString(),
  }

  // Format the email content
  const emailBody = `
New Newsletter Subscription

Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone || 'Not provided'}
State: ${state || 'Not provided'}
Agreed to text messages: ${smsConsent ? 'Yes' : 'No'}
Interests: ${interests.join(', ') || 'None selected'}

Submitted at: ${new Date().toLocaleString()}
  `.trim()

  let emailSent = false
  let savedToStorage = false

  // Try to send email via Resend
  if (process.env.RESEND_API_KEY) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Mo Phanor <onboarding@resend.dev>', // Use Resend's default domain until custom domain is verified
          to: 'talktomo@mophanor.com',
          reply_to: email,
          subject: `New Newsletter Subscription: ${firstName} ${lastName}`,
          text: emailBody,
        }),
      })

      if (response.ok) {
        emailSent = true
      }
    } catch {
      // Email send failed, will fall back to storage
    }
  }

  // Always save to Blob storage as backup/primary data store
  try {
    await saveSubmission('subscriptions', subscription)
    savedToStorage = true
  } catch {
    // Storage failed
  }

  // Return success if either method worked
  if (emailSent || savedToStorage) {
    return { 
      success: true, 
      message: 'Thank you for signing up! You\'ll receive our updates soon.' 
    }
  }

  return { 
    success: false, 
    message: 'Something went wrong. Please try again or contact us directly.' 
  }
}
