import { Hero } from '@/components/home/hero'
import { Problem } from '@/components/home/problem'
import { Difference } from '@/components/home/difference'
import { Audiences } from '@/components/home/audiences'
import { Testimonials } from '@/components/testimonials'
import { CtaBand } from '@/components/cta-band'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Problem />
      <Difference />
      <Audiences />
      <Testimonials />
      <CtaBand
        title="Ready to build something that lasts?"
        body="Stop overpaying for underwhelming results. Let's talk about your product, your timeline, and your budget — and get you from idea to launch the right way."
        ctaLabel="Book a discovery call"
      />
    </main>
  )
}
