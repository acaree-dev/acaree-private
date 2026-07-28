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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
      />
      <Container className="relative py-20 sm:py-28">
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
