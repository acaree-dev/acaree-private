import { Hero } from '@/components/home/hero'
import { Problem } from '@/components/home/problem'
import { Difference } from '@/components/home/difference'
import { Audiences } from '@/components/home/audiences'
import { Control } from '@/components/home/control'
import { AgencyComparison } from '@/components/agency-comparison'
import { Commitments } from '@/components/commitments'
import { Proof } from '@/components/proof'
import { HowItWorks } from '@/components/home/how-it-works'
import { CaseStudyPreview } from '@/components/home/case-study-preview'
import { Testimonials } from '@/components/testimonials'
import { CtaBand } from '@/components/cta-band'
import type { Metadata } from 'next'
import { defaultDescription, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Acaree — MVP Development & Fractional CTO for Startups',
  description: defaultDescription,
  path: '/',
})

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Proof />
      <Problem />
      <HowItWorks />
      <Difference />
      <AgencyComparison />
      <Commitments />
      <CaseStudyPreview />
      <Audiences />
      <Control />
      <Testimonials />
      <CtaBand
        title="Ready to build something that lasts?"
        body="Stop overpaying for underwhelming results. Let's talk about your product, your timeline, and your budget — and get you from idea to launch the right way."
        ctaLabel="Get a fixed quote"
      />
    </main>
  )
}
