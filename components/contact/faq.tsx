'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'What stage startups do you work with?',
    a: 'Pre-seed and seed stage founders who don\u2019t have a technical team yet — but are ready to build.',
  },
  {
    q: 'How much does it cost?',
    a: 'It depends on your scope. We offer fixed-price, monthly retainer, equity, and hybrid models. We\u2019ll give you a transparent quote after a discovery call.',
  },
  {
    q: 'Do you only work with non-technical founders?',
    a: 'Not at all. We work with any founder who needs senior technical partnership — whether that\u2019s building from scratch, scaling, or preparing for investment.',
  },
  {
    q: 'How long does it take to build an MVP?',
    a: 'Typically 6–12 weeks, depending on complexity. We move at startup speed.',
  },
  {
    q: 'What happens after launch?',
    a: 'We stay with you — scaling, adding features, or helping you hire your own team. We\u2019re a long-term partner, not a one-off vendor.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="mx-auto max-w-3xl divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
      {faqs.map((faq, i) => {
        const isOpen = open === i
        return (
          <div key={faq.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-medium text-foreground">{faq.q}</span>
              {isOpen ? (
                <Minus className="size-5 shrink-0 text-primary" />
              ) : (
                <Plus className="size-5 shrink-0 text-muted-foreground" />
              )}
            </button>
            {isOpen && (
              <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
            )}
          </div>
        )
      })}
    </div>
  )
}
