import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { CaseStudiesList } from '@/components/case-studies-list'
import { Container } from '@/components/section'
import { StructuredData } from '@/components/structured-data'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Startup Case Studies: MVPs, Audits & Scaling — Acaree',
  description:
    'Real startup case studies: a telehealth MVP in 60 days, a HIPAA-ready platform in 16 weeks, a Series A due diligence pass, and a 13-startup technical audit that saved $225K+.',
  path: '/case-studies',
})

export default function CaseStudiesIndex() {
  return (
    <main>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/case-studies' },
        ])}
      />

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
