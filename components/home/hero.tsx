import Image from 'next/image'
import { CtaLink } from '@/components/cta-link'
import { Container, SectionLabel } from '@/components/section'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Layer 1: Animated grid background - furthest back */}
      <div className="animated-grid absolute inset-0" style={{ zIndex: 0 }} aria-hidden="true" />

      {/* Layer 2: Pulse orbs - just above the grid */}
      <div
        aria-hidden="true"
        className="orb-pulse pointer-events-none absolute left-1/4 top-[8rem] size-72 rounded-full bg-primary/30 blur-3xl"
        style={{ zIndex: 1, animationDelay: '0s' }}
      />
      <div
        aria-hidden="true"
        className="orb-pulse pointer-events-none absolute bottom-1/4 right-1/4 size-96 rounded-full bg-accent/20 blur-3xl"
        style={{ zIndex: 1, animationDelay: '-3s' }}
      />
      <div
        aria-hidden="true"
        className="orb-pulse pointer-events-none absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
        style={{ zIndex: 1, animationDelay: '-6s' }}
      />

      {/* Layer 3: Hero abstract image */}
      <Image
        src="/hero-abstract.png"
        alt=""
        fill
        priority
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 object-cover opacity-40"
        style={{ zIndex: 2 }}
      />

      {/* Layer 4: Gradient overlay - above image but below content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background"
        style={{ zIndex: 3 }}
      />

      {/* Layer 5: Content - highest */}
      <Container className="relative py-24 sm:py-32 lg:py-40" style={{ zIndex: 4 }}>
        <div className="max-w-3xl">
          <SectionLabel>Embedded tech partner</SectionLabel>
          <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Your technical co-founder from day one.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            We build, launch, and scale your startup&apos;s tech — without the overhead, without
            the equity dilution, and without the agency games. One flat partnership. One dedicated
            team. One mission: your success.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/contact" size="lg">
              Let&apos;s talk about your build
            </CtaLink>
            <CtaLink href="/services" size="lg" variant="secondary" showArrow={false}>
              Explore our services
            </CtaLink>
          </div>
        </div>

        <dl className="mt-16 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {[
            { value: 'Day 1', label: 'Embedded in your team' },
            { value: 'Weekly', label: 'Production releases' },
            { value: '6–12 wk', label: 'Idea to MVP' },
            { value: '0%', label: 'Forced equity dilution' },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-2xl font-semibold text-accent sm:text-3xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
