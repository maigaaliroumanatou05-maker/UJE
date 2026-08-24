import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function EntrepriseOffresPage() {
  const supabase = await createClient()

  const { data: authData, error: authError } = await supabase.auth.getUser()
  if (authError || !authData?.user) {
    redirect('/login')
  }

  const user = authData.user
  
  // Safety check
  if (user.user_metadata?.role !== 'company') {
    redirect('/dashboard')
  }

  // Fetch job offers for this company
  const { data: offers } = await supabase
    .from('job_offers')
    .select('*, applications(id)')
    .eq('company_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-title" style={{ fontSize: '1.8rem' }}>Mes Offres d'Emploi</h1>
          <p className="page-subtitle" style={{ marginBottom: '0' }}>
            Gérez vos offres de stage, alternance et emploi.
          </p>
        </div>
        
        {/* We can wire this button to a creation modal/page later */}
        <Link href="/dashboard-entreprise/offres/creer" className="btn btn-accent" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
          <span className="material-symbols-outlined">add</span>
          Créer une offre
        </Link>
      </div>

      <div className="corp-card" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.2rem', margin: '0 0 1.5rem 0', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="material-symbols-outlined">format_list_bulleted</span>
          Liste de vos offres
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {offers && offers.length > 0 ? (
            offers.map((offer: any) => (
              <div key={offer.id} style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                padding: '1.5rem', border: '1px solid var(--border-light)', borderRadius: '12px',
                backgroundColor: 'var(--bg-white)', transition: 'transform 0.2s, box-shadow 0.2s'
              }} className="offer-card-hover">
                
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                    <h4 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--primary-dark)' }}>{offer.title}</h4>
                    <span style={{ 
                      padding: '0.2rem 0.6rem', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 'bold',
                      backgroundColor: offer.status === 'active' ? 'rgba(30, 82, 63, 0.1)' : 'rgba(140, 155, 150, 0.1)',
                      color: offer.status === 'active' ? 'var(--primary-dark)' : 'var(--text-muted)'
                    }}>
                      {offer.status === 'active' ? 'Active' : 'Fermée'}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>location_on</span>
                      {offer.location || 'Non spécifié'}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>contract</span>
                      {offer.contract_type || 'Non spécifié'}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>group</span>
                      {(offer.applications as any[])?.length || 0} candidat(s)
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="icon-btn-action" title="Voir les candidatures">
                    <span className="material-symbols-outlined">visibility</span>
                  </button>
                  <button className="icon-btn-action" title="Modifier l'offre">
                    <span className="material-symbols-outlined">edit</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)', backgroundColor: 'var(--bg-app)', borderRadius: '12px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '48px', color: 'rgba(30, 82, 63, 0.2)', marginBottom: '1rem' }}>work_off</span>
              <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: '500' }}>Vous n'avez publié aucune offre pour le moment.</p>
              <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>Cliquez sur "Créer une offre" pour commencer à recruter.</p>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .offer-card-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
          border-color: var(--accent);
        }
      `}} />
    </div>
  )
}
