import { Check, X } from 'lucide-react'
import { Container, SectionLabel } from '@/components/section'

const comparison = [
  {
    row: 'Who you talk to',
    agency: 'A rotating account manager. Your questions go through several people.',
    acaree: 'One senior engineer who works on your product. One point of contact.',
  },
  {
    row: 'How changes work',
    agency: 'They pass through several people, can get lost, and can come back as a new invoice.',
    acaree: 'One shared tracker. Every request is written down and answered in 24 hours. Small changes are free.',
  },
  {
    row: 'When you see the price',
    agency: 'After a long sales process — and the quote keeps changing.',
    acaree: 'One fixed quote before we start. If we missed something, that is on us.',
  },
  {
    row: 'How you see progress',
    agency: 'Monthly reports and slide decks.',
    acaree: 'One shared tracker you can open any time, and working demos as the build moves on. You see the product, not a status update.',
  },
  {
    row: 'Who owns the code',
    agency: 'The agency holds the code and the accounts.',
    acaree: 'You own the code, the accounts, and the data from day one.',
  },
  {
    row: 'What happens after launch',
    agency: 'A new contract for every change.',
    acaree: 'We stay as long as you need us — or hand over cleanly to your own team.',
  },
]

export function AgencyComparison() {
  return (
    <section className="border-b border-border bg-card py-20 sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <SectionLabel>Agency vs Acaree</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
            The difference, side by side.
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            You do not need to guess how we work. Here is the plain version.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-xl border border-border bg-background">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="w-[22%] px-6 py-4">
                  <span className="sr-only">Topic</span>
                </th>
                <th scope="col" className="w-[39%] px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  A typical agency
                </th>
                <th scope="col" className="w-[39%] px-6 py-4 font-display text-lg font-medium text-foreground">
                  Acaree
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((item) => (
                <tr key={item.row} className="border-b border-border last:border-b-0">
                  <th scope="row" className="px-6 py-5 align-top text-sm font-medium text-foreground">
                    {item.row}
                  </th>
                  <td className="px-6 py-5 align-top leading-relaxed text-muted-foreground">
                    <span className="flex items-start gap-2.5">
                      <X className="mt-1 size-3.5 shrink-0 text-muted-foreground/60" aria-hidden="true" />
                      <span>{item.agency}</span>
                    </span>
                  </td>
                  <td className="bg-accent/[0.045] px-6 py-5 align-top leading-relaxed text-foreground">
                    <span className="flex items-start gap-2.5">
                      <Check className="mt-1 size-3.5 shrink-0 text-accent" aria-hidden="true" />
                      <span>{item.acaree}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  )
}
