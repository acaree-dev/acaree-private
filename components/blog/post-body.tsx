import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Block, Post } from '@/lib/blog'

const linkClass =
  'font-medium text-foreground underline decoration-accent/40 decoration-2 underline-offset-4 transition-colors hover:text-accent'

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g)

  return parts.filter(Boolean).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      )
    }

    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const [, label, href] = link
      if (href.startsWith('/')) {
        return (
          <Link key={index} href={href} className={linkClass}>
            {label}
          </Link>
        )
      }
      return (
        <a key={index} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {label}
        </a>
      )
    }

    return <span key={index}>{part}</span>
  })
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === 'paragraph') {
          return <p key={index}>{renderInline(block.text)}</p>
        }

        if (block.type === 'list') {
          if (block.ordered) {
            return (
              <ol key={index} className="space-y-3">
                {block.items.map((item, itemIndex) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-6 shrink-0 font-display text-base font-semibold leading-8 text-accent">
                      {String((block.start ?? 1) + itemIndex).padStart(2, '0')}
                    </span>
                    <span>{renderInline(item)}</span>
                  </li>
                ))}
              </ol>
            )
          }
          return (
            <ul key={index} className="space-y-3">
              {block.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[13px] size-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{renderInline(item)}</span>
                </li>
              ))}
            </ul>
          )
        }

        if (block.type === 'callout') {
          return (
            <aside
              key={index}
              className="rounded-xl border border-border border-l-2 border-l-accent bg-card px-5 py-4 sm:px-6"
            >
              {block.title && (
                <p className="text-sm font-semibold text-foreground">{block.title}</p>
              )}
              <p className={`text-[15px] leading-7 text-muted-foreground ${block.title ? 'mt-1.5' : ''}`}>
                {renderInline(block.text)}
              </p>
            </aside>
          )
        }

        return (
          <blockquote
            key={index}
            className="border-l-2 border-accent pl-5 font-display text-xl font-medium leading-snug tracking-tight text-foreground"
          >
            “{block.text}”
            {block.cite && (
              <footer className="mt-2 font-sans text-sm font-normal text-muted-foreground">
                — {block.cite}
              </footer>
            )}
          </blockquote>
        )
      })}
    </>
  )
}

function ArticleText({ children }: { children: ReactNode }) {
  return <div className="space-y-5 text-[17px] leading-8 text-foreground/85">{children}</div>
}

export function PostBody({ post }: { post: Post }) {
  return (
    <div>
      <ArticleText>
        <Blocks blocks={post.intro} />
      </ArticleText>

      {post.sections.map((section) => (
        <section key={section.id} className="mt-10 border-t border-border pt-7 first:mt-10">
          <h2
            id={section.id}
            className="scroll-mt-24 font-display text-[1.75rem] font-medium leading-tight tracking-tight sm:text-[2rem]"
          >
            {section.heading}
          </h2>
          <div className="mt-4">
            <ArticleText>
              <Blocks blocks={section.body} />
            </ArticleText>
          </div>
        </section>
      ))}
    </div>
  )
}
