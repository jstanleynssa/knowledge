import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: '5-Year IRMAA Window Guide — Thank You',
  robots: { index: false, follow: false },
}

const CREDENTIAL_URL = 'https://arpinstitute.com/credentials/irmaacp'

export default function ThankYouPage() {
  return (
    <>
      <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{
          position: 'fixed', inset: 0,
          backgroundImage: 'url(/assets/course-hero-irmaacp.jpg)',
          backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 0,
        }} />
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(6,14,32,0.75)', zIndex: 1 }} />

        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '48px 24px', maxWidth: 640 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <Image src="/assets/irmaa-badge-icon.png" alt="IRMAACP™" width={80} height={80} style={{ width: 80, height: 80 }} />
          </div>
          <h1 style={{
            fontFamily: 'Merriweather, Georgia, serif',
            fontSize: 'clamp(1.8rem, 4vw, 2.4rem)',
            fontWeight: 700, color: '#fff', margin: '0 0 16px', lineHeight: 1.25,
          }}>
            Your guide is on its way.
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.0625rem', margin: '0 0 12px', lineHeight: 1.65 }}>
            Check your inbox &#8212; The 5-Year IRMAA Window guide is headed to you now.
          </p>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem', margin: '0 0 36px', lineHeight: 1.65 }}>
            While you wait, take a look at the IRMAACP&#x2122; &#8212; the credential that gives you the expertise, the framework, and the credential to own the IRMAA conversation with CPAs and pre-retiree clients.
          </p>
          <a
            href={CREDENTIAL_URL}
            style={{
              display: 'inline-block', padding: '15px 36px',
              background: '#1e5fa8', color: '#fff', borderRadius: 8,
              fontSize: '1rem', fontWeight: 700, textDecoration: 'none', letterSpacing: '0.01em',
            }}
          >
            Explore the IRMAACP&#x2122; credential
          </a>
          <div style={{ marginTop: 48 }}>
            <Image src="/assets/irmaa-logo.png" alt="IRMAACP™" width={120} height={38}
              style={{ height: 36, width: 'auto', filter: 'brightness(0) invert(1)', opacity: 0.8 }} />
          </div>
        </div>
      </div>
      <style>{`body { margin: 0; }`}</style>
    </>
  )
}
