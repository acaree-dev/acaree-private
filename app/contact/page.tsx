import type { Metadata } from 'next'
import { Mail, Link2, CalendarClock } from 'lucide-react'
import { ContactForm } from '@/components/contact/contact-form'
import { Faq } from '@/components/contact/faq'
import { CtaBand } from '@/components/cta-band'
import { Container, SectionLabel } from '@/components/section'

export const metadata: Metadata = {
  title: "Let's Build Something Great — Contact Acaree",
  description:
    'Tell us about your product, your timeline, and your budget. We\u2019ll get back to you within 24 hours.',
}

const altContacts = [
  { icon: Mail, label: 'Email', value: 'ak@acaree.co', href: 'mailto:ak@acaree.co' },
  { icon: Link2, label: 'LinkedIn', value: 'Follow along', href: 'https://linkedin.com/company/acaree' },
  { icon: CalendarClock, label: 'Schedule a call', value: 'Book a time', href: 'https://cal.com/acaree' },
]

export default function ContactPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
        />
        <Container className="relative py-20 sm:py-24">
          <div className="max-w-3xl">
            <SectionLabel>Contact us</SectionLabel>
            <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Ready to stop overpaying and start building?
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Tell us about your product, your timeline, and your budget. We&apos;ll get back to you
              within 24 hours.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <ContactForm />

            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-border bg-card p-6">
                <h2 className="font-display text-lg font-semibold">Prefer another way?</h2>
                <ul className="mt-5 space-y-4">
                  {altContacts.map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        className="flex items-center gap-4 rounded-xl border border-border bg-background px-4 py-3 transition-colors hover:border-primary"
                      >
                        <span className="inline-flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                          <c.icon className="size-5" />
                        </span>
                        <span>
                          <span className="block text-xs uppercase tracking-wide text-muted-foreground">
                            {c.label}
                          </span>
                          <span className="block text-sm font-medium text-foreground">
                            {c.value}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-secondary/30 p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  No pressure. No sales pitch. Just a conversation about your product and how we can
                  help.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border/60 bg-card py-20 sm:py-28">
        <Container>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <div className="flex justify-center">
              <SectionLabel>FAQ</SectionLabel>
            </div>
            <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Questions founders ask us.
            </h2>
          </div>
          <Faq />
        </Container>
      </section>

      <CtaBand
        title="Let's talk."
        body="No pressure. No sales pitch. Just a conversation about your product and how we can help."
        ctaLabel="Book a discovery call"
      />
    </main>
  )
}
