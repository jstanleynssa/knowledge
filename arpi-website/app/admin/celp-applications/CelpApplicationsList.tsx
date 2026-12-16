'use client'
import { useState } from 'react'
import Link from 'next/link'

type Application = {
  id: string
  first_name: string
  last_name: string
  email: string
  status: string
  formal_application_status: string
  background_check_status: string
  created_at: string
  review_ready_at: string | null
  decision_at: string | null
  celp_assessment_submissions: Array<{ score_total: number | null; passed: boolean | null; critical_items_missed: number[] | null; section_flags: string[] | null }> | null
  celp_written_submissions: Array<{ current_occupation: string | null; track_interest: string | null }> | null
}

const STATUS_COLORS: Record<string, { color: string; bg: string; border: string }> = {
  awaiting_fee:            { color: '#6b7280', bg: '#f3f4f6', border: '#d1d5db' },
  fee_paid:                { color: '#7c3aed', bg: '#f5f3ff', border: '#c4b5fd' },
  application_in_progress: { color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd' },
  application_complete:    { color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
  review_pending:          { color: '#dc2626', bg: '#fef2f2', border: '#fca5a5' },
  clarification_requested: { color: '#c2410c', bg: '#fff7ed', border: '#fed7aa' },
  approved:                { color: '#059669', bg: '#ecfdf5', border: '#6ee7b7' },
  denied:                  { color: '#6b7280', bg: '#f9fafb', border: '#e5e7eb' },
}

function StatusBadge({ status }: { status: string }) {
  const s = STATUS_COLORS[status] ?? STATUS_COLORS.awaiting_fee
  const label = status.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
  return (
    <span style={{ display: 'inline-block', padding: '3px 10px', borderRadius: 999, fontSize: '0.72rem', fontWeight: 700, color: s.color, background: s.bg, border: `1px solid ${s.border}`, whiteSpace: 'nowrap' }}>
      {label}
    </span>
  )
}

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' })
}

const GREEN = '#2a6b54'
const FILTERS = ['all', 'review_pending', 'approved', 'denied', 'clarification_requested']

export default function CelpApplicationsList({ applications }: { applications: Application[] }) {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = applications.filter(a => {
    if (filter !== 'all' && a.status !== filter) return false
    if (search) {
      const q = search.toLowerCase()
      return a.first_name.toLowerCase().includes(q) || a.last_name.toLowerCase().includes(q) || a.email.toLowerCase().includes(q)
    }
    return true
  })

  const reviewPending = applications.filter(a => a.status === 'review_pending').length

  return (
    <div style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif', padding: '32px 40px', minHeight: '100vh', background: '#f8f9fa' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111', margin: '0 0 4px' }}>CELP® Applications</h1>
          <p style={{ fontSize: '0.84rem', color: '#6b7280', margin: 0 }}>{applications.length} total {reviewPending > 0 && <span style={{ color: '#dc2626', fontWeight: 700 }}>· {reviewPending} ready for review</span>}</p>
        </div>
        <a href="/admin/celp-interest" style={{ fontSize: '0.82rem', color: GREEN, textDecoration: 'none' }}>← Interest Pipeline</a>
      </div>

      {/* Filter + Search */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name or email…"
          style={{ padding: '8px 14px', border: '1px solid #d1d5db', borderRadius: 6, fontSize: '0.85rem', width: 240, fontFamily: 'inherit' }}
        />
        <div style={{ display: 'flex', gap: 6 }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ padding: '7px 14px', borderRadius: 6, border: '1px solid', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
                borderColor: filter === f ? GREEN : '#d1d5db',
                background: filter === f ? GREEN : '#fff',
                color: filter === f ? '#fff' : '#374151' }}>
              {f === 'all' ? 'All' : f.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              {['Applicant', 'Occupation', 'Score', 'Background Check', 'Status', 'Applied', ''].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#374151', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={7} style={{ padding: '40px 16px', textAlign: 'center', color: '#9ca3af' }}>No applications found.</td></tr>
            )}
            {filtered.map((a, i) => {
              const assessment = a.celp_assessment_submissions?.[0]
              const written = a.celp_written_submissions?.[0]
              const hasCritical = (assessment?.critical_items_missed?.length ?? 0) > 0
              return (
                <tr key={a.id} style={{ borderBottom: '1px solid #f3f4f6', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 600, color: '#111' }}>{a.first_name} {a.last_name}</div>
                    <div style={{ fontSize: '0.78rem', color: '#6b7280' }}>{a.email}</div>
                  </td>
                  <td style={{ padding: '14px 16px', color: '#374151', fontSize: '0.82rem' }}>
                    {written?.current_occupation ?? '—'}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    {assessment?.score_total != null ? (
                      <div>
                        <span style={{ fontWeight: 700, color: assessment.passed ? GREEN : '#dc2626' }}>{assessment.score_total}/30</span>
                        {hasCritical && <span style={{ marginLeft: 6, fontSize: '0.72rem', color: '#dc2626', fontWeight: 700 }}>⚠ critical</span>}
                      </div>
                    ) : '—'}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ fontSize: '0.8rem', color: a.background_check_status === 'clear' ? GREEN : a.background_check_status === 'consider' ? '#dc2626' : '#6b7280', fontWeight: 600 }}>
                      {a.background_check_status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px' }}><StatusBadge status={a.status} /></td>
                  <td style={{ padding: '14px 16px', color: '#6b7280', fontSize: '0.8rem' }}>{fmt(a.created_at)}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <Link href={`/admin/celp-applications/${a.id}`} style={{ color: GREEN, fontWeight: 600, fontSize: '0.82rem', textDecoration: 'none' }}>
                      Review →
                    </Link>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
