'use server'

import { saveSubmission } from '@/lib/form-storage'
import { startGuideEmails } from '@/lib/guide-emails'

interface GuideDownload {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  state: string
  smsConsent: boolean
  interests: string[]
  downloadedAt: string
}

export async function submitGuideDownload(formData: FormData) {
  const firstName = formData.get('firstName') as string
  const lastName = formData.get('lastName') as string
  const email = formData.get('email') as string
  const phone = formData.get('phone') as string
  const state = formData.get('state') as string
  // Consent only counts when there is a phone number to text.
  const smsConsent = formData.get('smsConsent') === 'yes' && Boolean(phone?.trim())
  const interests = formData.getAll('interests') as string[]

  // Validate required fields
  if (!firstName?.trim() || !lastName?.trim() || !email?.trim()) {
    return { success: false, message: 'Please fill in all required fields.' }
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { success: false, message: 'Please enter a valid email address.' }
  }

  const download: GuideDownload = {
    id: `dl_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.trim(),
    phone: phone?.trim() || '',
    state: state?.trim() || '',
    smsConsent,
    interests,
    downloadedAt: new Date().toISOString(),
  }

  // Format the email content
  const emailBody = `
New Guide Download Request

Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone || 'Not provided'}
State: ${state || 'Not provided'}
Agreed to text messages: ${smsConsent ? 'Yes' : 'No'}
Interests: ${interests.join(', ') || 'None selected'}
Guide: The 7 Cognitive Biases That Cost You Thousands

Downloaded at: ${new Date().toLocaleString()}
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
          from: 'Mo Phanor <onboarding@resend.dev>',
          to: 'talktomo@mophanor.com',
          reply_to: email,
          subject: `New Guide Download: ${firstName} ${lastName}`,
          text: emailBody,
        }),
      })

      if (response.ok) {
        emailSent = true
      }
    } catch (error) {
      console.error('Email send error:', error)
    }
  }

  // Save to Blob storage
  try {
    await saveSubmission('downloads', download)
    savedToStorage = true
  } catch (error) {
    console.error('Blob storage error:', error)
  }

  if (emailSent || savedToStorage) {
    await startGuideEmails({ firstName: firstName.trim(), email: email.trim() })
    return { 
      success: true, 
      message: 'Your guide is ready for download!' 
    }
  }

  return { 
    success: false, 
    message: 'Something went wrong. Please try again.' 
  }
}
