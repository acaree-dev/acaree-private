import { Check } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'
import { Container, SectionLabel } from '@/components/section'

const founderPoints = [
  'Validate your idea with a lean, shippable MVP',
  'Launch with production-ready code that actually works',
  'Scale without rebuilding from scratch',
  'Hire your own team when the time is right — and hand over smoothly',
]

export function Audiences() {
  return (
    <section className="border-t border-border/60 bg-card py-20 sm:py-28">
      <Container className="flex flex-col gap-6">
        {/* For founders */}
        <div className="grid gap-10 rounded-3xl border border-border bg-background p-8 sm:p-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionLabel>For founders</SectionLabel>
            <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              You focus on the vision. We&apos;ll handle the build.
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Non-technical founder? No tech team? No problem. We become your fractional CTO and
              full-stack engineering crew from the very first line of code.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              No overpriced retainers. No ego. Just senior engineering that delivers.
            </p>
            <div className="mt-8">
              <CtaLink href="/contact">Build your MVP</CtaLink>
            </div>
          </div>
          <ul className="flex flex-col justify-center gap-3">
            {founderPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-xl border border-border bg-card px-5 py-4 text-sm"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* For programs */}
        <div className="relative overflow-hidden rounded-3xl border border-border bg-[#000d47] p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-primary/25 blur-3xl"
          />
          <div className="relative max-w-2xl">
            <SectionLabel>For startup programs</SectionLabel>
            <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              De-risk your portfolio. Strengthen your cohorts.
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              You invest in founders. We invest in their tech. Partner with Acaree to give your
              startups a technical foundation that won&apos;t crumble. We evaluate, build, and scale
              — so you can back with confidence.
            </p>
            <div className="mt-8">
              <CtaLink href="/startup-programs">Partner with us</CtaLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
