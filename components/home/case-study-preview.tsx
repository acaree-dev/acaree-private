import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container, SectionLabel } from '@/components/section'

const studies = [
  {
    slug: 'tgo',
    tag: 'Startup programs',
    stat: '$225K+ saved',
    title: 'TGO — Technical audit of 13 startups',
    summary:
      'We found critical red flags before the deals closed, saved over $225,000 in potential losses, and rebuilt 7 startups from the ground up.',
  },
  {
    slug: 'carepro',
    tag: 'HealthTech',
    stat: '32K+ patients',
    title: 'Carepro — Telehealth MVP in 60 days',
    summary:
      'A clinician founder with no engineering team. We built the platform, launched V1 in 60 days, and kept improving it without downtime.',
  },
  {
    slug: 'practiceflow',
    tag: 'HealthTech',
    stat: '800+ users',
    title: 'PracticeFlow — HIPAA-ready MVP in 16 weeks',
    summary:
      'A compliant health platform built with security from the first line of code — launched fast, with zero compliance rework.',
  },
]

export function CaseStudyPreview() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <SectionLabel>Case studies</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
              See how we work, in detail.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Each story shows the problem, what we built, and the result.
            </p>
          </div>
          <Link
            href="/case-studies"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-foreground hover:text-accent"
          >
            See all case studies
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid border-t border-border md:grid-cols-3">
          {studies.map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="group flex flex-col border-b border-border py-7 transition-colors md:border-b-0 md:border-l md:border-border md:px-7 md:first:border-l-0 md:first:pl-0 md:last:pr-0 [&:not(:last-child)]:md:border-b-0"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {study.tag}
                </span>
                <span className="font-display text-base font-medium text-accent">{study.stat}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium leading-snug tracking-tight group-hover:text-accent">
                {study.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {study.summary}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                Read the full story
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
