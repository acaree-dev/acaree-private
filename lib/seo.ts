import type { Metadata } from 'next'

// Set NEXT_PUBLIC_SITE_URL in your hosting environment if the live domain changes.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://acaree.co').replace(/\/+$/, '')

export const siteName = 'Acaree'

export const ogImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Acaree — Launch your product in 6–12 weeks',
}

export const defaultDescription =
  'Acaree is an embedded tech partner for early-stage startups. We build, launch, and scale your product — as your fractional CTO and full-stack engineering team.'

export function absoluteUrl(path: string) {
  return path === '/' ? siteUrl : `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName,
      locale: 'en_US',
      url: path,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
