'use client'

import { useState, useRef } from 'react'
import { Button } from "@/components/ui/button"
import { Download, Loader2, CheckCircle2 } from "lucide-react"
import Image from "next/image"
import { track } from "@vercel/analytics"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { SmsConsent } from "@/components/sms-consent"
import { BONUSES_PATH, BOOK, BOOK_CALL, BOOK_PATH, BOOK_READY, BOOKING_URL, GUIDE_FILE, GUIDE_FILE_NAME } from "@/lib/site"
import { submitGuideDownload } from "@/app/actions/guide-download"

interface FieldErrors {
  firstName?: string
  email?: string
  phone?: string
}

export default function MortgageCoachingPage() {
  const forBuyersAnimation = useScrollAnimation()
  const bioAnimation = useScrollAnimation()
  const mortgageProgramsAnimation = useScrollAnimation()
  
  // Guide download form state
  const [guideFieldErrors, setGuideFieldErrors] = useState<FieldErrors>({})
  const [guideFormError, setGuideFormError] = useState('')
  const [guideFormSuccess, setGuideFormSuccess] = useState(false)
  const [guideFormLoading, setGuideFormLoading] = useState(false)
  const [emailTouched, setEmailTouched] = useState(false)
  const [emailValue, setEmailValue] = useState('')
  const [emailValid, setEmailValid] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)
  
  const validateEmail = (email: string) => {
    if (!email.trim()) {
      return 'Please enter your email address'
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return 'Please enter a valid email address'
    }
    return ''
  }
  
  const handleEmailBlur = () => {
    setEmailTouched(true)
    const error = validateEmail(emailValue)
    setGuideFieldErrors(prev => ({ ...prev, email: error }))
    setEmailValid(!error)
  }
  
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setEmailValue(value)
    if (emailTouched) {
      const error = validateEmail(value)
      setGuideFieldErrors(prev => ({ ...prev, email: error }))
      setEmailValid(!error)
    }
  }
  
  return (
    <div className="min-h-screen bg-white">
      <SiteNav />

      {/* Hero Section */}
      <section className="relative md:min-h-[85vh] md:flex md:items-center overflow-hidden">
        {/* Phone: photo on top, card below. Desktop: photo behind the card. */}
        <div className="relative w-full aspect-[540/580] mt-14 md:hidden">
          <Image
            src="/images/hero-mo-phone.webp"
            alt="Mo Phanor in elegant home entryway"
            fill
            className="object-cover"
            loading="lazy"
            sizes="100vw"
          />
        </div>
        <Image
          src="/images/hero-mo-entryway-composite.webp"
          alt="Mo Phanor in elegant home entryway"
          fill
          className="object-cover object-[85%_center] hidden md:block"
          loading="lazy"
        />
        <div className="relative z-10 container mx-auto px-4 -mt-24 pb-10 md:mt-0 md:py-16">
          <div className="max-w-2xl bg-white/93 backdrop-blur-sm p-6 md:p-10 rounded-xl shadow-lg">
            <div className="inline-block px-4 py-1.5 bg-[#0F766E] rounded-full text-xs font-semibold uppercase tracking-wide text-white mb-5">
              For First-Time Buyers in Georgia
            </div>
            <h1 className="font-heading text-3xl lg:text-4xl font-bold mb-4 text-balance leading-tight text-black uppercase">
              YOUR FIRST MORTGAGE DESERVES A DECISION COACH.
            </h1>
            <p className="text-black text-lg mb-3 leading-relaxed">
              Most lenders help you get a loan. As your decision coach and Georgia loan officer, I also help you choose one. We'll compare 2–3 options side by side and look for the thinking traps that can cost you money, so you understand your choice before you sign.
            </p>
            <p className="text-black/70 text-sm mb-5 italic">
              No jargon. No pressure. Just clarity.
            </p>
            {BOOK_READY && (
              <p className="text-black text-sm mb-6">
                Mo Phanor, author of{' '}
                <a href={BOOK_PATH} className="text-[#0F766E] font-semibold underline underline-offset-2">{BOOK.title}</a>
              </p>
            )}
            <Button size="lg" asChild className="w-full sm:w-auto bg-[#1e3a5f] hover:bg-[#152a45] text-white font-semibold px-10 py-6 text-base">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">{BOOK_CALL}</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Free Guide Section */}
      <section id="free-guide" className="py-20 md:py-28 bg-[#0B2545] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F766E] to-[#D4AF37]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              {/* Left Column - Content */}
              <div>
                <div className="inline-block px-4 py-2 bg-[#0F766E] rounded-full text-sm font-semibold uppercase tracking-wide mb-6">
                  Free for First-Time Buyers
                </div>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
                  The 7 Cognitive Biases That Can Cost You Thousands
                </h2>
                <p className="text-lg text-white/90 mb-8 leading-relaxed">
                  Cognitive biases are mental shortcuts everyone uses. In a home purchase, they can get expensive. This guide shows you how to recognize and avoid them before choosing a mortgage.
                </p>
                
                {/* Checklist */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-white/90"><span className="font-semibold text-white">Anchoring:</span> Why you judge every rate against the first one you see</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-white/90"><span className="font-semibold text-white">Present Bias:</span> How focusing only on the monthly payment can raise your total cost</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-white/90"><span className="font-semibold text-white">Choice Overload:</span> Why too many options make it hard to choose well, or at all</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-white/90"><span className="font-semibold text-white">Loss Aversion:</span> Why you fear losing money more than gaining it—and how that can steer your choice</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-white/90"><span className="font-semibold text-white">Status Quo Bias:</span> What it can cost to use your own bank without comparing</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-white/90"><span className="font-semibold text-white">Sunk Cost Fallacy:</span> When to walk away from a pre-approval you invested time in</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-white/90"><span className="font-semibold text-white">Recency Bias:</span> Why the latest rate news can push you into a rushed decision</p>
                  </div>
                </div>
              </div>
              
              {/* Right Column - Form */}
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <h3 className="font-heading text-2xl font-bold text-black mb-6 text-center">Get Your Free Guide</h3>
                
                {guideFormSuccess ? (
                  <div className="text-center py-8" role="alert">
                    <div className="w-16 h-16 bg-[#0F766E] rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="font-heading text-xl font-bold text-black mb-2">You're in! Your Buyer's Bias Guide is ready.</h4>
                    <p className="text-gray-600 mb-4">Your download should start automatically. If it doesn't, use the button below.</p>
                    <Button
                      asChild
                      className="bg-[#0F766E] hover:bg-[#115E59] text-white mb-4 cursor-pointer"
                    >
                      <a 
                        href={GUIDE_FILE} 
                        download={GUIDE_FILE_NAME}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download Now
                      </a>
                    </Button>
                    <p className="text-sm text-gray-600">Trouble downloading? Call or text Mo at 404-692-2444.</p>
                    <div className="mt-8 border-t border-gray-200 pt-6">
                      <p className="font-heading text-lg font-bold text-black mb-2">Want to talk it through?</p>
                      <p className="text-gray-600 mb-4">
                        Bring your questions to a free 30-minute call. You don&apos;t need to have read the guide or applied for anything.
                      </p>
                      <Button asChild className="bg-[#1e3a5f] hover:bg-[#152a45] text-white font-semibold">
                        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">{BOOK_CALL}</a>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form 
                    className="space-y-4"
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setGuideFieldErrors({})
                      setGuideFormError('')
                      
                      const formData = new FormData(e.currentTarget)
                      const newErrors: FieldErrors = {}
                      let hasError = false
                      
                      // Validate First Name
                      const firstName = formData.get('firstName')?.toString().trim() || ''
                      if (!firstName) {
                        newErrors.firstName = 'First Name is required'
                        hasError = true
                      }
                      
                      // Validate email
                      const email = formData.get('email')?.toString() || ''
                      const emailError = validateEmail(email)
                      if (emailError) {
                        newErrors.email = emailError
                        hasError = true
                      }
                      
                      // The phone number is only needed when the visitor asks for text messages
                      const phone = formData.get('phone')?.toString().trim() || ''
                      if (!phone && formData.get('smsConsent')) {
                        newErrors.phone = 'Add your phone number to get text messages, or uncheck the box below'
                        hasError = true
                      }
                      
                      
                      if (hasError) {
                        // Clear each error as the visitor types, so the button does not move when they tap it
                        setEmailTouched(true)
                        setGuideFieldErrors(newErrors)
                        return
                      }
                      
                      setGuideFormLoading(true)
                      
                      // Submit form data
                      const result = await submitGuideDownload(formData)
                      
                      if (result.success) {
                        setGuideFormSuccess(true)
                        track('Guide download')
                        // Trigger download
                        const link = document.createElement('a')
                        link.href = GUIDE_FILE
                        link.download = GUIDE_FILE_NAME
                        link.target = '_blank'
                        link.rel = 'noopener noreferrer'
                        link.click()
                      } else {
                        setGuideFormError(result.message)
                      }
                      
                      setGuideFormLoading(false)
                    }}
                  >
                    {guideFormError && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4" role="alert">
                        <p className="text-red-800 font-medium text-sm">{guideFormError}</p>
                        <p className="text-red-700 text-sm mt-1">Please try again or contact Mo at 404-692-2444.</p>
                      </div>
                    )}
                    
                    {/* First Name Field */}
                    <div>
                      <label htmlFor="guideFirstName" className="sr-only">First Name</label>
                      <input
                        type="text"
                        id="guideFirstName"
                        name="firstName"
                        onChange={() => setGuideFieldErrors(prev => ({ ...prev, firstName: undefined }))}
                        aria-describedby={guideFieldErrors.firstName ? "guideFirstName-error" : undefined}
                        aria-invalid={!!guideFieldErrors.firstName}
                        className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-[#0F766E] focus:border-transparent outline-none text-black placeholder:text-[#0F766E] placeholder:font-medium transition-colors ${
                          guideFieldErrors.firstName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="FIRST NAME *"
                      />
                      {guideFieldErrors.firstName && (
                        <p id="guideFirstName-error" className="text-red-600 text-sm mt-1" role="alert">
                          {guideFieldErrors.firstName}
                        </p>
                      )}
                    </div>
                    
                    {/* Email Field */}
                    <div>
                      <label htmlFor="guideEmail" className="sr-only">Email Address</label>
                      <div className="relative">
                        <input
                          ref={emailRef}
                          type="email"
                          id="guideEmail"
                          name="email"
                          value={emailValue}
                          onChange={handleEmailChange}
                          onBlur={handleEmailBlur}
                          aria-describedby={guideFieldErrors.email ? "guideEmail-error" : undefined}
                          aria-invalid={!!guideFieldErrors.email}
                          className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-[#0F766E] focus:border-transparent outline-none text-black placeholder:text-[#0F766E] placeholder:font-medium transition-colors ${
                            guideFieldErrors.email 
                              ? 'border-red-500 bg-red-50' 
                              : emailValid 
                                ? 'border-green-500 bg-green-50' 
                                : 'border-gray-300'
                          }`}
                          placeholder="EMAIL ADDRESS *"
                        />
                        {emailValid && (
                          <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
                        )}
                      </div>
                      {guideFieldErrors.email && (
                        <p id="guideEmail-error" className="text-red-600 text-sm mt-1" role="alert">
                          {guideFieldErrors.email}
                        </p>
                      )}
                    </div>
                    
                    {/* Phone Number Field */}
                    <div>
                      <label htmlFor="guidePhone" className="sr-only">Phone Number</label>
                      <input
                        type="tel"
                        id="guidePhone"
                        name="phone"
                        onChange={() => setGuideFieldErrors(prev => ({ ...prev, phone: undefined }))}
                        aria-describedby={guideFieldErrors.phone ? "guidePhone-error" : undefined}
                        aria-invalid={!!guideFieldErrors.phone}
                        className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-[#0F766E] focus:border-transparent outline-none text-black placeholder:text-[#0F766E] placeholder:font-medium transition-colors ${
                          guideFieldErrors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="PHONE NUMBER (OPTIONAL)"
                      />
                      {guideFieldErrors.phone && (
                        <p id="guidePhone-error" className="text-red-600 text-sm mt-1" role="alert">
                          {guideFieldErrors.phone}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <label htmlFor="guideState" className="block text-sm font-medium text-black mb-2">
                        Are you buying in Georgia? <span className="text-black/70 font-normal">(optional)</span>
                      </label>
                      <select
                        id="guideState"
                        name="state"
                        defaultValue=""
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-white text-black focus:ring-2 focus:ring-[#0F766E] focus:border-transparent outline-none"
                      >
                        <option value="">Choose one</option>
                        <option value="Georgia">Yes</option>
                        <option value="Outside Georgia">No, another state</option>
                      </select>
                    </div>

                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="interests"
                        value="newsletter"
                        className="w-5 h-5 shrink-0 rounded border-gray-300 text-[#0F766E] focus:ring-[#0F766E]"
                      />
                      <span className="text-sm text-black">Send me the newsletter too</span>
                    </label>

                    <SmsConsent id="guideSmsConsent" />

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full bg-[#0B2545] hover:bg-[#152a45] text-white font-semibold py-6 text-lg uppercase tracking-wide disabled:opacity-50 cursor-pointer"
                      disabled={guideFormLoading}
                    >
                      {guideFormLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        'Download for Free'
                      )}
                    </Button>
                  </form>
                )}
                <p className="text-sm text-gray-500 mt-4">
                  By submitting this form, you agree to the <a href="/terms" className="text-[#0F766E] font-medium hover:underline">SMS Policy and Terms</a> and <a href="/privacy" className="text-[#0F766E] font-medium hover:underline">Privacy Policy</a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Mo */}
      <section id="meet-mo" className="scroll-mt-16 py-20 md:py-28 bg-[#F5F5F0]">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 md:gap-16 items-center">
            <Image
              src="/images/mo-phanor-headshot.webp"
              alt="Mo Phanor, Mortgage Decision Coach"
              width={280}
              height={350}
              className="rounded-lg shadow-lg shrink-0"
            />
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-black mb-6">Meet Mo Phanor</h2>
              <div className="space-y-4 text-black/80 text-lg leading-relaxed">
                <p>
                  I&apos;m a loan officer and Accredited Mortgage Professional (AMP), a Mortgage Bankers Association
                  designation, with 13+ years in the mortgage industry. I&apos;m licensed in Georgia, and I speak English
                  and Haitian Creole.
                </p>
                <p>
                  I&apos;ve worked in mortgage servicing, the part of the business that handles loans after closing. Now I
                  help first-time buyers compare their choices and understand them before they sign.
                </p>
                {BOOK_READY && (
                  <p>
                    I wrote{' '}
                    <a href={BOOK_PATH} className="text-[#0F766E] font-semibold underline underline-offset-2">{BOOK.title}</a>{' '}
                    to help buyers spot the biases that shape the homebuying process. Already have it?{' '}
                    <a href={BONUSES_PATH} className="text-[#0F766E] font-semibold underline underline-offset-2">Claim your free reader bonuses</a>.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bias Profile */}
      <section className="py-16 md:py-20 bg-[#0B2545] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center gap-8 md:gap-14">
            <div className="flex-1">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-balance">
                Which thinking traps are you most likely to fall into?
              </h2>
              <p className="text-lg text-white/90 leading-relaxed">
                Answer 10 questions about how you&apos;d handle real homebuying moments. You&apos;ll see which
                of 10 common biases affect you most, with a simple rule for handling each one. It takes about five minutes, and you don&apos;t need to sign up.
              </p>
            </div>
            <Button size="lg" asChild className="shrink-0 bg-white hover:bg-[#E6F2F0] text-[#0B2545] font-semibold px-8 py-6 text-base">
              <a href="/bias-profile">Take the free Bias Profile</a>
            </Button>
          </div>
        </div>
      </section>

      {/* What Matters Most Section */}
      <section className="py-20 md:py-28 bg-[#F5F5F0]">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-6 text-balance">
                What matters most to you?
              </h2>
              <p className="text-lg text-black leading-relaxed max-w-2xl mx-auto">
                The best mortgage is the one that fits your goals. Which of these sounds most like you?
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8" ref={mortgageProgramsAnimation.ref}>
              {/* Lowest Monthly Payment */}
              <div className={`group bg-white rounded-xl overflow-hidden transition-all duration-300 ease-out h-full p-8 border border-[#E8E4DC] hover:border-[#0F766E] hover:shadow-lg hover:-translate-y-1 ${
                mortgageProgramsAnimation.isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}>
                <div className="text-4xl mb-4">💰</div>
                <h3 className="font-heading text-xl font-bold text-black mb-3">
                  Lowest Monthly Payment
                </h3>
                <p className="text-black text-sm leading-relaxed mb-4">
                  For buyers who want budget breathing room. Usually means a 30-year loan. If you have the cash, a larger down payment or paying points can lower the payment further.
                </p>
                <p className="text-black/60 text-sm italic">
                  Trade-offs: more interest over time, and you build ownership in the home more slowly.
                </p>
              </div>

              {/* Lowest Total Cost */}
              <div className={`group bg-white rounded-xl overflow-hidden transition-all duration-300 ease-out h-full p-8 border border-[#E8E4DC] hover:border-[#0F766E] hover:shadow-lg hover:-translate-y-1 ${
                mortgageProgramsAnimation.isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`} style={{ transitionDelay: '100ms' }}>
                <div className="text-4xl mb-4">📊</div>
                <h3 className="font-heading text-xl font-bold text-black mb-3">
                  Lowest Total Cost
                </h3>
                <p className="text-black text-sm leading-relaxed mb-4">
                  For buyers who can afford a higher payment now to pay less interest overall. Usually means a 15- to 20-year loan, 20% or more down, and possibly paying points.
                </p>
                <p className="text-black/60 text-sm italic">
                  Trade-offs: higher monthly payment, more cash needed upfront.
                </p>
              </div>

              {/* Maximum Flexibility */}
              <div className={`group bg-white rounded-xl overflow-hidden transition-all duration-300 ease-out h-full p-8 border border-[#E8E4DC] hover:border-[#0F766E] hover:shadow-lg hover:-translate-y-1 ${
                mortgageProgramsAnimation.isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`} style={{ transitionDelay: '200ms' }}>
                <div className="text-4xl mb-4">🔄</div>
                <h3 className="font-heading text-xl font-bold text-black mb-3">
                  Maximum Flexibility
                </h3>
                <p className="text-black text-sm leading-relaxed mb-4">
                  For buyers who may move, refinance, or pay off early. Usually means a 30-year loan you can pay off early without a fee. An adjustable-rate mortgage (ARM) may also fit if you expect to move within 5–7 years.
                </p>
                <p className="text-black/60 text-sm italic">
                  Trade-offs: your rate may not be the lowest, and an ARM's rate can go up later.
                </p>
              </div>

              {/* More Savings Left Over */}
              <div className={`group bg-white rounded-xl overflow-hidden transition-all duration-300 ease-out h-full p-8 border border-[#E8E4DC] hover:border-[#0F766E] hover:shadow-lg hover:-translate-y-1 ${
                mortgageProgramsAnimation.isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`} style={{ transitionDelay: '300ms' }}>
                <div className="text-4xl mb-4">🛡️</div>
                <h3 className="font-heading text-xl font-bold text-black mb-3">
                  More Savings Left Over
                </h3>
                <p className="text-black text-sm leading-relaxed mb-4">
                  For buyers who want to keep a strong emergency fund. Usually means putting 3–5% down, asking the seller or lender to help with closing costs, and sometimes accepting a slightly higher rate in return.
                </p>
                <p className="text-black/60 text-sm italic">
                  Trade-offs: a higher monthly payment, private mortgage insurance (PMI), and less ownership in the home at the start.
                </p>
              </div>
            </div>

            <div className="mt-14 max-w-3xl mx-auto text-center">
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-black mb-4">What happens on the free call</h3>
              <p className="text-black/70 leading-relaxed mb-6">Not sure which matters most? That&apos;s exactly what these 30 minutes are for.</p>
              <ul className="text-left space-y-4 text-black/80 leading-relaxed mb-8 max-w-2xl mx-auto">
                {[
                  ['We talk about you.', 'Your timeline, your budget and what worries you.'],
                  ['Bring rough numbers.', 'A general idea of your income, savings and monthly debts is enough.'],
                  ['No credit check.', 'You don’t need to have applied for anything.'],
                  ['You leave with a next step.', 'Even if that step is to wait.'],
                ].map(([title, text]) => (
                  <li key={title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#0F766E] shrink-0" aria-hidden="true" />
                    <span>
                      <strong className="text-black">{title}</strong> {text}
                    </span>
                  </li>
                ))}
              </ul>
              <Button size="lg" asChild className="bg-[#1e3a5f] hover:bg-[#152a45] text-white font-semibold px-10 py-6">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">{BOOK_CALL}</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <SiteFooter />
    </div>
  )
}
