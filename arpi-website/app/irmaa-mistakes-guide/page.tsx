import type { Metadata } from 'next'
import { Suspense } from 'react'
import IrmaaGuideClient from './IrmaaGuideClient'

export const metadata: Metadata = {
  title: "Free Download: IRMAA Alert — 7 Mistakes Costing Your Clients Thousands",
  description: "IRMAA surcharges can run $4,000-$12,000 per year per couple. This free guide shows the 7 mistakes that surprise clients and the advisors who weren't watching. For financial professionals.",
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://arpinstitute.com/irmaa-mistakes-guide' },
  openGraph: {
    title: "Free Download: IRMAA Alert — 7 Mistakes Costing Your Clients Thousands",
    description: "Your client's Medicare bill just went up $4,000. Did you see it coming?",
    images: ['/assets/irmaa-badge-icon.png'],
  },
}

export default function IrmaaGuidePage() {
  return (
    <Suspense>
      <IrmaaGuideClient />
    </Suspense>
  )
}
