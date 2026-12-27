import type { Metadata } from 'next'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Container } from '@/components/section'
import { ReferralForm } from '@/components/referral/referral-form'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Submit a Referral — Acaree',
  description:
    'Refer a founder to Acaree. We review every referral, reach out with respect, and you get paid when they become a client.',
  path: '/referral/submit',
})

export default function SubmitReferralPage() {
  return (
    <main className="min-h-screen py-20 sm:py-28">
      <Container>
        <div className="max-w-3xl mx-auto">
          <Link 
            href="/referral" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="size-4" />
            Back to referral program
          </Link>
          
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
              Submit a referral
            </h1>
            <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto">
              Know a founder who needs a tech partner? Fill out the form below and we&apos;ll take it
              from there. Every founder referred to us so far is happy with us. If they become a
              client, you get rewarded.
            </p>
          </div>
          
          <ReferralForm />

          <p className="mt-8 text-center text-sm text-muted-foreground">
            We review every referral before we reach out. No hard sells — just a helpful
            conversation. Questions? Email{' '}
            <a
              href="mailto:ak@acaree.co"
              className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
            >
              ak@acaree.co
            </a>
            .
          </p>
        </div>
      </Container>
    </main>
  )
}
