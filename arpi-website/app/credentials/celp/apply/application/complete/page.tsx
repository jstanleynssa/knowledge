import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Application Submitted — CELP®',
  robots: { index: false, follow: false },
}

const GREEN = '#2a6b54'
const GREEN_LIGHT = '#d9ede5'

export default function ApplicationCompletePage() {
  return (
    <>
      <Nav />
      <main style={{ background: '#f8f9fa', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <div style={{ maxWidth: 560, width: '100%', background: '#fff', borderRadius: 10, padding: '48px 40px', textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
          <div style={{ width: 60, height: 60, borderRadius: '50%', background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '1.6rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 16px' }}>
            Application Submitted
          </h1>
          <p style={{ fontSize: '0.95rem', color: 'var(--ink-mid)', lineHeight: 1.75, margin: '0 0 24px' }}>
            Thank you for completing the CELP® Credential Application. Your application is now under review.
          </p>
          <div style={{ background: GREEN_LIGHT, borderRadius: 8, padding: '20px 24px', textAlign: 'left', marginBottom: 32 }}>
            <p style={{ fontSize: '0.88rem', color: GREEN, fontWeight: 600, margin: '0 0 8px' }}>What happens next</p>
            <ul style={{ fontSize: '0.88rem', color: 'var(--ink-mid)', lineHeight: 1.75, margin: 0, paddingLeft: 20 }}>
              <li>Your background check is being processed (typically 3–5 business days)</li>
              <li>Our admissions team will review your assessment and written statements</li>
              <li>You&rsquo;ll receive our decision by email once both are complete</li>
            </ul>
          </div>
          <a
            href="/credentials/celp"
            style={{ display: 'inline-block', padding: '12px 28px', background: GREEN, color: '#fff', borderRadius: 3, fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none' }}
          >
            Return to CELP® Credential Page
          </a>
        </div>
      </main>
      <Footer />
    </>
  )
}
