import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { CaseStudiesList } from '@/components/case-studies-list'
import { Container } from '@/components/section'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Case Studies — Acaree',
  description:
    'Real products. Real outcomes. See the problem, what we built, and the result for each startup we have worked with.',
  path: '/case-studies',
})

export default function CaseStudiesIndex() {
  return (
    <main>
      <PageHero
        label="Case studies"
        title="The full stories behind our work."
        subtitle="A closer look at how we build, launch, and scale with founders and programs. Filter by industry to find a story like yours."
        ctaLabel="Get a fixed quote"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <CaseStudiesList />
        </Container>
      </section>

      <CtaBand
        title="Want to be our next success story?"
        body="Tell us what you are building. We reply within 24 hours and give you one fixed quote after a short call."
        ctaLabel="Get a fixed quote"
      />
    </main>
  )
}
