'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'

type NavItem = {
  label: string
  href?: string
  children?: { label: string; href: string; description?: string }[]
}

const navItems: NavItem[] = [
  { label: 'Services', href: '/services' },
  {
    label: 'Work',
    children: [
      { label: 'Portfolio', href: '/portfolio', description: 'Startups we have built' },
      { label: 'Case Studies', href: '/case-studies', description: 'The full stories' },
    ],
  },
  { label: 'Blog', href: '/blog' },
  { label: 'Startup Programs', href: '/startup-programs' },
  {
    label: 'Company',
    children: [
      { label: 'About Acaree', href: '/company', description: 'Who we are' },
      { label: 'Pricing', href: '/pricing', description: 'Starting prices' },
    ],
  },
]

function isActive(pathname: string, item: NavItem) {
  if (item.href) return pathname === item.href || pathname.startsWith(`${item.href}/`)
  return item.children?.some((child) => pathname === child.href || pathname.startsWith(`${child.href}/`)) ?? false
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center text-foreground" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const active = isActive(pathname, item)

            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  href={item.href!}
                  className={cn(
                    'relative py-1 text-sm transition-colors',
                    active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-0 h-px w-full bg-foreground"
                    />
                  )}
                </Link>
              )
            }

            return (
              <div key={item.label} className="group relative py-1">
                <button
                  type="button"
                  className={cn(
                    'inline-flex items-center gap-1 text-sm transition-colors',
                    active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                  aria-haspopup="true"
                >
                  {item.label}
                  <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-0 h-px w-full bg-foreground"
                    />
                  )}
                </button>
                <div className="invisible absolute -left-4 top-full pt-4 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="w-64 rounded-xl border border-border bg-popover p-1.5 shadow-[0_12px_40px_-12px_rgba(21,24,29,0.25)]">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={cn(
                          'block rounded-lg px-3 py-2.5 transition-colors',
                          pathname === child.href || pathname.startsWith(`${child.href}/`)
                            ? 'bg-muted'
                            : 'hover:bg-muted/70',
                        )}
                      >
                        <span className="block text-sm font-medium text-foreground">
                          {child.label}
                        </span>
                        {child.description && (
                          <span className="mt-0.5 block text-xs text-muted-foreground">
                            {child.description}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </nav>

        <div className="hidden lg:block">
          <CtaLink href="/contact" size="md" showArrow={false}>
            Get a fixed quote
          </CtaLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-6 py-4">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label} className="pt-1">
                  <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    {item.label}
                  </p>
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'block rounded-lg px-3 py-3 text-sm font-medium transition-colors',
                        pathname === child.href
                          ? 'bg-muted text-foreground'
                          : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href!}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'rounded-lg px-3 py-3 text-sm font-medium transition-colors',
                    pathname === item.href
                      ? 'bg-muted text-foreground'
                      : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
            <div className="pt-3">
              <CtaLink
                href="/contact"
                size="md"
                showArrow={false}
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Get a fixed quote
              </CtaLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
