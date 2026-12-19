import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/blog'
import { absoluteUrl } from '@/lib/seo'

type SitemapRoute = {
  path: string
  priority: number
  changeFrequency: 'weekly' | 'monthly' | 'yearly'
  lastModified?: string
}

const routes: SitemapRoute[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/pricing', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/case-studies', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/portfolio', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/company', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/startup-programs', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.7, changeFrequency: 'yearly' },
  { path: '/referral', priority: 0.5, changeFrequency: 'yearly' },
  { path: '/referral/submit', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/case-studies/tgo', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/case-studies/carepro', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/case-studies/practiceflow', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/case-studies/stockup', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/case-studies/pmm', priority: 0.6, changeFrequency: 'yearly' },
]

const postRoutes: SitemapRoute[] = getAllPosts().map((post) => ({
  path: `/blog/${post.slug}`,
  priority: 0.6,
  changeFrequency: 'monthly',
  lastModified: post.updatedAt ?? post.publishedAt,
}))

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [...routes, ...postRoutes].map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: route.lastModified ?? now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
