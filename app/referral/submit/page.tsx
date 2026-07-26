import type { Metadata } from 'next'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Container } from '@/components/section'
import { ReferralForm } from '@/components/referral/referral-form'

export const metadata: Metadata = {
  title: 'Submit a Referral — Acaree',
  description: 'Refer a founder to Acaree and earn rewards.',
}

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
            <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Submit a referral
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Know a founder who needs a tech partner? Fill out the form below and we&apos;ll take it from there. 
              If they become a client, you get rewarded.
            </p>
          </div>
          
          <ReferralForm />
        </div>
      </Container>
    </main>
  )
}
