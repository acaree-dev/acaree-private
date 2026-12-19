'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const studies = [
  {
    slug: 'tgo',
    tag: 'Startup programs',
    title: 'TGO — Technical Due Diligence & Portfolio Strengthening',
    summary:
      'How we audited 13 startups, saved $225K+ in potential losses, and rebuilt 7 of them from the ground up.',
    stat: '$225K+ saved',
    stats: [
      { value: '13', label: 'Startups audited' },
      { value: '7', label: 'Startups rebuilt' },
      { value: '$225K+', label: 'Investor capital saved' },
    ],
  },
  {
    slug: 'carepro',
    tag: 'HealthTech',
    title: 'Carepro — From pandemic urgency to 32,000+ patients served',
    summary:
      'A telehealth platform connecting doctors and patients, launched in 60 days and serving 32K+ users.',
    stat: '32K+ users',
    stats: [
      { value: '60 days', label: 'MVP V1 launched' },
      { value: '32K+', label: 'Users served' },
      { value: '0', label: 'Downtime during upgrades' },
    ],
  },
  {
    slug: 'practiceflow',
    tag: 'HealthTech',
    title: 'PracticeFlow — HIPAA-ready MVP in 16 weeks',
    summary:
      'A compliant, full-stack health platform launched to 800+ users without cutting corners on security.',
    stat: '800+ users',
    stats: [
      { value: '16 weeks', label: 'MVP launched' },
      { value: '800+', label: 'Users at launch' },
      { value: '0', label: 'Compliance rework' },
    ],
  },
  {
    slug: 'stockup',
    tag: 'B2B SaaS',
    title: 'StockUp — Series A ready without breaking a single release',
    summary:
      'An inventory platform needed a stronger base before its next round. We fixed the weak points while the product kept shipping.',
    stat: 'Due diligence passed',
    stats: [
      { value: 'Passed', label: 'Series A technical due diligence' },
      { value: '0', label: 'Broken releases during rebuild' },
      { value: '1', label: 'Embedded senior team' },
    ],
  },
  {
    slug: 'pmm',
    tag: 'PropTech',
    title: 'PMM — A local government contract, with no in-house tech team',
    summary:
      'We built a property management platform for a first-time PropTech founder and guided the tech as fractional CTO.',
    stat: 'Government contract won',
    stats: [
      { value: '1', label: 'Local government contract won' },
      { value: '2-in-1', label: 'Build + fractional CTO' },
      { value: '0', label: 'In-house engineers needed' },
    ],
  },
]

const filters = ['All', 'HealthTech', 'B2B SaaS', 'PropTech', 'Startup programs']

export function CaseStudiesList() {
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? studies : studies.filter((study) => study.tag === active)

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter case studies by industry">
        {filters.map((filter) => {
          const isActive = active === filter
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              aria-pressed={isActive}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                isActive
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-transparent text-muted-foreground hover:border-foreground/50 hover:text-foreground',
              )}
            >
              {filter}
            </button>
          )
        })}
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-0 md:grid-cols-2">
        {visible.map((study) => (
          <Link
            key={study.slug}
            href={`/case-studies/${study.slug}`}
            className="group flex flex-col border-t border-border py-7"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {study.tag}
              </span>
              <span className="font-display text-base font-medium text-accent">{study.stat}</span>
            </div>
            <h2 className="mt-4 font-display text-2xl font-medium leading-snug tracking-tight group-hover:text-accent">
              {study.title}
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {study.summary}
            </p>

            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-5">
              {study.stats.map((item) => (
                <div key={item.label}>
                  <dt className="font-display text-lg font-medium">{item.value}</dt>
                  <dd className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-accent">
              Read the full story
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
