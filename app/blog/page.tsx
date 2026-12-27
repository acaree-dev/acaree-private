import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { Container, SectionLabel } from '@/components/section'
import { StructuredData } from '@/components/structured-data'
import { formatPostDate, getAllPosts, getReadingMinutes } from '@/lib/blog'
import { breadcrumbJsonLd, pageMetadata, siteUrl } from '@/lib/seo'

const blogDescription =
  'Practical guides for non-technical founders and startup programs: MVP cost, choosing a tech partner, and launching your product in plain words.'

export const metadata: Metadata = pageMetadata({
  title: 'Blog: MVP Cost, Tech Partners & Startup Guides — Acaree',
  description: blogDescription,
  path: '/blog',
})

export default function BlogPage() {
  const posts = getAllPosts()

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${siteUrl}/blog#blog`,
    name: 'Acaree Blog',
    description: blogDescription,
    url: `${siteUrl}/blog`,
    publisher: { '@id': `${siteUrl}/#organization` },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.publishedAt,
      url: `${siteUrl}/blog/${post.slug}`,
    })),
  }

  return (
    <main>
      <StructuredData data={blogJsonLd} />
      <StructuredData
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />

      <PageHero
        label="Blog"
        title="Plain answers for founders who build."
        subtitle="Practical guides on cost, tech partners, and launching your product — in plain words for non-technical founders and startup programs."
        ctaLabel="Get a fixed quote"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <SectionLabel>All articles</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
                Guides you can use before you spend.
              </h2>
            </div>
          </div>

          <div className="mt-12 grid gap-x-10 md:grid-cols-2">
            {posts.map((post) => (
              <article key={post.slug} className="border-t border-border">
                <Link href={`/blog/${post.slug}`} className="group flex flex-col py-8">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    <span className="text-accent">{post.category}</span>
                    <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
                    <span>{getReadingMinutes(post)} min read</span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-medium leading-snug tracking-tight group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                    {post.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-accent">
                    Read the article
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Get one fixed quote before you commit."
        body="Tell us about your product. We reply within 24 hours and give you a clear, fixed price after a short call."
        ctaLabel="Get a fixed quote"
      />
    </main>
  )
}
