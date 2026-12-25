import { Container, SectionLabel } from '@/components/section'

const industries = ['HealthTech', 'B2B SaaS', 'PropTech', 'SportsTech', 'EdTech']

const stats = [
  {
    value: '10+',
    label: 'Startups launched',
    source: 'Our client portfolio',
  },
  {
    value: '50+',
    label: 'Startups assessed',
    source: 'Includes 13 in the TGO cohort',
  },
  {
    value: '$5M+',
    label: 'Raised by our clients',
    source: 'Reported by clients after launch',
  },
  {
    value: '92%',
    label: 'Client retention',
    source: '12 of 13 clients in the last 3 years',
  },
]

export function Proof() {
  return (
    <section className="border-y border-border bg-card py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <SectionLabel>Proof</SectionLabel>
            <h2 className="mt-5 font-display text-3xl font-medium tracking-tight sm:text-4xl">
              Real products. In real industries.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Some client names are under NDA. On a call, we show you the work behind them.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {industries.map((industry) => (
              <li key={industry} className="text-sm text-foreground/80">
                {industry}
              </li>
            ))}
          </ul>
        </div>

        <dl className="mt-12 grid grid-cols-2 border-t border-border lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-border py-6 pr-6 sm:border-b-0 sm:border-l sm:pl-6 sm:first:border-l-0 sm:first:pl-0 lg:border-b-0"
            >
              <dt className="font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                {stat.value}
              </dt>
              <dd className="mt-2 text-sm font-medium text-foreground">{stat.label}</dd>
              <dd className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Source: {stat.source}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
