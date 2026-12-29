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
  background: '#3d8a6e', color: '#fff', border: 'none', borderRadius: 8,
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

export default function NSSAPlaybookClient() {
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
    const res = await fetch('/api/nssa-advisor-playbook', {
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
      ;(window as any).dataLayer.push({ event: 'lead_capture', campaign: 'nssa-prospecting' })
      router.push('/nssa-advisor-playbook/thank-you')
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
      ;(window as any).dataLayer.push({ event: 'lead_capture', campaign: 'nssa-prospecting' })
      setExitDone(true)
      setTimeout(() => router.push('/nssa-advisor-playbook/thank-you'), 1200)
    } catch { setExitBusy(false) }
  }

  return (
    <>
      <div style={{ position: 'relative', minHeight: '100vh' }}>
        <div style={{
          position: 'fixed', inset: 0,
          backgroundImage: 'url(/assets/course-hero-nssa.jpg)',
          backgroundSize: 'cover', backgroundPosition: 'center top', zIndex: 0,
        }} />
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(8,18,32,0.68)', zIndex: 1 }} />

        <div className="pb-wrap" style={{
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
              <Image src="/assets/nssa-badge-icon.png" alt="NSSA®" width={72} height={72} style={{ width: 72, height: 72 }} />
            </div>
            <h2 style={{
              fontFamily: 'var(--font-merriweather), Merriweather, Georgia, serif',
              fontSize: '1.2rem', fontWeight: 700, color: '#111827',
              textAlign: 'center', margin: '0 0 6px', lineHeight: 1.35,
            }}>
              The Social Security Advisor Playbook
            </h2>
            <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '0.875rem', margin: '0 0 22px', lineHeight: 1.5 }}>
              How certified advisors use SS expertise to win<br />pre-retiree clients and get CPA referrals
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
                {submitting ? 'Sending...' : 'Get the free playbook'}
              </button>
            </form>
            <p style={{ textAlign: 'center', fontSize: '0.73rem', color: '#9ca3af', margin: '12px 0 0' }}>
              We won&apos;t send spam. Unsubscribe at any time.
            </p>
          </div>

          {/* Right side */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32, flexWrap: 'wrap' }}>
              <Image src="/assets/nssa-logo.png" alt="NSSA®" width={110} height={34} style={{ height: 32, width: 'auto', filter: 'brightness(0) invert(1)' }} />
              <div style={{ width: 1, height: 28, background: 'rgba(255,255,255,0.3)' }} />
              <Image src="/assets/irmaa-logo.png" alt="IRMAACP™" width={110} height={34} style={{ height: 32, width: 'auto', filter: 'brightness(0) invert(1)' }} />
              <div style={{ width: 1, height: 28, background: 'rgba(255,255,255,0.3)' }} />
              <Image src="/assets/FINRA-Logo.png" alt="FINRA Recognized" width={80} height={30} style={{ height: 28, width: 'auto', filter: 'brightness(0) invert(1)' }} />
            </div>
            <h1 style={{
              fontFamily: 'var(--font-merriweather), Merriweather, Georgia, serif',
              fontSize: 'clamp(2rem, 3.5vw, 2.9rem)',
              fontWeight: 700, color: '#fff', lineHeight: 1.2, margin: '0 0 20px',
            }}>
              Most Advisors Skip Social Security Optimization. That&rsquo;s Your Opening.
            </h1>
            <p style={{
              color: 'rgba(255,255,255,0.82)', fontSize: '1.0625rem',
              lineHeight: 1.75, margin: '0 0 28px', maxWidth: 480,
            }}>
              Pre-retirees are interviewing advisors right now &#8212; and asking Social Security questions most advisors answer wrong. This free playbook shows you how NSSA&#xae;-certified advisors use that gap to win new clients, displace competitors, and build a CPA referral pipeline that runs on autopilot.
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
              <p style={{ textAlign: 'center', fontSize: '1.05rem', fontWeight: 700, color: '#2a6b54', margin: '24px 0' }}>
                ✓ Check your email &#8212; the playbook is on its way.
              </p>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
                  <Image src="/assets/nssa-badge-icon.png" alt="NSSA®" width={60} height={60} style={{ width: 60, height: 60 }} />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-merriweather), Merriweather, Georgia, serif',
                  fontSize: '1.2rem', fontWeight: 700, textAlign: 'center', color: '#111827', margin: '0 0 10px',
                }}>
                  There&rsquo;s a $200 coupon inside the playbook.
                </h3>
                <p style={{ textAlign: 'center', color: '#4b5563', fontSize: '0.875rem', lineHeight: 1.65, margin: '0 0 22px' }}>
                  The SS Advisor Playbook includes $200 off any individual ARPI credential &#8212; or enroll in NSSA&#xae; + IRMAACP&#x2122; for $1,995, saving $785. Grab it before you go.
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
          .pb-wrap { grid-template-columns: 1fr !important; padding: 32px 20px !important; }
        }
      `}</style>
    </>
  )
}
