import { CtaLink } from '@/components/cta-link'
import { Container, SectionLabel } from '@/components/section'

export function PageHero({
  label,
  title,
  subtitle,
  ctaLabel,
  ctaHref = '/contact',
}: {
  label: string
  title: string
  subtitle: string
  ctaLabel?: string
  ctaHref?: string
}) {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      {/* Layer 1: Animated grid background */}
      <div className="animated-grid absolute inset-0" style={{ zIndex: 0 }} aria-hidden="true" />

      {/* Layer 2: Pulse orbs */}
      <div
        aria-hidden="true"
        className="orb-pulse pointer-events-none absolute left-1/4 top-[-8rem] size-72 rounded-full bg-primary/30 blur-3xl"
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

      {/* Layer 3: Original glow effect */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-8rem] size-[36rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
        style={{ zIndex: 1 }}
      />

      <Container className="relative py-20 sm:py-28" style={{ zIndex: 2 }}>
        <div className="max-w-3xl">
          <SectionLabel>{label}</SectionLabel>
          <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {subtitle}
          </p>
          {ctaLabel && (
            <div className="mt-8">
              <CtaLink href={ctaHref} size="lg">
                {ctaLabel}
              </CtaLink>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
