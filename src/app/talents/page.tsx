import { createClient } from '@/utils/supabase/server'
import TalentsClient from './TalentsClient'

export default async function TalentsDirectoryPage() {
  const supabase = await createClient()

  // Fetch all students who have privacy_portfolio = true
  const { data: students, error } = await supabase
    .from('student_profiles')
    .select(`
      id,
      school,
      major,
      level,
      status,
      privacy_portfolio,
      profiles (
        first_name,
        last_name,
        avatar_url
      )
    `)
    .eq('privacy_portfolio', true)

  if (error) {
    console.error('Error fetching talents:', error)
  }

  return (
    <TalentsClient initialStudents={students || []} />
  )
}
