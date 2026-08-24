import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: authData, error: authError } = await supabase.auth.getUser()
  if (authError || !authData?.user) {
    redirect('/login')
  }

  const userId = authData.user.id
  const userRole = authData.user.user_metadata?.role || 'student'

  // Fetch actual profile data
  const { data: profile } = await supabase.from('profiles').select('*').eq('id', userId).single()
  
  let studentProfile = null
  let experiences = []
  
  if (userRole === 'student') {
    const { data: sp } = await supabase.from('student_profiles').select('*').eq('id', userId).single()
    studentProfile = sp
    
    const { data: exp } = await supabase.from('experiences').select('*').eq('student_id', userId).order('start_date', { ascending: false }).limit(3)
    if (exp) experiences = exp
  }
  
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1 className="page-title" style={{ fontSize: '1.8rem' }}>Tableau de bord</h1>
        <p className="page-subtitle" style={{ marginBottom: '0' }}>
          Bienvenue, {profile?.first_name || 'Utilisateur'} ! Voici un résumé de vos informations.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        {/* Identité & Profil Résumé */}
        <div className="corp-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '50%',
              background: 'rgba(30, 82, 63, 0.1)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              overflow: 'hidden'
            }}>
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span className="material-symbols-outlined" style={{ color: 'var(--primary-dark)', fontSize: '24px' }}>person</span>
              )}
            </div>
            <h3 style={{ fontSize: '1.2rem', margin: 0, color: 'var(--primary-dark)' }}>Identité & Profil</h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '1.5rem', backgroundColor: 'var(--bg-app)', padding: '1rem', borderRadius: '8px' }}>
            <div>
              <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Nom complet</p>
              <p style={{ margin: 0, fontWeight: '500', color: 'var(--primary-dark)' }}>{profile?.first_name} {profile?.last_name}</p>
            </div>
            {userRole === 'student' && studentProfile && (
              <>
                <div>
                  <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Statut actuel</p>
                  <p style={{ margin: 0, fontWeight: '500', color: 'var(--primary-dark)' }}>{studentProfile.status || 'Non défini'}</p>
                </div>
                <div>
                  <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Formation</p>
                  <p style={{ margin: 0, fontWeight: '500', color: 'var(--primary-dark)' }}>{studentProfile.school || 'Non défini'} - {studentProfile.major || 'Non défini'}</p>
                </div>
              </>
            )}
          </div>
          
          <Link href="/dashboard/profile" className="btn btn-outline" style={{ width: '100%', textDecoration: 'none' }}>
            Modifier mon profil
          </Link>
        </div>

        {userRole === 'student' && (
          <div className="corp-card" style={{ border: '2px solid var(--border-light)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%',
                background: 'rgba(30, 82, 63, 0.1)', display: 'flex',
                alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <span className="material-symbols-outlined" style={{ color: 'var(--primary-dark)', fontSize: '24px' }}>menu_book</span>
              </div>
              <h3 style={{ fontSize: '1.2rem', margin: 0, color: 'var(--primary-dark)' }}>Aperçu du Carnet</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem', minHeight: '120px' }}>
              {experiences.length > 0 ? (
                experiences.map((exp: any) => (
                  <div key={exp.id} style={{ display: 'flex', flexDirection: 'column', paddingBottom: '0.8rem', borderBottom: '1px solid var(--border-light)' }}>
                    <p style={{ margin: '0 0 0.2rem 0', fontWeight: 'bold', color: 'var(--primary-dark)' }}>{exp.title}</p>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <span style={{ textTransform: 'capitalize' }}>{exp.type}</span> • {new Date(exp.start_date).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)' }}>
                  <p style={{ fontStyle: 'italic' }}>Votre carnet est vide.</p>
                </div>
              )}
            </div>
            
            <Link href="/dashboard/carnet" className="btn btn-primary" style={{ width: '100%', textDecoration: 'none', textAlign: 'center' }}>
              Gérer mon carnet
            </Link>
          </div>
        )}

      </div>
    </div>
  )
}
