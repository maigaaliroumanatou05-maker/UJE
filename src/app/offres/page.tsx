import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import PublicNavbar from '@/components/PublicNavbar'
import CommunityNavbar from '@/components/CommunityNavbar'

export default async function OffresPage() {
  const supabase = await createClient()

  // Get current user to decide which navbar to show
  const { data: authData } = await supabase.auth.getUser()
  const user = authData?.user
  const isLoggedIn = !!user

  // Fetch all active job offers and join with company_profiles and profiles (for avatar)
  // company_profiles is linked to job_offers via company_id
  // profiles is linked to company_profiles via id
  const { data: offers, error } = await supabase
    .from('job_offers')
    .select(`
      *,
      company:company_profiles(
        company_name,
        industry,
        id,
        profiles(avatar_url)
      )
    `)
    .eq('status', 'active')
    .order('created_at', { ascending: false })

  return (
    <>
      {isLoggedIn ? <CommunityNavbar /> : <PublicNavbar />}

      <main style={{ minHeight: '100vh', backgroundColor: 'var(--bg-light)', paddingTop: '100px', paddingBottom: '4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-dark)', marginBottom: '1rem', fontWeight: '800' }}>
              Trouvez l'opportunité qui vous correspond
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
              Explorez les offres d'emploi, de stage et d'alternance publiées par les entreprises de notre réseau.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
            {offers && offers.length > 0 ? (
              offers.map((offer: any) => {
                // Extract joined data carefully
                const companyData = offer.company || {}
                const profileData = companyData.profiles || {}
                
                return (
                  <Link href={`/offres/${offer.id}`} key={offer.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div style={{ 
                      backgroundColor: 'var(--bg-white)', 
                      borderRadius: '16px', 
                      padding: '1.5rem',
                      border: '1px solid var(--border-light)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                      height: '100%',
                      transition: 'transform 0.2s, box-shadow 0.2s'
                    }} className="offer-card-hover">
                      
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                        <div style={{ 
                          width: '60px', height: '60px', borderRadius: '12px', 
                          backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-light)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          overflow: 'hidden', flexShrink: 0
                        }}>
                          {profileData?.avatar_url ? (
                            <img src={profileData.avatar_url} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          ) : (
                            <span className="material-symbols-outlined" style={{ color: 'var(--primary-dark)', fontSize: '32px' }}>business</span>
                          )}
                        </div>
                        <div>
                          <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem', color: 'var(--primary-dark)' }}>{offer.title}</h3>
                          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: '500' }}>
                            {companyData.company_name || 'Entreprise Anonyme'}
                          </p>
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                        <span style={{ 
                          padding: '0.25rem 0.75rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: '600',
                          backgroundColor: 'rgba(30, 82, 63, 0.1)', color: 'var(--primary-dark)'
                        }}>
                          {offer.contract_type}
                        </span>
                        {offer.location && (
                          <span style={{ 
                            padding: '0.25rem 0.75rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: '500',
                            backgroundColor: 'var(--bg-app)', color: 'var(--text-muted)'
                          }}>
                            {offer.location}
                          </span>
                        )}
                        <span style={{ 
                          padding: '0.25rem 0.75rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: '500',
                          backgroundColor: 'var(--bg-app)', color: 'var(--text-muted)'
                        }}>
                          {new Date(offer.created_at).toLocaleDateString('fr-FR')}
                        </span>
                      </div>

                      <p style={{ 
                        margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', 
                        display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' 
                      }}>
                        {offer.description}
                      </p>
                      
                      <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--accent)', fontWeight: '600', fontSize: '0.9rem' }}>
                        Voir les détails
                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
                      </div>
                    </div>
                  </Link>
                )
              })
            ) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 0', backgroundColor: 'var(--bg-white)', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '48px', color: 'rgba(30, 82, 63, 0.2)', marginBottom: '1rem' }}>search_off</span>
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem', color: 'var(--primary-dark)' }}>Aucune offre pour le moment</h3>
                <p style={{ margin: 0, color: 'var(--text-muted)' }}>Revenez bientôt pour découvrir de nouvelles opportunités.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        .offer-card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
          border-color: var(--accent) !important;
        }
      `}} />
    </>
  )
}
