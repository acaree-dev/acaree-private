import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Newsreader } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { StructuredData } from '@/components/structured-data'
import { defaultDescription, ogImage, siteName, siteUrl } from '@/lib/seo'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const homeTitle = 'Acaree — MVP Development & Fractional CTO for Startups'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: homeTitle,
  description: defaultDescription,
  applicationName: siteName,
  openGraph: {
    type: 'website',
    siteName,
    locale: 'en_US',
    url: '/',
    title: homeTitle,
    description: defaultDescription,
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: homeTitle,
    description: defaultDescription,
    images: [ogImage.url],
  },
  icons: {
    icon: [
      { url: '/Acaree-Transparent.png', sizes: 'any', type: 'image/png' },
    ],
    apple: [
      { url: '/Acaree-Transparent.png', sizes: '180x180', type: 'image/png' },
    ],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5f2eb',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable} bg-background`}>
      <body className="font-sans antialiased">
        <StructuredData
          data={{
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': `${siteUrl}/#organization`,
                name: siteName,
                url: siteUrl,
                logo: `${siteUrl}/Acaree-Transparent.png`,
                description: defaultDescription,
                email: 'ak@acaree.co',
                contactPoint: {
                  '@type': 'ContactPoint',
                  contactType: 'sales',
                  email: 'ak@acaree.co',
                  url: `${siteUrl}/contact`,
                },
                sameAs: ['https://linkedin.com/company/acaree'],
              },
              {
                '@type': 'WebSite',
                '@id': `${siteUrl}/#website`,
                name: siteName,
                url: siteUrl,
                inLanguage: 'en',
                publisher: { '@id': `${siteUrl}/#organization` },
              },
            ],
          }}
        />
        <SiteHeader />
        {children}
        <SiteFooter />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
