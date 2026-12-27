import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container, SectionLabel } from '@/components/section'
import { getAllPosts } from '@/lib/blog'

export function GuidesLinks({
  slugs,
  label = 'Guides',
  title = 'Read before you spend.',
}: {
  slugs: string[]
  label?: string
  title?: string
}) {
  const allPosts = getAllPosts()
  const posts = slugs
    .map((slug) => allPosts.find((post) => post.slug === slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post))

  if (posts.length === 0) return null

  return (
    <section className="border-t border-border py-20 sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <SectionLabel>{label}</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            {title}
          </h2>
        </div>
        <div className="mt-10 grid gap-x-10 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col border-t border-border py-7"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                {post.category}
              </span>
              <h3 className="mt-4 font-display text-2xl font-medium leading-snug tracking-tight group-hover:text-accent">
                {post.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {post.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-accent">
                Read the guide
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
