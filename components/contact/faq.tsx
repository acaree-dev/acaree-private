'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { faqs } from '@/lib/faqs'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="mx-auto max-w-3xl divide-y divide-border border-y border-border">
      {faqs.map((faq, i) => {
        const isOpen = open === i
        return (
          <div key={faq.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-medium text-foreground">{faq.q}</span>
              {isOpen ? (
                <Minus className="size-4 shrink-0 text-accent" />
              ) : (
                <Plus className="size-4 shrink-0 text-muted-foreground" />
              )}
            </button>
            {isOpen && (
              <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
            )}
          </div>
        )
      })}
    </div>
  )
}
