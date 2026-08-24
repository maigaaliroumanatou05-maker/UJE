import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import PublicNavbar from '@/components/PublicNavbar'
import CommunityNavbar from '@/components/CommunityNavbar'
import ApplyButton from './ApplyButton'

export default async function JobOfferDetailsPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  // 1. Get current user
  const { data: authData } = await supabase.auth.getUser()
  const user = authData?.user
  const isLoggedIn = !!user
  const userRole = user?.user_metadata?.role

  // 2. Fetch job offer
  const { data: offer, error } = await supabase
    .from('job_offers')
    .select(`
      *,
      company:company_profiles(
        company_name,
        industry,
        company_size,
        website,
        profiles(avatar_url)
      )
    `)
    .eq('id', params.id)
    .single()

  if (error || !offer) {
    notFound()
  }

  // Extract company info safely
  const companyData = offer.company || {}
  const profileData = companyData.profiles || {}

  // 3. Check if current user has already applied
  let hasApplied = false
  if (isLoggedIn && userRole === 'student') {
    const { data: existingApp } = await supabase
      .from('applications')
      .select('id')
      .eq('job_offer_id', offer.id)
      .eq('student_id', user.id)
      .single()
    
    if (existingApp) hasApplied = true
  }

  // Split description by newlines for better rendering
  const descriptionParagraphs = offer.description.split('\n').filter((p: string) => p.trim() !== '')

  return (
    <>
      {isLoggedIn ? <CommunityNavbar /> : <PublicNavbar />}

      <main style={{ minHeight: '100vh', backgroundColor: 'var(--bg-light)', paddingTop: '100px', paddingBottom: '4rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 1rem' }}>
          
          <Link href="/offres" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--text-muted)', marginBottom: '2rem', fontWeight: '500' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>arrow_back</span>
            Retour aux offres
          </Link>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', alignItems: 'start' }} className="offer-detail-grid">
            
            {/* Main Content (Left) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Header Card */}
              <div className="corp-card" style={{ padding: '2.5rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  <span style={{ padding: '0.35rem 1rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', backgroundColor: 'rgba(30, 82, 63, 0.1)', color: 'var(--primary-dark)' }}>
                    {offer.contract_type}
                  </span>
                  {offer.location && (
                    <span style={{ padding: '0.35rem 1rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '600', backgroundColor: 'var(--bg-app)', color: 'var(--text-muted)' }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '16px', verticalAlign: 'middle', marginRight: '4px' }}>location_on</span>
                      {offer.location}
                    </span>
                  )}
                  <span style={{ padding: '0.35rem 1rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '600', backgroundColor: 'var(--bg-app)', color: 'var(--text-muted)' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '16px', verticalAlign: 'middle', marginRight: '4px' }}>schedule</span>
                    Publiée le {new Date(offer.created_at).toLocaleDateString('fr-FR')}
                  </span>
                </div>

                <h1 style={{ margin: '0 0 1rem 0', fontSize: '2.2rem', color: 'var(--primary-dark)', fontWeight: '800' }}>
                  {offer.title}
                </h1>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border-light)' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '12px', backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    {profileData?.avatar_url ? (
                      <img src={profileData.avatar_url} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <span className="material-symbols-outlined" style={{ color: 'var(--primary-dark)', fontSize: '28px' }}>business</span>
                    )}
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--primary-dark)' }}>{companyData.company_name || 'Entreprise Anonyme'}</h3>
                    {companyData.industry && (
                      <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>{companyData.industry}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Description Card */}
              <div className="corp-card" style={{ padding: '2.5rem' }}>
                <h2 style={{ fontSize: '1.4rem', color: 'var(--primary-dark)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="material-symbols-outlined">description</span>
                  Description du poste
                </h2>
                
                <div style={{ color: 'var(--text-main)', fontSize: '1.05rem', lineHeight: '1.8' }}>
                  {descriptionParagraphs.map((para: string, idx: number) => (
                    <p key={idx} style={{ marginBottom: '1rem' }}>{para}</p>
                  ))}
                </div>
              </div>

            </div>

            {/* Sidebar (Right) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'sticky', top: '100px' }}>
              
              {/* Actions Card */}
              <div className="corp-card" style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-dark)', margin: '0 0 1.5rem 0' }}>Intéressé(e) ?</h3>
                
                <ApplyButton 
                  offerId={offer.id} 
                  isLoggedIn={isLoggedIn} 
                  userRole={userRole} 
                  hasApplied={hasApplied} 
                />

                <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    En postulant, vous partagerez votre profil et votre Carnet d'Expérience avec le recruteur.
                  </p>
                </div>
              </div>

              {/* Company Info Card */}
              <div className="corp-card" style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-dark)', margin: '0 0 1.5rem 0' }}>À propos de l'entreprise</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Nom</p>
                    <p style={{ margin: 0, fontWeight: '600', color: 'var(--primary-dark)' }}>{companyData.company_name || 'Non communiqué'}</p>
                  </div>
                  {companyData.industry && (
                    <div>
                      <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Secteur</p>
                      <p style={{ margin: 0, fontWeight: '500', color: 'var(--text-main)' }}>{companyData.industry}</p>
                    </div>
                  )}
                  {companyData.company_size && (
                    <div>
                      <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Taille de l'entreprise</p>
                      <p style={{ margin: 0, fontWeight: '500', color: 'var(--text-main)' }}>{companyData.company_size}</p>
                    </div>
                  )}
                  {companyData.website && (
                    <div>
                      <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Site Web</p>
                      <a href={companyData.website} target="_blank" rel="noopener noreferrer" style={{ fontWeight: '500', color: 'var(--accent)', textDecoration: 'none' }}>
                        Visiter le site <span className="material-symbols-outlined" style={{ fontSize: '14px', verticalAlign: 'middle' }}>open_in_new</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .offer-detail-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}} />
    </>
  )
}
