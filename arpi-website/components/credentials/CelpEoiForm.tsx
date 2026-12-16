'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const GREEN = '#2a6b54'
const US_STATES = ['AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY']

const inp: React.CSSProperties = { width: '100%', padding: '11px 14px', fontSize: '0.9rem', border: '1px solid var(--border)', borderRadius: 3, outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit', background: '#fff', color: 'var(--ink)' }
const lbl: React.CSSProperties = { display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-mid)', marginBottom: 6, letterSpacing: '0.02em' }
const row: React.CSSProperties = { marginBottom: 20 }
const req = <span style={{ color: '#dc2626' }}>*</span>

export default function CelpEoiForm() {
  const router = useRouter()
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', phone: '',
    dob: '', address_street: '', address_city: '', address_state: '', address_zip: '',
    ssn: '', referral_source: '', interest_statement: '',
    background_check_consent: false, fee_nonrefundable_ack: false,
  })
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function set(field: string, value: string | boolean) {
    setForm(f => ({ ...f, [field]: value }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.background_check_consent || !form.fee_nonrefundable_ack) {
      setError('Please check both consent boxes before submitting.')
      return
    }
    if (form.ssn.replace(/\D/g, '').length !== 9) {
      setError('Please enter a valid 9-digit Social Security Number.')
      return
    }
    setSending(true)
    setError(null)
    try {
      const res = await fetch('/api/celp-apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, ssn: form.ssn.replace(/\D/g, '') }),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) throw new Error(data.error ?? 'Something went wrong.')
      // Redirect to Kajabi application fee checkout
      // Jason will configure this URL in Kajabi; include applicationId as reference
      const kajabiUrl = process.env.NEXT_PUBLIC_CELP_FEE_URL
        ?? 'https://academy.arpinstitute.com/offers/celp-application-fee'
      window.location.href = `${kajabiUrl}?prefill_email=${encodeURIComponent(form.email)}`
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setSending(false)
    }
  }

  return (
    <div style={{ background: '#fff', borderRadius: 8, padding: '36px 40px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
      <form onSubmit={submit} noValidate>
        <h2 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '1.2rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 6px' }}>Personal Information</h2>
        <p style={{ fontSize: '0.84rem', color: 'var(--ink-light)', margin: '0 0 28px', lineHeight: 1.6 }}>
          This information is used to process your background check through Checkr and to create your application record. Your SSN is encrypted and never shared with third parties other than Checkr.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
          <div>
            <label style={lbl}>First Name {req}</label>
            <input style={inp} value={form.first_name} onChange={e => set('first_name', e.target.value)} required placeholder="Jane" />
          </div>
          <div>
            <label style={lbl}>Last Name {req}</label>
            <input style={inp} value={form.last_name} onChange={e => set('last_name', e.target.value)} required placeholder="Smith" />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, ...row }}>
          <div>
            <label style={lbl}>Email Address {req}</label>
            <input style={inp} type="email" value={form.email} onChange={e => set('email', e.target.value)} required placeholder="jane@example.com" />
          </div>
          <div>
            <label style={lbl}>Phone Number {req}</label>
            <input style={inp} type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} required placeholder="(555) 555-5555" />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, ...row }}>
          <div>
            <label style={lbl}>Date of Birth {req}</label>
            <input style={inp} type="date" value={form.dob} onChange={e => set('dob', e.target.value)} required />
          </div>
          <div>
            <label style={lbl}>Social Security Number {req}</label>
            <input style={inp} type="password" inputMode="numeric" value={form.ssn} onChange={e => set('ssn', e.target.value)} required placeholder="XXX-XX-XXXX" autoComplete="off" />
            <p style={{ fontSize: '0.74rem', color: 'var(--ink-xlight)', margin: '4px 0 0' }}>Required for background check. Encrypted at submission.</p>
          </div>
        </div>

        <div style={row}>
          <label style={lbl}>Street Address {req}</label>
          <input style={inp} value={form.address_street} onChange={e => set('address_street', e.target.value)} required placeholder="123 Main St" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 12, ...row }}>
          <div>
            <label style={lbl}>City {req}</label>
            <input style={inp} value={form.address_city} onChange={e => set('address_city', e.target.value)} required />
          </div>
          <div>
            <label style={lbl}>State {req}</label>
            <select style={{ ...inp, width: 80 }} value={form.address_state} onChange={e => set('address_state', e.target.value)} required>
              <option value="">—</option>
              {US_STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label style={lbl}>ZIP {req}</label>
            <input style={{ ...inp, width: 100 }} value={form.address_zip} onChange={e => set('address_zip', e.target.value)} required placeholder="32901" maxLength={10} />
          </div>
        </div>

        <div style={row}>
          <label style={lbl}>How did you hear about CELP®?</label>
          <select style={inp} value={form.referral_source} onChange={e => set('referral_source', e.target.value)}>
            <option value="">Select one</option>
            <option value="nssa">I am an NSSA® professional</option>
            <option value="irmaacp">I am an IRMAACP® professional</option>
            <option value="colleague">Colleague or peer</option>
            <option value="social">Social media</option>
            <option value="search">Web search</option>
            <option value="webinar">ARPI webinar</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div style={row}>
          <label style={lbl}>Brief statement of interest <span style={{ fontWeight: 400 }}>(optional)</span></label>
          <textarea
            style={{ ...inp, resize: 'vertical', minHeight: 90 }}
            value={form.interest_statement}
            onChange={e => set('interest_statement', e.target.value)}
            placeholder="What draws you to end-of-life planning?"
            rows={3}
          />
        </div>

        <div style={{ background: '#f8f9fa', borderRadius: 6, padding: '20px 20px', marginBottom: 24 }}>
          <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 14px' }}>Acknowledgments {req}</h3>
          <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14, cursor: 'pointer' }}>
            <input type="checkbox" checked={form.background_check_consent} onChange={e => set('background_check_consent', e.target.checked)} style={{ marginTop: 2, flexShrink: 0 }} />
            <span style={{ fontSize: '0.84rem', color: 'var(--ink-mid)', lineHeight: 1.6 }}>
              I authorize ARPI to conduct a background check through Checkr as part of the application process. I understand this requires my personal information above.
            </span>
          </label>
          <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', cursor: 'pointer' }}>
            <input type="checkbox" checked={form.fee_nonrefundable_ack} onChange={e => set('fee_nonrefundable_ack', e.target.checked)} style={{ marginTop: 2, flexShrink: 0 }} />
            <span style={{ fontSize: '0.84rem', color: 'var(--ink-mid)', lineHeight: 1.6 }}>
              I understand that the $150 application fee is applied toward my tuition if I am accepted, and is non-refundable if my application is denied.
            </span>
          </label>
        </div>

        {error && <p style={{ fontSize: '0.84rem', color: '#dc2626', marginBottom: 16 }}>{error}</p>}

        <button type="submit" disabled={sending} className="btn-primary" style={{ width: '100%', textAlign: 'center', border: 'none', opacity: sending ? 0.7 : 1, cursor: sending ? 'not-allowed' : 'pointer', fontSize: '1rem', padding: '14px' }}>
          {sending ? 'Submitting…' : 'Continue to Application Fee →'}
        </button>

        <p style={{ fontSize: '0.78rem', color: 'var(--ink-xlight)', textAlign: 'center', marginTop: 14, lineHeight: 1.5 }}>
          You&rsquo;ll be redirected to our secure checkout page to pay the $150 application fee.
        </p>
      </form>
    </div>
  )
}
