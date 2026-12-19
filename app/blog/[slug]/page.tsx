import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CtaBand } from '@/components/cta-band'
import { SectionLabel, Container } from '@/components/section'
import { StructuredData } from '@/components/structured-data'
import { PostBody } from '@/components/blog/post-body'
import {
  formatPostDate,
  getAllPosts,
  getPostBySlug,
  getReadingMinutes,
} from '@/lib/blog'
import {
  breadcrumbJsonLd,
  ogImage,
  pageMetadata,
  siteName,
  siteUrl,
} from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}

  const title = `${post.title} — Acaree Blog`
  const base = pageMetadata({
    title,
    description: post.description,
    path: `/blog/${post.slug}`,
  })

  return {
    ...base,
    openGraph: {
      type: 'article',
      siteName,
      locale: 'en_US',
      url: `/blog/${post.slug}`,
      title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      images: [ogImage],
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const readingMinutes = getReadingMinutes(post)
  const postUrl = `${siteUrl}/blog/${post.slug}`

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    articleSection: post.category,
    inLanguage: 'en',
    url: postUrl,
    mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
    image: [`${siteUrl}${ogImage.url}`],
    author: { '@type': 'Organization', name: siteName, url: siteUrl },
    publisher: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: siteName,
      logo: { '@type': 'ImageObject', url: `${siteUrl}/Acaree-Transparent.png` },
    },
  }

  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ])

  return (
    <main>
      <StructuredData data={articleJsonLd} />
      <StructuredData data={breadcrumbs} />

      <article>
        <header className="border-b border-border">
          <Container className="py-16 sm:py-24">
            <SectionLabel>{post.category}</SectionLabel>
            <h1 className="mt-7 max-w-4xl font-display text-5xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-6xl">
              {post.title}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {post.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span>
                Published{' '}
                <time dateTime={post.publishedAt} className="text-foreground">
                  {formatPostDate(post.publishedAt)}
                </time>
              </span>
              {post.updatedAt && (
                <span>
                  Updated{' '}
                  <time dateTime={post.updatedAt} className="text-foreground">
                    {formatPostDate(post.updatedAt)}
                  </time>
                </span>
              )}
              <span>{readingMinutes} min read</span>
            </div>
          </Container>
        </header>

        <Container className="py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <nav
                aria-label="Table of contents"
                className="rounded-xl border border-border bg-card p-5 lg:border-0 lg:bg-transparent lg:p-0"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  On this page
                </p>
                <ul className="mt-4 space-y-2 border-l border-border">
                  {post.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="-ml-px block border-l-2 border-transparent py-0.5 pl-4 text-sm leading-snug text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="min-w-0 max-w-2xl">
              <PostBody post={post} />
            </div>
          </div>
        </Container>
      </article>

      <CtaBand
        title={post.cta?.title ?? 'Get one fixed quote before you commit.'}
        body={
          post.cta?.body ??
          'Tell us about your product. We reply within 24 hours and give you a clear, fixed price after a short call.'
        }
        ctaLabel="Get a fixed quote"
      />
    </main>
  )
}
