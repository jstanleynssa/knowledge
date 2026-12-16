import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import CelpEoiForm from '@/components/credentials/CelpEoiForm'

export const metadata = {
  title: 'Apply — CELP® Credential | Advanced Retirement Planning Institute',
  description: 'Begin your CELP® application. Submit your Expression of Interest and application fee to access the formal CELP® Credential Application.',
  robots: { index: true, follow: true },
}

const GREEN = '#2a6b54'
const GREEN_LIGHT = '#d9ede5'

export default function CelpApplyPage() {
  return (
    <>
      <Nav />
      <main style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: 80 }}>
        {/* Header */}
        <div style={{ background: GREEN, color: '#fff', padding: '56px 24px 48px' }}>
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.7, marginBottom: 12 }}>
              CELP® Credential
            </div>
            <h1 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '2rem', fontWeight: 700, margin: '0 0 16px', lineHeight: 1.3 }}>
              Expression of Interest
            </h1>
            <p style={{ fontSize: '1rem', opacity: 0.88, lineHeight: 1.7, margin: 0, maxWidth: 560 }}>
              Complete this form to begin your CELP® application. After submitting, you&rsquo;ll be directed
              to pay the $150 application fee — which is applied toward your tuition if accepted.
            </p>
          </div>
        </div>

        {/* Progress indicator */}
        <div style={{ background: '#fff', borderBottom: '1px solid var(--border)', padding: '16px 24px' }}>
          <div style={{ maxWidth: 680, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem' }}>
            {[
              { n: 1, label: 'Expression of Interest', active: true },
              { n: 2, label: 'Application Fee ($150)', active: false },
              { n: 3, label: 'Credential Application', active: false },
            ].map((step, i) => (
              <div key={step.n} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {i > 0 && <div style={{ width: 24, height: 1, background: 'var(--border)' }} />}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: step.active ? GREEN : 'var(--border)',
                    color: step.active ? '#fff' : 'var(--ink-xlight)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.7rem', fontWeight: 700, flexShrink: 0,
                  }}>{step.n}</div>
                  <span style={{ color: step.active ? 'var(--ink)' : 'var(--ink-xlight)', fontWeight: step.active ? 600 : 400 }}>
                    {step.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div style={{ maxWidth: 680, margin: '48px auto', padding: '0 24px' }}>
          <CelpEoiForm />
        </div>
      </main>
      <Footer />
    </>
  )
}
