'use client'
import { useState } from 'react'

const GREEN = '#2a6b54'

type Affidavit = {
  id: string
  created_at: string
  student_name: string
  student_email: string
  exam: string
  exam_date: string
  proctor_name: string
  proctor_email: string
  proctor_org: string | null
  proctor_relationship: string
  attested: boolean
}

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    timeZone: 'America/New_York',
  })
}

function ExamBadge({ exam }: { exam: string }) {
  const isNssa = exam.includes('NSSA')
  const isIrmaa = exam.includes('IRMAA')
  const both = isNssa && isIrmaa
  const color = both ? '#7c3aed' : isNssa ? '#1d4ed8' : '#dc2626'
  const bg = both ? '#f5f3ff' : isNssa ? '#eff6ff' : '#fef2f2'
  const border = both ? '#c4b5fd' : isNssa ? '#93c5fd' : '#fca5a5'
  return (
    <span style={{ padding: '3px 10px', borderRadius: 999, fontSize: '0.72rem', fontWeight: 700, color, background: bg, border: `1px solid ${border}`, whiteSpace: 'nowrap' }}>
      {exam}
    </span>
  )
}

export default function ProctorAffidavisList({ affidavits }: { affidavits: Affidavit[] }) {
  const [search, setSearch] = useState('')
  const [examFilter, setExamFilter] = useState('all')

  const exams = [...new Set(affidavits.map(a => a.exam))].sort()

  const filtered = affidavits.filter(a => {
    if (examFilter !== 'all' && a.exam !== examFilter) return false
    if (search) {
      const q = search.toLowerCase()
      return (
        a.student_name.toLowerCase().includes(q) ||
        a.student_email.toLowerCase().includes(q) ||
        a.proctor_name.toLowerCase().includes(q) ||
        a.proctor_email.toLowerCase().includes(q)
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
            <h1 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Proctor Affidavits</h1>
            <p style={{ fontSize: '0.78rem', opacity: 0.6, margin: '3px 0 0' }}>
              {affidavits.length} total · {filtered.length} shown
            </p>
          </div>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <a href="/admin/contact-submissions" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>Contact Submissions</a>
            <a href="/admin/celp-applications" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>CELP Applications</a>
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
            placeholder="Search student or proctor…"
            style={{ padding: '8px 14px', border: '1px solid #d1d5db', borderRadius: 6, fontSize: '0.85rem', width: 240, fontFamily: 'inherit', outline: 'none' }}
          />
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button onClick={() => setExamFilter('all')} style={{ padding: '7px 14px', borderRadius: 999, fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', border: 'none', background: examFilter === 'all' ? '#1a3a2a' : '#f3f4f6', color: examFilter === 'all' ? '#fff' : '#374151', fontFamily: 'inherit' }}>
              All ({affidavits.length})
            </button>
            {exams.map(e => (
              <button key={e} onClick={() => setExamFilter(examFilter === e ? 'all' : e)} style={{ padding: '7px 12px', borderRadius: 999, fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', background: examFilter === e ? '#eff6ff' : '#f3f4f6', color: examFilter === e ? '#1d4ed8' : '#6b7280', border: examFilter === e ? '1.5px solid #93c5fd' : '1.5px solid transparent', fontFamily: 'inherit' }}>
                {e} ({affidavits.filter(a => a.exam === e).length})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div style={{ maxWidth: 1100, margin: '24px auto', padding: '0 40px' }}>
        <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                {['Candidate', 'Exam', 'Exam Date', 'Proctor', 'Relationship', 'Submitted'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#374151', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={6} style={{ padding: '48px 16px', textAlign: 'center', color: '#9ca3af' }}>No affidavits found.</td></tr>
              )}
              {filtered.map((a, i) => (
                <tr key={a.id} style={{ borderBottom: '1px solid #f3f4f6', background: i % 2 === 0 ? '#fff' : '#fafafa', verticalAlign: 'top' }}>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 600, color: '#111827', marginBottom: 2 }}>{a.student_name}</div>
                    <a href={`mailto:${a.student_email}`} style={{ fontSize: '0.8rem', color: GREEN, textDecoration: 'none' }}>{a.student_email}</a>
                  </td>
                  <td style={{ padding: '14px 16px' }}><ExamBadge exam={a.exam} /></td>
                  <td style={{ padding: '14px 16px', color: '#374151', whiteSpace: 'nowrap' }}>{fmt(a.exam_date + 'T12:00:00')}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 500, color: '#111827', marginBottom: 2 }}>{a.proctor_name}</div>
                    <a href={`mailto:${a.proctor_email}`} style={{ fontSize: '0.8rem', color: GREEN, textDecoration: 'none' }}>{a.proctor_email}</a>
                    {a.proctor_org && <div style={{ fontSize: '0.78rem', color: '#6b7280', marginTop: 2 }}>{a.proctor_org}</div>}
                  </td>
                  <td style={{ padding: '14px 16px', color: '#374151', fontSize: '0.82rem' }}>{a.proctor_relationship}</td>
                  <td style={{ padding: '14px 16px', color: '#6b7280', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>{fmt(a.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
