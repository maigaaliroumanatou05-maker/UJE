import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function DashboardEntreprisePage() {
  const supabase = await createClient()

  const { data: authData, error: authError } = await supabase.auth.getUser()
  if (authError || !authData?.user) {
    redirect('/login')
  }

  const userId = authData.user.id

  // Fetch base profile
  const { data: profile } = await supabase.from('profiles').select('*').eq('id', userId).single()
  
  // Fetch company profile
  const { data: companyProfile } = await supabase.from('company_profiles').select('*').eq('id', userId).single()
  
  // Fetch KPIs: active job offers
  const { count: activeOffersCount } = await supabase
    .from('job_offers')
    .select('*', { count: 'exact', head: true })
    .eq('company_id', userId)
    .eq('status', 'active')

  // Fetch KPIs: total applications for this company
  // Note: Since applications link to job_offers, we need to join them
  const { data: applicationsData } = await supabase
    .from('job_offers')
    .select('id, applications(id)')
    .eq('company_id', userId)
    
  let totalApplications = 0;
  if (applicationsData) {
    applicationsData.forEach(offer => {
      totalApplications += (offer.applications as any[])?.length || 0
    })
  }
  
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1 className="page-title" style={{ fontSize: '1.8rem' }}>Tableau de bord Entreprise</h1>
        <p className="page-subtitle" style={{ marginBottom: '0' }}>
          Bienvenue sur l'espace de {companyProfile?.company_name || 'votre entreprise'} ! Voici un résumé de votre activité.
        </p>
      </div>

      {/* KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card dark">
          <p className="kpi-title">Offres Actives</p>
          <h3 className="kpi-value">{activeOffersCount || 0}</h3>
          <p className="kpi-subtitle">
            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>work</span>
            En cours de diffusion
          </p>
          <Link href="/dashboard-entreprise/offres" className="kpi-arrow-btn">
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
        
        <div className="kpi-card">
          <p className="kpi-title">Candidatures Reçues</p>
          <h3 className="kpi-value" style={{ color: 'var(--primary-dark)' }}>{totalApplications}</h3>
          <p className="kpi-subtitle">
            <span className="material-symbols-outlined" style={{ fontSize: '14px', color: 'var(--accent)' }}>group</span>
            Sur l'ensemble de vos offres
          </p>
          <Link href="/dashboard-entreprise/offres" className="kpi-arrow-btn">
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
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
                <img src={profile.avatar_url} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span className="material-symbols-outlined" style={{ color: 'var(--primary-dark)', fontSize: '24px' }}>business</span>
              )}
            </div>
            <h3 style={{ fontSize: '1.2rem', margin: 0, color: 'var(--primary-dark)' }}>Fiche Entreprise</h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '1.5rem', backgroundColor: 'var(--bg-app)', padding: '1rem', borderRadius: '8px' }}>
            <div>
              <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Nom de l'entreprise</p>
              <p style={{ margin: 0, fontWeight: '500', color: 'var(--primary-dark)' }}>{companyProfile?.company_name || 'Non défini'}</p>
            </div>
            <div>
              <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Secteur d'activité</p>
              <p style={{ margin: 0, fontWeight: '500', color: 'var(--primary-dark)' }}>{companyProfile?.industry || 'Non défini'}</p>
            </div>
            <div>
              <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Site Web</p>
              <p style={{ margin: 0, fontWeight: '500', color: 'var(--primary-dark)' }}>
                {companyProfile?.website ? (
                  <a href={companyProfile.website} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-dark)' }}>
                    {companyProfile.website}
                  </a>
                ) : (
                  'Non défini'
                )}
              </p>
            </div>
          </div>
          
          <Link href="/dashboard-entreprise/profile" className="btn btn-outline" style={{ width: '100%', textDecoration: 'none', textAlign: 'center' }}>
            Mettre à jour les informations
          </Link>
        </div>

        {/* Accès rapide Annuaire */}
        <div className="corp-card" style={{ border: '2px solid var(--border-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '50%',
              background: 'rgba(30, 82, 63, 0.1)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--primary-dark)', fontSize: '24px' }}>search</span>
            </div>
            <h3 style={{ fontSize: '1.2rem', margin: 0, color: 'var(--primary-dark)' }}>Chasseur de Talents</h3>
          </div>
          
          <div style={{ marginBottom: '1.5rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
            Découvrez les profils de candidats dont les compétences ont été certifiées par des tiers de confiance.
          </div>
          
          <Link href="/talents" className="btn btn-primary" style={{ width: '100%', textDecoration: 'none', textAlign: 'center' }}>
            Parcourir l'Annuaire
          </Link>
        </div>

      </div>
    </div>
  )
}
