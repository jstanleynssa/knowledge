import { redirect } from 'next/navigation'
import { getApplicationId } from '@/lib/celp-auth'
import { getCelpSupabase } from '@/lib/celp-supabase'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import CelpAssessment from '@/components/credentials/application/CelpAssessment'

export const dynamic = 'force-dynamic'
export const metadata = {
  title: 'CELP® Application — Part 3: Competency Assessment',
  robots: { index: false, follow: false },
}

export default async function AssessmentPage() {
  const applicationId = await getApplicationId()
  if (!applicationId) redirect('/credentials/celp/apply')

  // Fetch questions (public fields only — no correct_answer)
  const supabase = getCelpSupabase()
  const { data: questions } = await supabase
    .from('celp_assessment_questions')
    .select('id, section, question_text, option_a, option_b, option_c, option_d')
    .eq('form_version', 'A_v1')
    .order('id')

  if (!questions || questions.length === 0) {
    return (
      <div style={{ padding: 40, fontFamily: 'sans-serif', color: '#dc2626' }}>
        Assessment not yet available. Please contact admissions@arpinstitute.com.
      </div>
    )
  }

  return (
    <>
      <Nav />
      <CelpAssessment questions={questions} />
      <Footer />
    </>
  )
}
