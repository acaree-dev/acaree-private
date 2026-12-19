import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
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
    <section className="mt-20 bg-[#14171c] text-[#f3efe6] sm:mt-28">
      <Container className="py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] text-balance sm:text-5xl">
              {title}
            </h2>
            {body && (
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-[#a8aab0]">
                {body}
              </p>
            )}
          </div>
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <Link
              href={ctaHref}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#f3efe6] px-6 text-[15px] font-medium text-[#14171c] transition-colors hover:bg-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#14171c]"
            >
              {ctaLabel}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
