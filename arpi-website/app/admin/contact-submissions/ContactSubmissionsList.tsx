'use client'
import { useState } from 'react'

const GREEN = '#2a6b54'

type Submission = {
  id: string
  name: string
  email: string
  subject: string | null
  message: string
  created_at: string
}

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: 'numeric', minute: '2-digit',
    timeZone: 'America/New_York',
  })
}

function SubjectBadge({ subject }: { subject: string | null }) {
  if (!subject) return <span style={{ color: '#9ca3af', fontSize: '0.78rem' }}>—</span>
  return (
    <span style={{
      display: 'inline-block', padding: '3px 10px', borderRadius: 999,
      fontSize: '0.72rem', fontWeight: 700,
      color: '#1d4ed8', background: '#eff6ff', border: '1px solid #93c5fd',
      whiteSpace: 'nowrap',
    }}>
      {subject}
    </span>
  )
}

function MessageCell({ message }: { message: string }) {
  const [expanded, setExpanded] = useState(false)
  const short = message.length > 180
  return (
    <div style={{ fontSize: '0.84rem', color: '#374151', lineHeight: 1.6 }}>
      {expanded || !short
        ? <>
            {message.split('\n').filter(Boolean).map((p, i) => (
              <p key={i} style={{ margin: i > 0 ? '6px 0 0' : 0 }}>{p}</p>
            ))}
            {short && (
              <button onClick={() => setExpanded(false)} style={{ background: 'none', border: 'none', color: GREEN, cursor: 'pointer', padding: '4px 0 0', fontSize: '0.78rem', fontWeight: 500 }}>
                Show less
              </button>
            )}
          </>
        : <>
            {message.slice(0, 180)}&hellip;{' '}
            <button onClick={() => setExpanded(true)} style={{ background: 'none', border: 'none', color: GREEN, cursor: 'pointer', padding: 0, fontSize: '0.84rem', fontWeight: 500 }}>
              Read more
            </button>
          </>
      }
    </div>
  )
}

const ALL_SUBJECTS = [
  'Course & Credential Questions',
  'Certification Support',
  'CE Credit & Reporting',
  'Partnership / B2B Inquiry',
  'AXIOM Platform',
  'CALCULUS — Team & Firm Access',
  'Speaking Engagement Inquiry',
  'Media & Press',
  'Other',
]

export default function ContactSubmissionsList({ submissions }: { submissions: Submission[] }) {
  const [search, setSearch] = useState('')
  const [subject, setSubject] = useState('all')

  const usedSubjects = ALL_SUBJECTS.filter(s => submissions.some(x => x.subject === s))

  const filtered = submissions.filter(s => {
    if (subject !== 'all' && s.subject !== subject) return false
    if (search) {
      const q = search.toLowerCase()
      return (
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.message.toLowerCase().includes(q)
      )
    }
    return true
  })

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif', minHeight: '100vh', background: '#f8f9fa' }}>

      {/* Header */}
      <div style={{ background: '#1a3a2a', color: '#fff', padding: '20px 40px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Contact Submissions</h1>
            <p style={{ fontSize: '0.78rem', opacity: 0.6, margin: '3px 0 0' }}>
              {submissions.length} total · {filtered.length} shown
            </p>
          </div>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <a href="/admin/celp-applications" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>CELP Applications</a>
            <a href="/admin/celp-interest" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>Interest Pipeline</a>
            <a href="/admin/ethics-complaints" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>Ethics Complaints</a>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '14px 40px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search name, email, or message…"
            style={{ padding: '8px 14px', border: '1px solid #d1d5db', borderRadius: 6, fontSize: '0.85rem', width: 260, fontFamily: 'inherit', outline: 'none' }}
          />
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button
              onClick={() => setSubject('all')}
              style={{ padding: '7px 14px', borderRadius: 999, fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', border: 'none', background: subject === 'all' ? '#1a3a2a' : '#f3f4f6', color: subject === 'all' ? '#fff' : '#374151', fontFamily: 'inherit' }}
            >
              All ({submissions.length})
            </button>
            {usedSubjects.map(s => {
              const count = submissions.filter(x => x.subject === s).length
              const active = subject === s
              return (
                <button
                  key={s}
                  onClick={() => setSubject(active ? 'all' : s)}
                  style={{ padding: '7px 12px', borderRadius: 999, fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', background: active ? '#eff6ff' : '#f3f4f6', color: active ? '#1d4ed8' : '#6b7280', border: active ? '1.5px solid #93c5fd' : '1.5px solid transparent', fontFamily: 'inherit' }}
                >
                  {s} ({count})
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Table */}
      <div style={{ maxWidth: 1100, margin: '24px auto', padding: '0 40px' }}>
        <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                {['Name / Email', 'Subject', 'Message', 'Date', ''].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#374151', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: '48px 16px', textAlign: 'center', color: '#9ca3af' }}>
                    No submissions match your filters.
                  </td>
                </tr>
              )}
              {filtered.map((s, i) => (
                <tr key={s.id} style={{ borderBottom: '1px solid #f3f4f6', background: i % 2 === 0 ? '#fff' : '#fafafa', verticalAlign: 'top' }}>
                  <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>
                    <div style={{ fontWeight: 600, color: '#111827', marginBottom: 2 }}>{s.name}</div>
                    <a href={`mailto:${s.email}`} style={{ fontSize: '0.8rem', color: GREEN, textDecoration: 'none' }}>{s.email}</a>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <SubjectBadge subject={s.subject} />
                  </td>
                  <td style={{ padding: '14px 16px', maxWidth: 420 }}>
                    <MessageCell message={s.message} />
                  </td>
                  <td style={{ padding: '14px 16px', color: '#6b7280', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                    {fmt(s.created_at)}
                  </td>
                  <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>
                    <a
                      href={`mailto:${s.email}?subject=Re: ${encodeURIComponent(s.subject ?? 'Your Message to ARPI')}`}
                      style={{ color: GREEN, fontWeight: 600, fontSize: '0.82rem', textDecoration: 'none' }}
                    >
                      Reply →
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}
