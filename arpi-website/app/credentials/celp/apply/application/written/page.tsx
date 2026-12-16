import { redirect } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getApplicationId } from '@/lib/celp-auth'
import CelpWrittenForm from '@/components/credentials/application/CelpWrittenForm'

export const dynamic = 'force-dynamic'
export const metadata = {
  title: 'CELP® Application — Part 2: Written Statements',
  robots: { index: false, follow: false },
}

const GREEN = '#2a6b54'

export default async function ApplicationWrittenPage() {
  const applicationId = await getApplicationId()
  if (!applicationId) redirect('/credentials/celp/apply')

  return (
    <>
      <Nav />
      <main style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: 80 }}>
        <div style={{ background: GREEN, color: '#fff', padding: '48px 24px 40px' }}>
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.7, marginBottom: 10 }}>
              CELP® Credential Application — Step 2 of 3
            </div>
            <h1 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '1.75rem', fontWeight: 700, margin: '0 0 12px' }}>
              Written Statements
            </h1>
            <p style={{ fontSize: '0.95rem', opacity: 0.88, lineHeight: 1.7, margin: 0 }}>
              Answer both questions in your own words — 100 to 200 words each. You may write your response
              or record a short audio or video instead. Takes about 20–25 minutes.
            </p>
          </div>
        </div>
        <div style={{ maxWidth: 680, margin: '48px auto', padding: '0 24px' }}>
          <CelpWrittenForm />
        </div>
      </main>
      <Footer />
    </>
  )
}
