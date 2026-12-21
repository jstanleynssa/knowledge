'use client'
import { useState } from 'react'
import Link from 'next/link'

const GREEN = '#2a6b54'

const STATUS_STYLES: Record<string, { color: string; bg: string; border: string }> = {
  received:              { color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd' },
  screening:             { color: '#7c3aed', bg: '#f5f3ff', border: '#c4b5fd' },
  dismissed_screening:   { color: '#6b7280', bg: '#f9fafb', border: '#e5e7eb' },
  under_investigation:   { color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
  adjudication:          { color: '#dc2626', bg: '#fef2f2', border: '#fca5a5' },
  dismissed:             { color: '#6b7280', bg: '#f9fafb', border: '#e5e7eb' },
  informal_resolution:   { color: '#059669', bg: '#ecfdf5', border: '#6ee7b7' },
  sanctioned:            { color: '#dc2626', bg: '#fef2f2', border: '#fca5a5' },
  appealed:              { color: '#c2410c', bg: '#fff7ed', border: '#fed7aa' },
  closed:                { color: '#6b7280', bg: '#f3f4f6', border: '#d1d5db' },
}

function StatusBadge({ status }: { status: string }) {
  const s = STATUS_STYLES[status] ?? STATUS_STYLES.received
  return (
    <span style={{ padding: '3px 10px', borderRadius: 999, fontSize: '0.72rem', fontWeight: 700, color: s.color, background: s.bg, border: `1px solid ${s.border}`, whiteSpace: 'nowrap' }}>
      {status.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
    </span>
  )
}

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' })
}

type Complaint = { id: string; created_at: string; is_anonymous: boolean; complainant_name: string | null; complainant_email: string | null; subject_name: string; subject_designation: string | null; alleged_violations: string[] | null; status: string; decision_date: string | null }

export default function EthicsComplaintsList({ complaints }: { complaints: Complaint[] }) {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const active = complaints.filter(c => !['dismissed', 'dismissed_screening', 'closed'].includes(c.status))
  const filtered = complaints.filter(c => {
    if (filter !== 'all' && c.status !== filter) return false
    if (search) {
      const q = search.toLowerCase()
      return c.subject_name.toLowerCase().includes(q) || (c.complainant_name ?? '').toLowerCase().includes(q) || (c.complainant_email ?? '').toLowerCase().includes(q)
    }
    return true
  })

  return (
    <div style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif', padding: '32px 40px', minHeight: '100vh', background: '#f8f9fa' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111', margin: '0 0 4px' }}>Ethics Complaints</h1>
          <p style={{ fontSize: '0.84rem', color: '#6b7280', margin: 0 }}>
            {complaints.length} total {active.length > 0 && <span style={{ color: '#dc2626', fontWeight: 700 }}>· {active.length} active</span>}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <a href="/admin/celp-applications" style={{ fontSize: '0.82rem', color: GREEN, textDecoration: 'none' }}>CELP Applications</a>
          <a href="/admin/celp-interest" style={{ fontSize: '0.82rem', color: GREEN, textDecoration: 'none' }}>Interest Pipeline</a>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name…" style={{ padding: '8px 14px', border: '1px solid #d1d5db', borderRadius: 6, fontSize: '0.85rem', width: 220, fontFamily: 'inherit' }} />
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['all', 'received', 'under_investigation', 'adjudication', 'sanctioned', 'closed'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: '7px 12px', borderRadius: 6, border: '1px solid', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', borderColor: filter === f ? GREEN : '#d1d5db', background: filter === f ? GREEN : '#fff', color: filter === f ? '#fff' : '#374151' }}>
              {f === 'all' ? 'All' : f.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
            </button>
          ))}
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              {['Subject', 'Designation', 'Filed By', 'Alleged Violations', 'Status', 'Filed', ''].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#374151', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={7} style={{ padding: '40px 16px', textAlign: 'center', color: '#9ca3af' }}>No complaints found.</td></tr>
            )}
            {filtered.map((c, i) => (
              <tr key={c.id} style={{ borderBottom: '1px solid #f3f4f6', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ fontWeight: 600, color: '#111' }}>{c.subject_name}</div>
                  {c.subject_designation && <div style={{ fontSize: '0.76rem', color: '#6b7280' }}>{c.subject_designation}</div>}
                </td>
                <td style={{ padding: '14px 16px', color: '#374151', fontSize: '0.82rem' }}>{c.subject_designation ?? '—'}</td>
                <td style={{ padding: '14px 16px', color: '#374151', fontSize: '0.82rem' }}>
                  {c.is_anonymous ? <em style={{ color: '#9ca3af' }}>Anonymous</em> : (c.complainant_name ?? c.complainant_email ?? '—')}
                </td>
                <td style={{ padding: '14px 16px', color: '#374151', fontSize: '0.8rem', maxWidth: 200 }}>
                  {c.alleged_violations?.length ? `${c.alleged_violations.length} principle${c.alleged_violations.length > 1 ? 's' : ''}` : '—'}
                </td>
                <td style={{ padding: '14px 16px' }}><StatusBadge status={c.status} /></td>
                <td style={{ padding: '14px 16px', color: '#6b7280', fontSize: '0.8rem' }}>{fmt(c.created_at)}</td>
                <td style={{ padding: '14px 16px' }}>
                  <Link href={`/admin/ethics-complaints/${c.id}`} style={{ color: GREEN, fontWeight: 600, fontSize: '0.82rem', textDecoration: 'none' }}>Review →</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
