// CELP Competency Assessment — Scoring Engine
// Server-side only. Never import this in client components.

export const ANSWER_KEY: Record<number, string> = {
  1: 'C', 2: 'B', 3: 'D', 4: 'A', 5: 'C',
  6: 'A', 7: 'D', 8: 'B', 9: 'C', 10: 'A',
  11: 'B', 12: 'D', 13: 'A', 14: 'C', 15: 'B',
  16: 'D', 17: 'C', 18: 'B', 19: 'A', 20: 'D',
  21: 'B', 22: 'C', 23: 'A', 24: 'D', 25: 'C',
  26: 'B', 27: 'A', 28: 'D', 29: 'B', 30: 'C',
}

export const CRITICAL_ITEMS = [2, 3, 5, 8, 11]

export const SECTION_RANGES: Record<number, { start: number; end: number; points: number; label: string }> = {
  1: { start: 1,  end: 12, points: 12, label: 'Boundaries, consent, confidentiality and referral' },
  2: { start: 13, end: 20, points: 8,  label: 'Organizing information and following instructions' },
  3: { start: 21, end: 26, points: 6,  label: 'Reading and scenario comprehension' },
  4: { start: 27, end: 30, points: 4,  label: 'Professional communication and role awareness' },
}

export const PASSING_SCORE = 21
export const TOTAL_QUESTIONS = 30
export const TIMER_MINUTES = 45

export interface AssessmentScores {
  score_total: number
  score_section_1: number
  score_section_2: number
  score_section_3: number
  score_section_4: number
  passed: boolean
  critical_items_missed: number[]
  section_flags: string[]
}

/** responses: { [questionId: string]: 'A' | 'B' | 'C' | 'D' } */
export function scoreAssessment(responses: Record<string, string>): AssessmentScores {
  let total = 0
  const sectionScores: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0 }
  const criticalMissed: number[] = []
  const sectionFlags: string[] = []

  for (let q = 1; q <= TOTAL_QUESTIONS; q++) {
    const correct = ANSWER_KEY[q] === responses[String(q)]
    if (correct) {
      total++
      for (const [sec, range] of Object.entries(SECTION_RANGES)) {
        const s = Number(sec)
        if (q >= range.start && q <= range.end) sectionScores[s]++
      }
    } else if (CRITICAL_ITEMS.includes(q)) {
      criticalMissed.push(q)
    }
  }

  for (const [sec, range] of Object.entries(SECTION_RANGES)) {
    const s = Number(sec)
    if (sectionScores[s] < range.points / 2) {
      sectionFlags.push(`Section ${s}`)
    }
  }

  return {
    score_total: total,
    score_section_1: sectionScores[1],
    score_section_2: sectionScores[2],
    score_section_3: sectionScores[3],
    score_section_4: sectionScores[4],
    passed: total >= PASSING_SCORE,
    critical_items_missed: criticalMissed,
    section_flags: sectionFlags,
  }
}
