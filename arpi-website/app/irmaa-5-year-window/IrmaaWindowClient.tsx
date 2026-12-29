'use client'

import { useState, useEffect, useRef } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Image from 'next/image'

const inputStyle: React.CSSProperties = {
  display: 'block', width: '100%', padding: '11px 14px', marginBottom: 10,
  border: '1.5px solid #e5e7eb', borderRadius: 8, fontSize: '0.95rem',
  fontFamily: 'inherit', boxSizing: 'border-box',
}
const btnStyle: React.CSSProperties = {
  display: 'block', width: '100%', padding: '14px', marginTop: 4,
  background: '#1e5fa8', color: '#fff', border: 'none', borderRadius: 8,
  fontSize: '1rem', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
  letterSpacing: '0.01em',
}
const overlayStyle: React.CSSProperties = {
  position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.78)', zIndex: 1000,
  display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
}
const modalStyle: React.CSSProperties = {
  background: '#fff', borderRadius: 16, padding: '36px 32px 32px',
  maxWidth: 500, width: '100%', position: 'relative', maxHeight: '92vh', overflowY: 'auto',
}

type FormValues = { firstName: string; lastName: string; email: string }

export default function IrmaaWindowClient() {
  const router      = useRouter()
  const params      = useSearchParams()
  const gclid       = params?.get('gclid')        ?? ''
  const utmSource   = params?.get('utm_source')   ?? ''
  const utmCampaign = params?.get('utm_campaign') ?? ''
  const utmMedium   = params?.get('utm_medium')   ?? ''
  const utmContent  = params?.get('utm_content')  ?? ''

  const [form,       setForm]       = useState<FormValues>({ firstName: '', lastName: '', email: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error,      setError]      = useState('')
  const [showExit,   setShowExit]   = useState(false)
  const [exitForm,   setExitForm]   = useState<FormValues>({ firstName: '', lastName: '', email: '' })
  const [exitBusy,   setExitBusy]   = useState(false)
  const [exitDone,   setExitDone]   = useState(false)
  const exitShown = useRef(false)

  useEffect(() => {
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !exitShown.current) { exitShown.current = true; setShowExit(true) }
    }
    const timer = setTimeout(() => {
      if (!exitShown.current) { exitShown.current = true; setShowExit(true) }
    }, 30_000)
    document.addEventListener('mouseleave', onLeave)
    return () => { document.removeEventListener('mouseleave', onLeave); clearTimeout(timer) }
  }, [])

  async function submit(values: FormValues) {
    const res = await fetch('/api/irmaa-5-year-window', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: values.firstName.trim(), lastName: values.lastName.trim(),
        email: values.email.trim().toLowerCase(),
        gclid, utmSource, utmCampaign, utmMedium, utmContent,
      }),
    })
    const json = await res.json()
    if (!json.ok) throw new Error(json.error || 'Submission failed')
  }

  async function handleMain(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true); setError('')
    try {
      await submit(form)
      ;(window as any).dataLayer = (window as any).dataLayer || []
      ;(window as any).dataLayer.push({ event: 'lead_capture', campaign: 'irmaacp-prospecting' })
      router.push('/irmaa-5-year-window/thank-you')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setSubmitting(false)
    }
  }

  async function handleExit(e: React.FormEvent) {
    e.preventDefault()
    setExitBusy(true)
    try {
      await submit(exitForm)
      ;(window as any).dataLayer = (window as any).dataLayer || []
      ;(window as any).dataLayer.push({ event: 'lead_capture', campaign: 'irmaacp-prospecting' })
      setExitDone(true)
      setTimeout(() => router.push('/irmaa-5-year-window/thank-you'), 1200)
    } catch { setExitBusy(false) }
  }

  return (
    <>
      <div style={{ position: 'relative', minHeight: '100vh' }}>
        <div style={{
          position: 'fixed', inset: 0,
          backgroundImage: 'url(/assets/course-hero-irmaacp.jpg)',
          backgroundSize: 'cover', backgroundPosition: 'center top', zIndex: 0,
        }} />
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(6,14,32,0.70)', zIndex: 1 }} />

        <div className="iw-wrap" style={{
          position: 'relative', zIndex: 2,
          maxWidth: 1160, margin: '0 auto', padding: '48px 24px',
          display: 'grid', gridTemplateColumns: '440px 1fr',
          gap: 56, alignItems: 'center', minHeight: '100vh',
        }}>
          {/* Form card */}
          <div style={{
            background: '#fff', borderRadius: 14, padding: '30px 30px 24px',
            boxShadow: '0 24px 64px rgba(0,0,0,0.35)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              <Image src="/assets/irmaa-badge-icon.png" alt="IRMAACP™" width={72} height={72} style={{ width: 72, height: 72 }} />
            </div>
            <h2 style={{
              fontFamily: 'var(--font-merriweather), Merriweather, Georgia, serif',
              fontSize: '1.15rem', fontWeight: 700, color: '#111827',
              textAlign: 'center', margin: '0 0 6px', lineHeight: 1.35,
            }}>
              The 5-Year IRMAA Window
            </h2>
            <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '0.875rem', margin: '0 0 22px', lineHeight: 1.5 }}>
              A financial advisor&rsquo;s guide to Medicare-aware planning<br />and pre-retiree growth
            </p>

            <form onSubmit={handleMain}>
              <input type="text" placeholder="First Name" required value={form.firstName}
                onChange={e => setForm(p => ({ ...p, firstName: e.target.value }))} style={inputStyle} />
              <input type="text" placeholder="Last Name" required value={form.lastName}
                onChange={e => setForm(p => ({ ...p, lastName: e.target.value }))} style={inputStyle} />
              <input type="email" placeholder="Your Email" required value={form.email}
                onChange={e => setForm(p => ({ ...p, email: e.target.value }))} style={inputStyle} />
              {error && <p style={{ color: '#dc2626', fontSize: '0.82rem', margin: '0 0 10px' }}>{error}</p>}
              <button type="submit" disabled={submitting} style={{ ...btnStyle, opacity: submitting ? 0.75 : 1 }}>
                {submitting ? 'Sending...' : 'Get the free guide'}
              </button>
            </form>
            <p style={{ textAlign: 'center', fontSize: '0.73rem', color: '#9ca3af', margin: '12px 0 0' }}>
              We won&apos;t send spam. Unsubscribe at any time.
            </p>
          </div>

          {/* Right side */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32, flexWrap: 'wrap' }}>
              <Image src="/assets/irmaa-logo.png" alt="IRMAACP™" width={110} height={34} style={{ height: 32, width: 'auto', filter: 'brightness(0) invert(1)' }} />
              <div style={{ width: 1, height: 28, background: 'rgba(255,255,255,0.3)' }} />
              <Image src="/assets/nssa-logo.png" alt="NSSA®" width={110} height={34} style={{ height: 32, width: 'auto', filter: 'brightness(0) invert(1)' }} />
              <div style={{ width: 1, height: 28, background: 'rgba(255,255,255,0.3)' }} />
              <Image src="/assets/FINRA-Logo.png" alt="FINRA Recognized" width={80} height={30} style={{ height: 28, width: 'auto', filter: 'brightness(0) invert(1)' }} />
            </div>
            <h1 style={{
              fontFamily: 'var(--font-merriweather), Merriweather, Georgia, serif',
              fontSize: 'clamp(2rem, 3.5vw, 2.9rem)',
              fontWeight: 700, color: '#fff', lineHeight: 1.2, margin: '0 0 20px',
            }}>
              IRMAA Gets You in Front of the Right Clients 5 Years Before Medicare. Here&rsquo;s How.
            </h1>
            <p style={{
              color: 'rgba(255,255,255,0.82)', fontSize: '1.0625rem',
              lineHeight: 1.75, margin: '0 0 28px', maxWidth: 480,
            }}>
              Every client heading toward Medicare has a 5-year planning window where income decisions determine what they pay for the rest of their lives. Advisors who understand IRMAA own that window &#8212; and CPAs refer to them. This free guide shows you how to find those clients, start the conversation, and build a pre-retiree practice around it.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.68rem', lineHeight: 1.6 }}>
              &#169; 2026 Social Security Professionals, LLC<br />
              1763 Columbia Road NW · Ste 175 PMB 481983 · Washington, DC 20009
            </p>
          </div>
        </div>
      </div>

      {showExit && (
        <div style={overlayStyle} onClick={e => { if (e.target === e.currentTarget) setShowExit(false) }}>
          <div style={modalStyle}>
            <button onClick={() => setShowExit(false)} aria-label="Close"
              style={{ position: 'absolute', top: 12, right: 16, background: 'none', border: 'none', fontSize: '1.6rem', color: '#9ca3af', cursor: 'pointer', lineHeight: 1 }}>×</button>
            {exitDone ? (
              <p style={{ textAlign: 'center', fontSize: '1.05rem', fontWeight: 700, color: '#1e5fa8', margin: '24px 0' }}>
                ✓ Check your email &#8212; your guide is on its way.
              </p>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
                  <Image src="/assets/irmaa-badge-icon.png" alt="IRMAACP™" width={60} height={60} style={{ width: 60, height: 60 }} />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-merriweather), Merriweather, Georgia, serif',
                  fontSize: '1.2rem', fontWeight: 700, textAlign: 'center', color: '#111827', margin: '0 0 10px',
                }}>
                  There&rsquo;s a $200 coupon inside the guide.
                </h3>
                <p style={{ textAlign: 'center', color: '#4b5563', fontSize: '0.875rem', lineHeight: 1.65, margin: '0 0 22px' }}>
                  The 5-Year IRMAA Window guide includes $200 off any individual ARPI credential &#8212; or enroll in NSSA&#xae; + IRMAACP&#x2122; for $1,995, saving $785. Grab it before you go.
                </p>
                <form onSubmit={handleExit}>
                  <input type="text" placeholder="First Name" required value={exitForm.firstName}
                    onChange={e => setExitForm(p => ({ ...p, firstName: e.target.value }))} style={inputStyle} />
                  <input type="text" placeholder="Last Name" required value={exitForm.lastName}
                    onChange={e => setExitForm(p => ({ ...p, lastName: e.target.value }))} style={inputStyle} />
                  <input type="email" placeholder="Your Email" required value={exitForm.email}
                    onChange={e => setExitForm(p => ({ ...p, email: e.target.value }))} style={inputStyle} />
                  <button type="submit" disabled={exitBusy} style={{ ...btnStyle, marginTop: 8, opacity: exitBusy ? 0.75 : 1 }}>
                    {exitBusy ? 'Sending...' : 'Claim your offer'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        body { margin: 0; }
        @media (max-width: 860px) {
          .iw-wrap { grid-template-columns: 1fr !important; padding: 32px 20px !important; }
        }
      `}</style>
    </>
  )
}
