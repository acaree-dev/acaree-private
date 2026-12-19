import { Container, SectionLabel } from '@/components/section'
import { CtaBand } from '@/components/cta-band'
import { CheckCircle2, Clock, ShieldCheck, TrendingUp, Wrench } from 'lucide-react'
import type { Metadata } from 'next'
import { StructuredData } from '@/components/structured-data'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'StockUp Case Study: Ready for Series A Due Diligence — Acaree',
  description:
    'How Acaree strengthened a B2B SaaS inventory platform before its Series A, passed technical due diligence, and broke zero releases during the rebuild.',
  path: '/case-studies/stockup',
})

export default function StockUpCaseStudy() {
  return (
    <main>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/case-studies' },
          { name: 'StockUp Series A Readiness', path: '/case-studies/stockup' },
        ])}
      />
      <section className="relative overflow-hidden border-b border-border">
        <Container className="py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            <SectionLabel>Case Study</SectionLabel>
            <h1 className="mt-6 text-balance font-display text-5xl font-medium leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              StockUp — Series A ready without breaking a single release
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              How we hardened a B2B inventory platform before its next funding round — without
              pausing the product for a day.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              In plain words: technical due diligence is a check of the code and the tech team,
              made before an investor pays. StockUp needed to pass that check.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { value: 'Passed', label: 'Series A due diligence' },
                { value: '0', label: 'Broken releases' },
                { value: '100%', label: 'Product kept shipping' },
                { value: '1', label: 'Embedded senior team' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card/50 p-4 text-center"
                >
                  <dt className="font-display text-2xl font-semibold text-accent sm:text-3xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionLabel>The Challenge</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              A product built for early users had to carry a real business.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                StockUp is a B2B inventory platform. It had real customers and real daily use. But
                parts of the platform were built for the first version, not for the next stage.
              </p>
              <p>
                Before the next funding round, the team knew investors would look closely at the
                code and the tech. Weak points that were fine at launch would become blocking
                questions.
              </p>
              <p>
                The product could not stop while it was fixed. Customers depend on it every day.
                StockUp needed a senior team to make the base stronger while the product kept
                running.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-card/30 py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>Our Approach</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Fix the base. Keep the product running.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Wrench,
                label: 'Find the weak points',
                desc: 'We reviewed the platform and listed what would not survive growth or an investor review, ordered by risk.',
              },
              {
                icon: TrendingUp,
                label: 'Rebuild in the background',
                desc: 'We replaced the fragile parts step by step, with safe releases each week, so customers never saw a break.',
              },
              {
                icon: ShieldCheck,
                label: 'Prepare the investor answers',
                desc: 'We turned the improved tech into clear answers and documentation the team could show during due diligence.',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center"
              >
                <span className="mb-3 inline-flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <item.icon className="size-5" />
                </span>
                <h3 className="text-sm font-semibold">{item.label}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionLabel>What we did</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Stronger tech, with no lost momentum.
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                'Full review of the platform and its weak points',
                'Rebuilt the fragile parts step by step',
                'Safe, weekly releases during the rebuild',
                'Clear documentation for the investor review',
                'Simpler deployment and recovery setup',
                'A senior team on call for every tech question',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card px-5 py-4 text-sm"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-card/50 py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionLabel>Measurable Impact</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Ready for the next round.
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground">
              <div className="rounded-xl border border-border bg-card p-6">
                <p className="flex items-center gap-3 font-display text-xl font-semibold text-accent">
                  <ShieldCheck className="size-6" />
                  <span>Passed Series A technical due diligence</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  The investor review found no blocking issues. The technical questions had clear,
                  documented answers.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-6">
                <p className="flex items-center gap-3 font-display text-xl font-semibold text-primary">
                  <Clock className="size-6" />
                  <span>Zero broken releases during the rebuild</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Customers kept using the product the whole time. We made the base stronger without
                  stopping the business.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card/40 p-8 text-center sm:p-12">
            <ShieldCheck className="mx-auto size-10 text-muted-foreground" />
            <h3 className="mt-4 font-display text-xl font-semibold">Why it worked</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Most teams wait for the investor check and then rush to fix everything at once. We
              fixed the base in small steps, early, while the product kept running. The result was a
              calmer review and a stronger platform for the next stage.
            </p>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Preparing for an investor review?"
        body="We find the weak points and fix them before the check begins. Tell us about your product."
        ctaLabel="Get a fixed quote"
        ctaHref="/contact"
      />
    </main>
  )
}
