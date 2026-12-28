'use client'

import { Button } from '@/components/ui/button'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { BOOK_CALL, BOOKING_URL, HOW_MO_IS_PAID } from '@/lib/site'
import { Calendar, Download, BookOpen } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export default function FAQPage() {
  const faqSections = [
    {
      title: "Getting Started",
      faqs: [
        {
          id: "down-payment",
          question: "How much do I need for a down payment?",
          answer: (
            <p>Often less than 20%. The minimum depends on the loan type and on whether you qualify, and some loans allow a low or no down payment. A smaller down payment can mean mortgage insurance and a higher monthly payment, so we compare a few amounts side by side, including what you'd have left in savings.</p>
          )
        },
        {
          id: "credit",
          question: "What credit score do I need, and will the call affect my credit?",
          answer: (
            <p>The free call doesn't involve a credit check. If you decide to apply, a lender will check your credit. The score you need depends on the loan type and the lender, and it's one part of the picture along with your income, debts and savings. If you're not there yet, we can talk about what to work on first.</p>
          )
        },
        {
          id: "timing",
          question: "How long does buying a home take?",
          answer: (
            <p>It varies. House hunting can take weeks or months. Once your offer is accepted, closing often takes about 30 to 60 days, depending on the loan, the appraisal and how quickly documents come in. Starting the conversation early gives you time to prepare.</p>
          )
        }
      ]
    },
    {
      title: "About Decision-Making",
      faqs: [
        {
          id: "right-decision",
          question: "How do I know if I'm making the right decision?",
          answer: (
            <div className="space-y-4">
              <p>You can't know for certain, and that's okay. Rates might drop, you might move, and life happens. But you can make a careful decision by:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Knowing what matters most to you: monthly payment, total cost, savings or flexibility</li>
                <li>Seeing the trade-offs, such as a lower payment now that often costs more over time</li>
                <li>Checking for thinking traps, such as judging everything against the first rate you saw</li>
                <li>Setting limits first, such as a maximum payment and a minimum amount of savings</li>
              </ul>
              <p>The right decision isn't about predicting the future. It's about choosing on purpose, based on your priorities and how much risk you're comfortable with.</p>
            </div>
          )
        },
        {
          id: "pay-points",
          question: "Should I pay points to buy down my rate?",
          answer: (
            <div className="space-y-4">
              <p>Points are an upfront fee you pay for a lower rate. Whether they're worth it depends on how long you keep the loan and how much savings you'd have left.</p>
              <p><strong>The math:</strong> Suppose you pay $8,000 in points to save $65 a month. It takes about 123 months, a little over 10 years, for the savings to cover the cost. If you move or refinance in 5 to 7 years, you lose money.</p>
              <p><strong>The thinking trap:</strong> Present bias makes a lower payment today feel better, even when it costs more in the long run.</p>
              <p><strong>How we decide:</strong> I show you when the monthly savings would cover the cost of the points, your total cost with and without them after 1, 5 and 10 years, and the savings you'd have left. Then you choose.</p>
            </div>
          )
        },
        {
          id: "cognitive-biases",
          question: "How do I avoid cognitive biases when choosing a mortgage?",
          answer: (
            <div className="space-y-4">
              <p>Cognitive biases are mental shortcuts everyone uses. You can't avoid them completely, but you can learn to notice them. Here are seven to watch for:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong>Anchoring:</strong> You judge every rate against the first one you see</li>
                <li><strong>Present bias:</strong> You focus on the monthly payment and overlook the total cost</li>
                <li><strong>Choice overload:</strong> Too many options make it hard to choose well, or at all</li>
                <li><strong>Loss aversion:</strong> Fear of losing a home or a rate pushes you to rush</li>
                <li><strong>Status quo bias:</strong> You go with what everyone does, such as a 30-year fixed loan with 20% down, without comparing</li>
                <li><strong>Sunk cost fallacy:</strong> You stick with a pre-approval only because you've already started</li>
                <li><strong>Recency bias:</strong> The latest rate news pushes you into a rushed decision</li>
              </ul>
              <p><strong>What helps:</strong> Set your priorities first, compare options side by side, and check for these traps before you choose.</p>
            </div>
          )
        },
        {
          id: "overthinking",
          question: "What if I'm overthinking this?",
          answer: (
            <div className="space-y-4">
              <p>There's overthinking, and then there's thinking clearly.</p>
              <p><strong>Overthinking</strong> is comparing 12 lenders over a 0.05% difference in rate, worrying about every detail for weeks, or trying to time the market perfectly.</p>
              <p><strong>Thinking clearly</strong> is understanding four trade-offs (payment, total cost, savings and flexibility), checking for thinking traps, and making a choice you can explain.</p>
              <p>Most first-time buyers aren't overthinking. They have a lot of information and no simple way to sort it. That's what decision coaching is for.</p>
            </div>
          )
        }
      ]
    },
    {
      title: "About Money & Trade-Offs",
      faqs: [
        {
          id: "afford",
          question: "How much house can I actually afford?",
          answer: (
            <div className="space-y-4">
              <p>A pre-approval tells you how much you may be able to borrow. I help you work out how much you're comfortable borrowing.</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong>What you may be approved for:</strong> the most a lender will allow, based largely on your debts compared with your income</li>
                <li><strong>What's comfortable for you:</strong> a payment you can manage, with savings for emergencies and room for life changes</li>
              </ul>
              <p>Three questions help you find that number:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong>Income test:</strong> Could you still make this payment if your income dropped 20%?</li>
                <li><strong>Savings test:</strong> Would you have 6 to 12 months of expenses saved after closing?</li>
                <li><strong>Lifestyle test:</strong> Does this payment leave room for travel, savings and the rest of your life?</li>
              </ul>
              <p>It's easy to stretch too far. That's not because you're careless. It's because the pre-approval amount becomes the number you measure everything against.</p>
            </div>
          )
        },
        {
          id: "payment-vs-cost",
          question: "Should I aim for the lowest monthly payment or the lowest total cost?",
          answer: (
            <div className="space-y-4">
              <p>It depends on your priorities, but look at both before you decide.</p>
              <p><strong>For the lowest monthly payment:</strong> a 30-year term, plus a larger down payment or points if you have the cash. The trade-off is that you usually pay more interest over the life of the loan.</p>
              <p><strong>For the lowest total cost:</strong> a 15- to 20-year term, a larger down payment and possibly points. The trade-off is a higher monthly payment and less cash on hand.</p>
              <p>Many people never choose. They go with whatever the lender shows them first, which is anchoring at work.</p>
              <p>I show you 2–3 options, from lowest payment to lowest total cost, and you choose what matters most to you.</p>
            </div>
          )
        },
        {
          id: "cash-vs-pmi",
          question: "Should I keep cash for emergencies or put more down to avoid PMI?",
          answer: (
            <div className="space-y-4">
              <p>It's a choice between keeping more savings and paying less each month. PMI is private mortgage insurance, usually required on conventional loans with less than 20% down.</p>
              <p><strong>Putting 20% or more down</strong> avoids PMI, which might cost $150 to $300 a month, and lowers your payment. But it uses up savings you may need for emergencies, repairs or furniture.</p>
              <p><strong>Putting less down</strong> keeps more of your savings available. But you pay PMI for a while, and more interest overall.</p>
              <p><strong>The thinking trap:</strong> PMI can feel like throwing money away, even when emptying your savings is the bigger risk.</p>
              <p><strong>How to compare:</strong> Compare what PMI would cost while you have it with the savings you'd have left after closing. PMI can usually be removed once you owe about 80% of the home's original value.</p>
              <p>For many first-time buyers, a smaller down payment with healthy savings is safer than 20% down with little left in the bank.</p>
            </div>
          )
        }
      ]
    },
    {
      title: "About The Process",
      faqs: [
        {
          id: "decision-checkup",
          question: "How does decision coaching work?",
          answer: (
            <div className="space-y-4">
              <p>It's a four-step process to help you choose a mortgage with confidence:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong>Step 1:</strong> Decide what matters most to you: monthly payment, total cost, savings left over or future options</li>
                <li><strong>Step 2:</strong> Compare 2–3 mortgage options, with every cost shown</li>
                <li><strong>Step 3:</strong> Check for thinking traps and set your limits</li>
                <li><strong>Step 4:</strong> Get my recommendation and the reasons behind it, and then you decide</li>
              </ul>
            </div>
          )
        },
        {
          id: "after-decision",
          question: "What happens after I choose a mortgage?",
          answer: (
            <div className="space-y-4">
              <p>I stay with you through closing:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong>Pre-approval:</strong> You apply on Loan Factory's website and share your documents</li>
                <li><strong>House hunting:</strong> We update your options with the real numbers for a home you like</li>
                <li><strong>Under contract:</strong> You decide when to lock your rate, the home is appraised and the lender reviews your file</li>
                <li><strong>Closing:</strong> We compare your final numbers with the option you chose before you sign</li>
              </ul>
            </div>
          )
        },
        ...(HOW_MO_IS_PAID
          ? [{ id: "how-paid", question: "How do you get paid?", answer: <p>{HOW_MO_IS_PAID}</p> }]
          : []),
        {
          id: "know-what-i-want",
          question: "Do I have to know what I want before we talk?",
          answer: (
            <div className="space-y-4">
              <p>Not at all. Many first-time buyers feel overwhelmed and don't know where to start. That's what the free 30-minute call is for. We'll talk about what's worrying you, what matters most to you and what to do next. There's no pressure and no obligation.</p>
            </div>
          )
        },
        {
          id: "disagree",
          question: "What if I disagree with your recommendation?",
          answer: (
            <div className="space-y-4">
              <p>That's completely fine, and it's healthy.</p>
              <p>My job is to show you clear options, point out thinking traps, and explain what I recommend and why. Your job is to decide what fits your priorities and how much risk you're comfortable with.</p>
              <p>If you disagree, we'll talk it through and you can choose differently. The decision is always yours.</p>
            </div>
          )
        }
      ]
    },
    {
      title: "About Your Specific Situation",
      faqs: [
        {
          id: "complicated-situation",
          question: "What if my income, credit or situation is complicated?",
          answer: (
            <div className="space-y-4">
              <p>Decision coaching can be especially useful when qualifying is less straightforward. It can help you:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Understand what a lender will look at in your application</li>
                <li>Talk through what could make approval harder before you apply</li>
                <li>Learn which loan programs may fit your situation</li>
                <li>Avoid spending time on options that are unlikely to work</li>
              </ul>
              <p>I'll be honest with you early on, even if the answer is that you're not ready yet.</p>
            </div>
          )
        },
        {
          id: "have-preapproval",
          question: "I already have a pre-approval from my bank. Should I still talk to you?",
          answer: (
            <div className="space-y-4">
              <p>Maybe. It depends on whether you want to see other options. Ask yourself:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Did your bank show you more than one option?</li>
                <li>Do you understand the trade-offs between payment, total cost and flexibility?</li>
                <li>Did they explain how points, loan length and down payment affect your total cost?</li>
                <li>Are you confident this loan is the best fit for your goals?</li>
              </ul>
              <p><strong>If yes to all four:</strong> You're probably fine.</p>
              <p><strong>If no to any:</strong> A free 30-minute call may show you other options, or confirm that your bank's loan is the right choice.</p>
              <p>You're under no obligation to switch.</p>
            </div>
          )
        }
      ]
    }
  ]

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <SiteNav />

      {/* FAQ Hero */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-[#1e3a5f] to-[#0F766E] pt-24 md:pt-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 text-balance">
              The Questions Anxious First-Time Buyers Actually Ask
            </h1>
            <p className="text-lg md:text-xl text-white/90 font-medium mb-2">
              And Honest Answers
            </p>
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-3xl mx-auto">
              Answers to common questions about buying your first home, choosing a mortgage and working with me.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-16">
            {faqSections.map((section, sectionIndex) => (
              <div key={sectionIndex}>
                {/* Section Header */}
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-black mb-8 pb-4 border-b-2 border-[#0F766E]">
                  {section.title}
                </h2>
                
                <Accordion type="single" collapsible className="space-y-4">
                  {section.faqs.map((faq) => (
                    <AccordionItem 
                      key={faq.id} 
                      value={faq.id}
                      className="border border-border rounded-lg px-6 bg-[#F5F5F0] data-[state=open]:bg-white data-[state=open]:shadow-md transition-all duration-300"
                    >
                      <AccordionTrigger className="py-5 text-left hover:no-underline [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-[#0F766E]">
                        <span className="font-heading text-lg md:text-xl font-bold text-black pr-4">
                          {faq.question}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-black/70 leading-relaxed text-base pb-6">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}

            {/* Still Have Questions - 3 Column CTA */}
            <div className="pt-8">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-black mb-8 pb-4 border-b-2 border-[#0F766E]">
                Still Have Questions?
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                {/* Book a Call */}
                <div className="bg-[#F5F5F0] rounded-xl p-6 text-center border border-border hover:border-[#0F766E] hover:shadow-lg transition-all duration-300 flex flex-col">
                  <div className="w-12 h-12 bg-[#0F766E] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-black mb-3">
                    Book a Free 30-Minute Call
                  </h3>
                  <p className="text-black/70 text-sm leading-relaxed mb-6 flex-1">
                    We'll discuss your situation and see if decision coaching is right for you.
                  </p>
                  <Button asChild className="w-full bg-[#1e3a5f] hover:bg-[#152a45] text-white mt-auto">
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                      {BOOK_CALL}
                    </a>
                  </Button>
                </div>

                {/* Download Guide */}
                <div className="bg-[#F5F5F0] rounded-xl p-6 text-center border border-border hover:border-[#0F766E] hover:shadow-lg transition-all duration-300 flex flex-col">
                  <div className="w-12 h-12 bg-[#0F766E] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Download className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-black mb-3">
                    Download the Buyer's Bias Guide
                  </h3>
                  <p className="text-black/70 text-sm leading-relaxed mb-6 flex-1">
                    7 thinking traps that can cost first-time buyers thousands, and how to spot them.
                  </p>
                  <Button asChild className="w-full bg-[#1e3a5f] hover:bg-[#152a45] text-white mt-auto">
                    <a href="/#free-guide">
                      Get the Free Guide
                    </a>
                  </Button>
                </div>

                {/* Browse Articles */}
                <div className="bg-[#F5F5F0] rounded-xl p-6 text-center border border-border hover:border-[#0F766E] hover:shadow-lg transition-all duration-300 flex flex-col">
                  <div className="w-12 h-12 bg-[#0F766E] rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-black mb-3">
                    Browse Articles
                  </h3>
                  <p className="text-black/70 text-sm leading-relaxed mb-6 flex-1">
                    Read plain-language articles at your own pace.
                  </p>
                  <Button asChild className="w-full bg-[#1e3a5f] hover:bg-[#152a45] text-white mt-auto">
                    <a href="/articles">
                      Visit the Blog
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
