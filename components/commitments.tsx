import { Clock, Code2, FileSignature, KeyRound, LogOut, UserRound } from 'lucide-react'
import { Container, SectionLabel } from '@/components/section'

const commitments = [
  {
    icon: Clock,
    value: '24 hours',
    title: 'A reply to every request',
    body: 'Every request is written down in one shared tracker and answered within 24 hours. No chasing.',
  },
  {
    icon: Code2,
    value: 'Day 1',
    title: 'Code in your repo',
    body: 'We work in your repository and your accounts from the first day. Nothing is hidden from you.',
  },
  {
    icon: KeyRound,
    value: '100%',
    title: 'You own the code and IP',
    body: 'The code, the accounts, the data, and the intellectual property are yours. We make that clear in writing.',
  },
  {
    icon: LogOut,
    value: '0',
    title: 'Lock-in',
    body: 'If you want to leave, you leave with everything. Code, accounts, and documentation. No exit fee.',
  },
  {
    icon: FileSignature,
    value: '3 days',
    title: 'A fixed quote',
    body: 'After a 30-minute call, you get one fixed price and timeline. It only changes if you ask for new work.',
  },
  {
    icon: UserRound,
    value: '1',
    title: 'Direct contact',
    body: 'One senior engineer who works on your product, not a chain of account managers to get through.',
  },
]

export function Commitments() {
  return (
    <section className="border-y border-border bg-card py-20 sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <SectionLabel>Our commitments</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
            Our promises, with numbers.
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            These are not slogans. They are the rules we work by, and you can hold us to each one.
          </p>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
          {commitments.map((item) => (
            <div key={item.title} className="border-t border-border py-7">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-background text-foreground">
                  <item.icon className="size-4" />
                </span>
                <span className="font-display text-2xl font-medium text-accent">
                  {item.value}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-medium tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
