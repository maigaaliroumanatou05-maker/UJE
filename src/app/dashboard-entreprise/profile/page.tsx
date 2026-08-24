import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import ProfileForm from '../../dashboard/profile/ProfileForm'

export default async function EntrepriseProfilePage() {
  const supabase = await createClient()

  const { data: authData, error: authError } = await supabase.auth.getUser()
  if (authError || !authData?.user) {
    redirect('/login')
  }

  const user = authData.user
  const role = user.user_metadata?.role || 'student'

  // Safety check
  if (role !== 'company') {
    redirect('/dashboard/profile')
  }

  const { data: baseProfile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { data: specificProfile } = await supabase
    .from('company_profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return (
    <>
      {/* Page Title */}
      <div className="page-title-section" style={{ paddingTop: 0 }}>
        <h1 className="page-title">Mon Entreprise</h1>
        <p className="page-subtitle">Mettez à jour les informations de votre entreprise.</p>
      </div>

      {/* Profile Form (Re-used from student dashboard as it handles both) */}
      <ProfileForm 
        baseProfile={baseProfile} 
        specificProfile={specificProfile} 
        role={role} 
        email={user.email || ''} 
      />
    </>
  )
}
