import { CtaLink } from '@/components/cta-link'
import { Container } from '@/components/section'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.5] [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />
      <Container className="pb-16 pt-16 sm:pb-20 sm:pt-24">
        <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          <span className="h-px w-5 bg-accent" aria-hidden="true" />
          Embedded tech partner
        </p>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <h1 className="font-display text-[3.25rem] font-medium leading-[0.98] tracking-[-0.025em] sm:text-7xl lg:col-span-7 lg:text-[5.5rem]">
            Launch your product in
            <span className="block text-accent">6–12 weeks.</span>
          </h1>

          <div className="flex flex-col justify-end lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              One senior team. One fixed quote. No agency runaround. We build, launch, and scale
              the tech for non-technical founders and the programs that back them. You own
              everything from day one. No forced equity — pay in cash, or mix in equity if you
              want.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink href="/contact" size="lg">
                Get a fixed quote
              </CtaLink>
              <CtaLink href="/pricing" size="lg" variant="secondary" showArrow={false}>
                See starting prices
              </CtaLink>
            </div>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 border-t border-border sm:mt-20 sm:grid-cols-4">
          {[
            { value: 'Day 1', label: 'Code in your repo' },
            { value: '24 h', label: 'Reply to every request' },
            { value: '6–12 wk', label: 'Idea to launch' },
            { value: '$3,000', label: 'MVP starting price' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border-b border-border py-6 pr-6 sm:border-b-0 sm:border-l sm:pl-6 sm:first:border-l-0 sm:first:pl-0"
            >
              <dt className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-1.5 text-sm text-muted-foreground">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
