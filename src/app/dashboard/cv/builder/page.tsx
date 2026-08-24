import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import CVWizard from './CVWizard'

export default async function CVBuilderPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch all user data
  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
  const { data: studentProfile } = await supabase.from('student_profiles').select('*').eq('id', user.id).single()
  const { data: educations } = await supabase.from('educations').select('*').eq('student_id', user.id).order('created_at', { ascending: false })
  const { data: experiences } = await supabase.from('experiences').select('*').eq('student_id', user.id).order('created_at', { ascending: false })
  const { data: skills } = await supabase.from('student_skills').select('*').eq('student_id', user.id)

  const initialData = {
    profile,
    studentProfile,
    educations: educations || [],
    experiences: experiences || [],
    skills: skills || []
  }

  return <CVWizard initialData={initialData} />
}
