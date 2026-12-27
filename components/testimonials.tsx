import { Container, SectionLabel } from '@/components/section'

type Testimonial = {
  quote: string
  name: string
  role: string
}

const defaultItems: Testimonial[] = [
  {
    quote:
      'Acaree became our engineering team overnight. We launched our MVP in 60 days.',
    name: 'Dr M. Ferdinands',
    role: 'Co-founder, Carepro (HealthTech)',
  },
  {
    quote:
      'They think like founders, not contractors. Weekly releases, honest trade-offs, and code we could actually build on.',
    name: 'Dr M. Ferdinands',
    role: 'Co-founder, PracticeFlow (HealthTech)',
  },
  {
    quote:
      'Our partnership with Acaree has been invaluable. Their technical expertise gave us a safety net and lowered the risk in our investments and commitments.',
    name: 'TGO Accelerator',
    role: 'Program Director',
  },
]

export function Testimonials({
  label = 'Social proof',
  title = 'Trusted by founders and the programs that back them.',
  items = defaultItems,
}: {
  label?: string
  title?: string
  items?: Testimonial[]
}) {
  return (
    <section className="border-t border-border bg-card py-20 sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <SectionLabel>{label}</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
            {title}
          </h2>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {items.map((item) => (
            <figure key={item.quote} className="flex flex-col border-t border-border pt-6">
              <blockquote className="flex-1 font-display text-xl font-medium leading-snug tracking-tight text-foreground">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <p className="text-sm font-semibold">{item.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
