import type { Metadata } from 'next'
import { Suspense } from 'react'
import TopTenClient from './TopTenClient'

export const metadata: Metadata = {
  title: 'Free Download: 10 Social Security Mistakes Advisors Make',
  description: 'Get your free guide to the top 10 Social Security mistakes advisors make. Avoid costly errors and strengthen your retirement planning expertise.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://arpinstitute.com/top-10-mistakes' },
  openGraph: {
    title: 'Free Download: 10 Social Security Mistakes Advisors Make',
    description: 'The 10 most costly Social Security mistakes — each built around a real client scenario.',
    images: ['/assets/top-ten-mockup-800.webp'],
  },
}

export default function TopTenPage() {
  return (
    <Suspense>
      <TopTenClient />
    </Suspense>
  )
}
