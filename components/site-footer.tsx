import Link from 'next/link'
import { Logo } from '@/components/logo'
import { Container } from '@/components/section'

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'Services', href: '/services' },
      { label: 'About Acaree', href: '/company' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Startup Programs', href: '/startup-programs' },
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Work with us',
    links: [
      { label: 'Referral Program', href: '/referral' },
      { label: 'Contact', href: '/contact' },
      { label: 'Book a call', href: 'https://cal.com/acaree' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Your embedded tech team from day one. We build, launch, and scale your startup&apos;s
              product — as your fractional CTO and full-stack engineering crew.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/80 transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Acaree. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <Link href="https://linkedin.com/company/acaree" className="hover:text-foreground">
              LinkedIn
            </Link>
            <Link href="/referral" className="hover:text-foreground">
              Refer a founder
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}
