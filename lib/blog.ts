import tenQuestionsToAskADevelopmentAgency from '@/content/blog/10-questions-to-ask-a-development-agency'
import howLongDoesItTakeToBuildAnMvp from '@/content/blog/how-long-does-it-take-to-build-an-mvp'
import howMuchDoesAnMvpCost from '@/content/blog/how-much-does-an-mvp-cost'
import howToCheckTheTechOfYourPortfolio from '@/content/blog/how-to-check-the-tech-of-your-portfolio'
import whatTechnicalDueDiligenceChecks from '@/content/blog/what-technical-due-diligence-checks'

export type Block =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean; start?: number }
  | { type: 'callout'; text: string; title?: string }
  | { type: 'quote'; text: string; cite?: string }

export type PostSection = {
  id: string
  heading: string
  body: Block[]
}

export type Post = {
  slug: string
  title: string
  description: string
  category: string
  publishedAt: string // YYYY-MM-DD
  updatedAt?: string // YYYY-MM-DD
  intro: Block[]
  sections: PostSection[]
  cta?: {
    title: string
    body: string
  }
}

// Add new posts here. Keep each post in its own file under content/blog/.
const allPosts: Post[] = [
  howMuchDoesAnMvpCost,
  whatTechnicalDueDiligenceChecks,
  tenQuestionsToAskADevelopmentAgency,
  howToCheckTheTechOfYourPortfolio,
  howLongDoesItTakeToBuildAnMvp,
]

export function getAllPosts() {
  return [...allPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export function getPostBySlug(slug: string) {
  return allPosts.find((post) => post.slug === slug)
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatPostDate(isoDate: string) {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`))
}

export function getReadingMinutes(post: Post) {
  const texts: string[] = []

  const collect = (blocks: Block[]) => {
    for (const block of blocks) {
      if (block.type === 'list') {
        texts.push(...block.items)
      } else {
        texts.push(block.text)
        if (block.type === 'callout' && block.title) texts.push(block.title)
      }
    }
  }

  collect(post.intro)
  for (const section of post.sections) {
    texts.push(section.heading)
    collect(section.body)
  }

  const words = texts
    .join(' ')
    .replace(/\[|\]|\([^)]*\)|\*\*/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length

  return Math.max(1, Math.round(words / 200))
}
