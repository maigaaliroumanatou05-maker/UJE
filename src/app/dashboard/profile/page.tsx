import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import ProfileForm from './ProfileForm'

export default async function ProfilePage() {
  const supabase = await createClient()

  const { data: authData, error: authError } = await supabase.auth.getUser()
  if (authError || !authData?.user) {
    redirect('/login')
  }

  const user = authData.user
  const role = user.user_metadata?.role || 'student'

  const { data: baseProfile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  let specificProfile = null
  if (role === 'student') {
    const { data } = await supabase.from('student_profiles').select('*').eq('id', user.id).single()
    specificProfile = data
  } else if (role === 'company') {
    const { data } = await supabase.from('company_profiles').select('*').eq('id', user.id).single()
    specificProfile = data
  }

  return (
    <>
      {/* Page Title */}
      <div className="page-title-section" style={{ paddingTop: 0 }}>
        <h1 className="page-title">Mon Profil</h1>
        <p className="page-subtitle">Mettez à jour vos informations pour être visible.</p>
      </div>

      {/* Profile Form */}
      <ProfileForm 
        baseProfile={baseProfile} 
        specificProfile={specificProfile} 
        role={role} 
        email={user.email || ''} 
      />
    </>
  )
}
