'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import CommunityNavbar from '@/components/CommunityNavbar'
import { createClient } from '@/utils/supabase/client'
import { User } from '@supabase/supabase-js'

export default function TalentsClient({ initialStudents }: { initialStudents: any[] }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
  }, [])

  const handleProtectedClick = (e: React.MouseEvent) => {
    if (!user) {
      e.preventDefault()
      alert('Veuillez vous connecter ou créer un compte gratuit pour consulter les profils détaillés et contacter les talents.')
      window.location.href = '/login'
    }
  }

  const filteredStudents = initialStudents.filter((student) => {
    const fullName = `${student.profiles?.first_name || ''} ${student.profiles?.last_name || ''}`.toLowerCase()
    const major = (student.major || '').toLowerCase()
    const status = (student.status || '').toLowerCase()
    const search = searchTerm.toLowerCase()

    return fullName.includes(search) || major.includes(search) || status.includes(search)
  })

  // Dummy data for left column suggestions (safely slice if available)
  const suggestedConnections = initialStudents ? initialStudents.slice(0, 3) : []

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(circle at top left, rgba(30, 82, 63, 0.05), transparent 40%), radial-gradient(circle at bottom right, rgba(30, 82, 63, 0.05), transparent 40%), #e8f0ed',
      paddingBottom: '4rem'
    }}>
      <CommunityNavbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {/* 3-Column Layout Container */}
      <div className="dashboard-grid container" style={{
        paddingTop: '90px', // Below new navbar
        display: 'grid',
        gap: '1.5rem',
        alignItems: 'start'
      }}>

        {/* LEFT COLUMN */}
        <aside className="sidebar-left" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Main Community Card */}
          <div className="corp-card" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, #d1e5df 0%, #eef5f2 100%)', border: 'none' }}>
            <h2 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: 'var(--primary-dark)' }}>Notre Communauté Professionnelle</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Développez et réseautez : Vos Connexions Recommandées
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--primary-dark)', fontWeight: 'bold' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>group</span>
              +500 Membres actifs
            </div>
          </div>

          {/* Connections Card */}
          {suggestedConnections.length > 0 && (
            <div className="corp-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--primary-dark)', marginBottom: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                Connaissez-vous ces profils ?
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {suggestedConnections.map(student => (
                  <div key={`sugg-${student.id}`} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-light)', overflow: 'hidden', flexShrink: 0 }}>
                      {student.profiles?.avatar_url ? (
                        <img src={student.profiles.avatar_url} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e5ebe9' }}>
                          <span className="material-symbols-outlined" style={{ color: 'var(--primary-dark)', fontSize: '20px' }}>person</span>
                        </div>
                      )}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h4 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {student.profiles?.first_name} {student.profiles?.last_name}
                      </h4>
                      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {student.major}
                      </p>
                    </div>
                    <Link href={`/talents/${student.id}`} onClick={handleProtectedClick} className="btn btn-outline" style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem', borderRadius: '4px' }}>
                      Voir
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>


        {/* MIDDLE COLUMN (Feed) */}
        <main className="feed-center" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Stats Bar (Dummy) */}
          <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
            <div className="corp-card" style={{ flex: '1 1 auto', minWidth: '100px', padding: '1rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary-dark)' }}>24K</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Vues du réseau</div>
            </div>
            <div className="corp-card" style={{ flex: '1 1 auto', minWidth: '100px', padding: '1rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary-dark)' }}>+150</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Mises en relation</div>
            </div>
            <div className="corp-card" style={{ flex: '1 1 auto', minWidth: '100px', padding: '1rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary-dark)' }}>42</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Offres pourvues</div>
            </div>
          </div>

          {/* Feed Title */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-main)' }}>
              Fil d'Actualité des Talents
            </h3>
            {searchTerm && (
              <span style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 'bold' }}>
                {filteredStudents.length} résultat(s)
              </span>
            )}
          </div>

          {/* Student Cards (Feed Items) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {filteredStudents.map((student: any) => (
              <div key={`feed-${student.id}`} className="corp-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: 'var(--bg-light)', overflow: 'hidden', flexShrink: 0 }}>
                    {student.profiles?.avatar_url ? (
                      <img src={student.profiles.avatar_url} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e5ebe9' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--primary-dark)', fontSize: '24px' }}>person</span>
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 0.2rem 0', fontSize: '1.1rem', color: 'var(--primary-dark)' }}>
                      {student.profiles?.first_name} {student.profiles?.last_name}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      {student.major} - {student.school || 'École non renseignée'}
                    </p>
                    <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>schedule</span>
                      Recherche : <strong style={{ color: 'var(--accent)' }}>{student.status || 'Étudiant'}</strong>
                    </p>
                  </div>
                </div>

                <div style={{ backgroundColor: '#f9fbfc', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                  {student.ai_bio ? (
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: 1.6, wordBreak: 'break-word', overflowWrap: 'anywhere' }}>
                      {student.ai_bio}
                    </p>
                  ) : (
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                      Aucune biographie détaillée n'a été renseignée pour ce profil.
                    </p>
                  )}
                </div>

                <div className="feed-actions" style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                  <Link href={`/talents/${student.id}`} onClick={handleProtectedClick} className="btn btn-outline" style={{ flex: 1, padding: '0.5rem', fontSize: '0.9rem' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>description</span>
                    Consulter le CV
                  </Link>
                  <button onClick={handleProtectedClick} className="btn btn-accent" style={{ flex: 1, padding: '0.5rem', fontSize: '0.9rem' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>handshake</span>
                    Contacter
                  </button>
                </div>
              </div>
            ))}

            {filteredStudents.length === 0 && (
              <div className="corp-card" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '48px', color: 'var(--border-light)', marginBottom: '1rem' }}>search_off</span>
                <p style={{ color: 'var(--text-muted)' }}>Aucun profil ne correspond à vos critères de recherche.</p>
              </div>
            )}
          </div>

        </main>


        {/* RIGHT COLUMN (Widgets) */}
        <aside className="sidebar-right" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Sujets Populaires */}
          <div className="corp-card" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, #e6f0fa 0%, #f4f8fc 100%)', border: 'none' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--primary-dark)', marginBottom: '1rem', borderBottom: '1px solid rgba(30, 82, 63, 0.1)', paddingBottom: '0.5rem' }}>
              Sujets Populaires
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {['Développement Web', 'Data Science', 'Marketing Digital', 'Ressources Humaines', 'Finance', 'Design UX/UI'].map(sujet => (
                <span key={sujet} style={{
                  backgroundColor: 'rgba(30, 82, 63, 0.1)',
                  color: 'var(--primary-dark)',
                  padding: '0.3rem 0.8rem',
                  borderRadius: '16px',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(30, 82, 63, 0.2)'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(30, 82, 63, 0.1)'}
                >
                  {sujet}
                </span>
              ))}
            </div>
          </div>

          {/* Événements à Venir */}
          <div className="corp-card" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, #fce8e6 0%, #fdf5f4 100%)', border: 'none' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--primary-dark)', marginBottom: '1rem', borderBottom: '1px solid rgba(30, 82, 63, 0.1)', paddingBottom: '0.5rem' }}>
              Événements à Venir
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.8rem' }}>
                <div style={{ backgroundColor: 'var(--primary-dark)', color: 'white', borderRadius: '8px', padding: '0.5rem', textAlign: 'center', minWidth: '50px' }}>
                  <div style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>Oct</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>12</div>
                </div>
                <div>
                  <h4 style={{ margin: '0 0 0.2rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Forum de l'Emploi</h4>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>En ligne • 10h00</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.8rem' }}>
                <div style={{ backgroundColor: '#e5ebe9', color: 'var(--primary-dark)', border: '1px solid var(--primary-dark)', borderRadius: '8px', padding: '0.5rem', textAlign: 'center', minWidth: '50px' }}>
                  <div style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>Oct</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>28</div>
                </div>
                <div>
                  <h4 style={{ margin: '0 0 0.2rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Atelier CV & Lettre</h4>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Campus 1J1E • 14h00</p>
                </div>
              </div>
            </div>
            <button style={{ width: '100%', background: 'transparent', border: 'none', color: 'var(--accent)', fontWeight: 'bold', fontSize: '0.85rem', marginTop: '1rem', cursor: 'pointer', textAlign: 'center', transition: 'color 0.2s' }}
              onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-dark)'}
              onMouseOut={(e) => e.currentTarget.style.color = 'var(--accent)'}>
              Voir tous les événements
            </button>
          </div>

          {/* Formations & Ateliers */}
          <div className="corp-card" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, #fff3e0 0%, #fff9f2 100%)', border: 'none' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--primary-dark)', marginBottom: '1rem', borderBottom: '1px solid rgba(30, 82, 63, 0.1)', paddingBottom: '0.5rem' }}>
              Formations & Ateliers
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                <div style={{ width: '45px', height: '35px', backgroundColor: '#e5ebe9', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span className="material-symbols-outlined" style={{ color: 'var(--primary-dark)', fontSize: '20px' }}>play_circle</span>
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: '0 0 0.2rem', fontSize: '0.85rem', color: 'var(--text-main)' }}>Préparer un entretien</h4>
                  <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-muted)' }}>Vidéo • 15 min</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                <div style={{ width: '45px', height: '35px', backgroundColor: '#e5ebe9', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span className="material-symbols-outlined" style={{ color: 'var(--primary-dark)', fontSize: '20px' }}>article</span>
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: '0 0 0.2rem', fontSize: '0.85rem', color: 'var(--text-main)' }}>Les 10 soft-skills utiles</h4>
                  <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-muted)' }}>Article • Lecture 5 min</p>
                </div>
              </div>
            </div>
          </div>

        </aside>

      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .dashboard-grid {
          grid-template-columns: 260px 1fr 280px;
        }
        @media (max-width: 1024px) {
          .dashboard-grid {
            grid-template-columns: 240px 1fr;
          }
          .sidebar-right {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
          .sidebar-left, .sidebar-right {
            display: none !important;
          }
        }
        @media (max-width: 480px) {
          .feed-actions {
            flex-direction: column !important;
            gap: 0.5rem !important;
          }
          .feed-actions > * {
            width: 100% !important;
            justify-content: center;
          }
        }
      `}} />
    </div>
  )
}
