import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import CelpApplicationProcess from '@/components/credentials/CelpApplicationProcess'

export const metadata = {
  title: 'CELP® Application Process — Preview',
  robots: { index: false, follow: false },
}

export default function CelpApplyPreviewPage() {
  return (
    <>
      <Nav />
      <main style={{ background: '#f8fafc', minHeight: '100vh', padding: '64px 24px' }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--green-mid)', marginBottom: 12 }}>
            Preview — Not Live
          </p>
          <h1 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '2rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 16px' }}>
            The CELP® Application Process
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--ink-mid)', lineHeight: 1.7, margin: '0 0 56px', maxWidth: 600 }}>
            Admission to CELP® is selective. The process is designed to be thorough but efficient —
            most applicants complete the formal application in a single sitting.
          </p>
          <CelpApplicationProcess />
        </div>
      </main>
      <Footer />
    </>
  )
}
