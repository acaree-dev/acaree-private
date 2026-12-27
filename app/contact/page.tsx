import type { Metadata } from 'next'
import { Mail, Link2, CalendarClock } from 'lucide-react'
import { ContactForm } from '@/components/contact/contact-form'
import { Faq } from '@/components/contact/faq'
import { CtaBand } from '@/components/cta-band'
import { Container, SectionLabel } from '@/components/section'
import { StructuredData } from '@/components/structured-data'
import { faqs } from '@/lib/faqs'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Contact Acaree — Get a Fixed Quote for Your MVP',
  description:
    'Tell us about your product, your timeline, and your budget. We\u2019ll get back to you within 24 hours.',
  path: '/contact',
})

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
}

const altContacts = [
  { icon: Mail, label: 'Email', value: 'ak@acaree.co', href: 'mailto:ak@acaree.co' },
  { icon: Link2, label: 'LinkedIn', value: 'Follow along', href: 'https://linkedin.com/company/acaree' },
  { icon: CalendarClock, label: 'Schedule a call', value: 'Book a time', href: 'https://cal.com/acaree' },
]

export default function ContactPage() {
  return (
    <main>
      <StructuredData data={faqJsonLd} />
      <section className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionLabel>Contact us</SectionLabel>
          <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:col-span-7 lg:text-7xl">
              Ready to stop overpaying and start building?
            </h1>
            <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground lg:col-span-5">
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
                <h2 className="font-display text-lg font-semibold">What happens next</h2>
                <ol className="mt-5 space-y-4">
                  {[
                    {
                      step: '01',
                      title: 'We reply within 24 hours',
                      body: 'A real person reads your message, not a bot.',
                    },
                    {
                      step: '02',
                      title: 'A 30-minute call',
                      body: 'We learn about your product, your goals, and your budget.',
                    },
                    {
                      step: '03',
                      title: 'A fixed quote in 3 days',
                      body: 'One price, a timeline, and a list of what is included.',
                    },
                  ].map((item) => (
                    <li key={item.step} className="flex items-start gap-3">
                      <span className="font-display text-sm font-semibold text-accent">
                        {item.step}
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-foreground">
                          {item.title}
                        </span>
                        <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
                          {item.body}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <h2 className="font-display text-lg font-semibold">Prefer another way?</h2>
                <ul className="mt-5 space-y-4">
                  {altContacts.map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        className="flex items-center gap-4 rounded-xl border border-border bg-background px-4 py-3 transition-colors hover:border-foreground/50"
                      >
                        <span className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-card text-foreground">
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
              <div className="rounded-2xl border border-border bg-card p-6">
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
        ctaLabel="Get a fixed quote"
      />
    </main>
  )
}
