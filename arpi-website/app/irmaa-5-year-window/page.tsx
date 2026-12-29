import type { Metadata } from 'next'
import { Suspense } from 'react'
import IrmaaWindowClient from './IrmaaWindowClient'

export const metadata: Metadata = {
  title: "Free Download: The 5-Year IRMAA Window — A Financial Advisor's Guide",
  description: "Every client heading toward Medicare has a 5-year planning window. This free guide shows how advisors use IRMAA expertise to find pre-retiree clients, build CPA referrals, and own Medicare-aware planning.",
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://arpinstitute.com/irmaa-5-year-window' },
  openGraph: {
    title: "Free Download: The 5-Year IRMAA Window",
    description: "IRMAA gets you in front of the right clients 5 years before Medicare. Here's how.",
    images: ['/assets/irmaa-badge-icon.png'],
  },
}

export default function IrmaaWindowPage() {
  return (
    <Suspense>
      <IrmaaWindowClient />
    </Suspense>
  )
}
