import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: '10 Mistakes Advisors Make — Thank You',
  robots: { index: false, follow: false },
}

const PDF_URL = 'https://245841934.fs1.hubspotusercontent-na2.net/hubfs/245841934/NSSA-top-10-mistakes.pdf'

export default function ThankYouPage() {
  return (
    <>
      <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Background */}
        <div style={{
          position: 'fixed', inset: 0,
          backgroundImage: 'url(/assets/top-ten-thankyou-bg.jpg)',
          backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 0,
        }} />
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(8,16,30,0.72)', zIndex: 1 }} />

        {/* Content */}
        <div style={{
          position: 'relative', zIndex: 2,
          textAlign: 'center', padding: '48px 24px', maxWidth: 640,
        }}>
          <h1 style={{
            fontFamily: 'Merriweather, Georgia, serif',
            fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
            fontWeight: 700, color: '#fff', margin: '0 0 16px', lineHeight: 1.25,
          }}>
            Your free guide is ready to download
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.0625rem', margin: '0 0 36px', lineHeight: 1.65 }}>
            Ready to see the top ten mistakes advisors make when it comes to Social Security?
          </p>
          <a
            href={PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              padding: '15px 36px',
              background: '#3d8a6e',
              color: '#fff',
              borderRadius: 8,
              fontSize: '1rem',
              fontWeight: 700,
              textDecoration: 'none',
              letterSpacing: '0.01em',
            }}
          >
            Download your guide now
          </a>
          <div style={{ marginTop: 48 }}>
            <Image
              src="/assets/nssa-logo.png"
              alt="NSSA® — National Social Security Advisors"
              width={120} height={38}
              style={{ height: 36, width: 'auto', filter: 'brightness(0) invert(1)', opacity: 0.8 }}
            />
          </div>
        </div>
      </div>
      <style>{`body { margin: 0; }`}</style>
    </>
  )
}
