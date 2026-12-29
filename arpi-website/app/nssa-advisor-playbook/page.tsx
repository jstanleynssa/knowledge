import type { Metadata } from 'next'
import { Suspense } from 'react'
import NSSAPlaybookClient from './NSSAPlaybookClient'

export const metadata: Metadata = {
  title: "Free Download: The Social Security Advisor Playbook",
  description: "How certified advisors use Social Security expertise to win pre-retiree clients, build CPA referral channels, and differentiate their practice. Free guide for financial professionals.",
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://arpinstitute.com/nssa-advisor-playbook' },
  openGraph: {
    title: "Free Download: The Social Security Advisor Playbook",
    description: "Most advisors skip Social Security optimization. That's your opening.",
    images: ['/assets/nssa-badge-icon.png'],
  },
}

export default function NSSAPlaybookPage() {
  return (
    <Suspense>
      <NSSAPlaybookClient />
    </Suspense>
  )
}
