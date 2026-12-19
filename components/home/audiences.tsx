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
    <section className="border-y border-border bg-card py-20 sm:py-28">
      <Container className="flex flex-col gap-6">
        {/* For founders */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionLabel>For founders</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              You focus on the vision. We&apos;ll handle the build.
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Non-technical founder? No tech team? No problem. We become your fractional CTO and
              full-stack engineering crew from the very first line of code.
            </p>
            <p className="mt-3 border-l-2 border-border pl-4 text-sm leading-relaxed text-muted-foreground">
              In plain words: a fractional CTO is a senior tech leader who works with you
              part-time. You get the advice without a full-time salary.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              No overpriced contracts. No ego. Just senior engineering that delivers.
            </p>
            <div className="mt-8">
              <CtaLink href="/contact">Get a fixed quote</CtaLink>
            </div>
          </div>
          <ul className="flex flex-col justify-center divide-y divide-border border-y border-border">
            {founderPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 py-4 text-[15px]">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* For programs */}
        <div className="mt-12 overflow-hidden rounded-2xl bg-[#14171c] p-8 text-[#f3efe6] sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9a9da4]">
                <span className="h-px w-5 bg-[#f3efe6]/40" aria-hidden="true" />
                For startup programs
              </span>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                De-risk your portfolio. Strengthen your cohorts.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="leading-relaxed text-[#a8aab0]">
                You invest in founders. We invest in their tech. Partner with Acaree to give your
                startups a technical foundation that won&apos;t crumble. We evaluate, build, and
                scale — so you can back with confidence.
              </p>
              <div className="mt-7">
                <CtaLink
                  href="/startup-programs"
                  variant="secondary"
                  className="border-white/25 text-[#f3efe6] hover:border-white/60 hover:bg-white/10"
                >
                  Partner with us
                </CtaLink>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
