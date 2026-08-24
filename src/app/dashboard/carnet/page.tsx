import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { addExperience } from './actions'
import ExperienceCard from './ExperienceCard'
import AddExperienceForm from './AddExperienceForm'
export default async function CarnetPage() {
  const supabase = await createClient()

  const { data: authData, error: authError } = await supabase.auth.getUser()
  if (authError || !authData?.user) {
    redirect('/login')
  }

  const role = authData.user.user_metadata?.role || 'student'
  if (role !== 'student') {
    redirect('/dashboard')
  }

  const { data: experiences } = await supabase
    .from('experiences')
    .select('*')
    .eq('student_id', authData.user.id)
    .order('start_date', { ascending: false })

  return (
    <>
      {/* Page Title */}
      <div className="page-title-section" style={{ paddingTop: 0 }}>
        <h1 className="page-title">Mon Carnet d'Expérience</h1>
        <p className="page-subtitle">Gérez vos stages, emplois et projets académiques.</p>
      </div>

      {/* Main layout: content + sidebar */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

        {/* Top: Add experience form */}
        <div>
          <div className="corp-card">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-dark)' }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--accent)', fontSize: '24px' }}>add_circle</span>
              Ajouter une expérience
            </h3>

            <AddExperienceForm />
          </div>
        </div>

        {/* Bottom: Experiences list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-dark)', margin: 0, borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
            Vos expériences enregistrées
          </h2>
          {(!experiences || experiences.length === 0) ? (
            <div className="corp-card empty-state">
              <span className="material-symbols-outlined empty-state-icon">inventory_2</span>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Votre carnet est vide</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 0 }}>
                Ajoutez votre première expérience pour construire votre profil certifié.
              </p>
            </div>
          ) : (
            experiences.map((exp) => (
              <ExperienceCard key={exp.id} exp={exp} />
            ))
          )}
        </div>

      </div>
    </>
  )
}
