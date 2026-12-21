import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import EthicsComplaintForm from '@/components/ethics/EthicsComplaintForm'

export const metadata = {
  title: 'File an Ethics Complaint | ARPI',
  description: 'Submit an ethics complaint against an ARPI designation holder.',
  robots: { index: true, follow: true },
}

const GREEN = '#2a6b54'

export default function EthicsReportPage() {
  return (
    <>
      <Nav />
      <main style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: 80 }}>
        <div style={{ background: GREEN, color: '#fff', padding: '56px 24px 48px' }}>
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.7, marginBottom: 12 }}>
              ARPI Ethics
            </p>
            <h1 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '2rem', fontWeight: 700, margin: '0 0 16px', lineHeight: 1.3 }}>
              File an Ethics Complaint
            </h1>
            <p style={{ fontSize: '0.95rem', opacity: 0.88, lineHeight: 1.7, margin: 0, maxWidth: 560 }}>
              Use this form to report a suspected violation of the{' '}
              <a href="/code-of-ethics" style={{ color: '#fff', textDecoration: 'underline' }}>ARPI Code of Ethics</a>{' '}
              by a current or former ARPI designation holder. See the{' '}
              <a href="/disciplinary-procedures" style={{ color: '#fff', textDecoration: 'underline' }}>Disciplinary Procedures</a>{' '}
              for a full description of the review process.
            </p>
          </div>
        </div>
        <div style={{ maxWidth: 680, margin: '48px auto', padding: '0 24px' }}>
          <EthicsComplaintForm />
        </div>
      </main>
      <Footer />
    </>
  )
}
