import { Quote } from 'lucide-react'
import { Container, SectionLabel } from '@/components/section'

type Testimonial = {
  quote: string
  name: string
  role: string
}

const defaultItems: Testimonial[] = [
  {
    quote:
      'Acaree became our engineering team overnight. We shipped an MVP in six weeks and closed our pre-seed on the back of it.',
    name: 'Founder',
    role: 'Early-stage SaaS startup',
  },
  {
    quote:
      'They think like founders, not contractors. Weekly releases, honest trade-offs, and code we could actually build on.',
    name: 'Co-founder',
    role: 'HealthTech startup',
  },
  {
    quote:
      'For our cohort, Acaree is the technical safety net we always wished we had. De-risks every cheque we write.',
    name: 'Program Director',
    role: 'Startup accelerator',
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
    <section className="py-20 sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <SectionLabel>{label}</SectionLabel>
          <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <figure
              key={item.quote}
              className="flex flex-col rounded-2xl border border-border bg-card p-7"
            >
              <Quote className="size-6 text-accent" />
              <blockquote className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-foreground">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-semibold">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
