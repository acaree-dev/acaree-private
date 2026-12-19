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
    <section className="border-b border-border">
      <Container className="py-16 sm:py-24">
        <SectionLabel>{label}</SectionLabel>
        <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:col-span-7 lg:text-7xl">
            {title}
          </h1>
          <div className="lg:col-span-5">
            <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              {subtitle}
            </p>
            {ctaLabel && (
              <div className="mt-7">
                <CtaLink href={ctaHref} size="lg">
                  {ctaLabel}
                </CtaLink>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
