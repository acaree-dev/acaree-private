import { CtaLink } from '@/components/cta-link'
import { Container } from '@/components/section'

export function CtaBand({
  title,
  body,
  ctaLabel,
  ctaHref = '/contact',
}: {
  title: string
  body?: string
  ctaLabel: string
  ctaHref?: string
}) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-secondary px-6 py-14 text-center sm:px-14 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-primary/40 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-secondary-foreground sm:text-4xl">
              {title}
            </h2>
            {body && (
              <p className="mt-4 text-pretty text-base leading-relaxed text-secondary-foreground/80">
                {body}
              </p>
            )}
            <div className="mt-8 flex justify-center">
              <CtaLink href={ctaHref} size="lg" variant="secondary">
                {ctaLabel}
              </CtaLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
