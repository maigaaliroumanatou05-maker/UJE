import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import ReactMarkdown from 'react-markdown'

export default async function TalentPortfolioPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  // Fetch the student profile
  const { data: student, error: studentError } = await supabase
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
    .eq('id', params.id)
    .single()

  if (studentError) {
    if (studentError.code === '42703') {
      return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-app)', padding: '2rem' }}>
          <div className="corp-card" style={{ padding: '3rem', maxWidth: '600px', textAlign: 'center' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '48px', color: 'var(--accent)', marginBottom: '1rem' }}>warning</span>
            <h1 style={{ fontSize: '1.5rem', color: 'var(--primary-dark)', marginBottom: '1rem' }}>Mise à jour de la base de données requise</h1>
            <p style={{ color: 'var(--text-main)', marginBottom: '2rem' }}>
              Une nouvelle fonctionnalité a été ajoutée (Publication de CV). Pour y accéder, vous devez exécuter le script de mise à jour dans votre base de données Supabase.
            </p>
            <div style={{ backgroundColor: 'var(--bg-light)', padding: '1rem', borderRadius: '8px', textAlign: 'left', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <strong>Action à réaliser :</strong><br/>
              1. Allez sur Supabase (SQL Editor)<br/>
              2. Ouvrez le fichier <code>database/cv_builder_setup_2.sql</code><br/>
              3. Cliquez sur "Run" pour ajouter les nouvelles colonnes.
            </div>
            <Link href="/dashboard" className="btn btn-outline" style={{ marginTop: '2rem', display: 'inline-block' }}>Retour au tableau de bord</Link>
          </div>
        </div>
      )
    }
    notFound()
  }
  
  if (!student || !student.privacy_portfolio) {
    notFound()
  }

  // Fetch the student's validated/portfolio experiences
  const { data: experiences } = await supabase
    .from('experiences')
    .select(`
      id,
      title,
      type,
      start_date,
      end_date,
      description,
      is_in_portfolio
    `)
    .eq('student_id', params.id)
    .eq('is_in_portfolio', true)
    .order('start_date', { ascending: false })

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-app)', paddingBottom: '4rem' }}>
      {/* Header */}
      <header style={{ backgroundColor: 'var(--primary-dark)', color: '#fff', padding: '4rem 0' }}>
        <div className="container">
          <Link href="/talents" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_back</span>
            Retour à l'annuaire
          </Link>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <div style={{
              width: '100px', height: '100px', borderRadius: '50%',
              background: 'var(--bg-light)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', flexShrink: 0, overflow: 'hidden'
            }}>
              {student.profiles?.avatar_url ? (
                <img src={student.profiles.avatar_url} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span className="material-symbols-outlined" style={{ color: 'var(--primary-dark)', fontSize: '50px' }}>person</span>
              )}
            </div>
            <div>
              <h1 style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0 0 0.5rem 0' }}>
                {student.profiles?.first_name} {student.profiles?.last_name}
              </h1>
              <p style={{ fontSize: '1.2rem', margin: 0, color: 'var(--accent)', fontWeight: 'bold', marginBottom: '1rem' }}>
                {student.status || 'Étudiant'}
              </p>
              {student.is_cv_published && (
                <Link href={`/cv/${params.id}`} className="btn" style={{ backgroundColor: 'white', color: 'var(--primary-dark)', border: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="material-symbols-outlined">visibility</span>
                  Voir son CV complet
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingTop: '3rem' }}>
        <div className="grid-content-sidebar" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          
          {/* Main Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* AI Bio Section */}
            <div className="corp-card" style={{ padding: '2rem' }}>
              <h2 style={{ color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 1.5rem 0', borderBottom: '2px solid var(--border-light)', paddingBottom: '1rem' }}>
                <span className="material-symbols-outlined">auto_awesome</span>
                Curriculum Vitae
              </h2>
              {student.ai_bio ? (
                <div className="markdown-content" style={{ lineHeight: '1.6', color: 'var(--text-main)' }}>
                  <ReactMarkdown>{student.ai_bio}</ReactMarkdown>
                </div>
              ) : (
                <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Cet étudiant n'a pas encore généré sa présentation professionnelle.</p>
              )}
            </div>

            {/* Carnet d'Expérience (Portfolio) */}
            <div className="corp-card">
              <h2 style={{ color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 1.5rem 0' }}>
                <span className="material-symbols-outlined">menu_book</span>
                Carnet d'Expérience
              </h2>
              
              {experiences && experiences.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {experiences.map((exp: any) => (
                    <div key={exp.id} style={{ borderLeft: '3px solid var(--accent)', paddingLeft: '1.5rem', position: 'relative' }}>
                      <div style={{ position: 'absolute', left: '-8px', top: '0', width: '13px', height: '13px', borderRadius: '50%', backgroundColor: 'var(--accent)' }}></div>
                      <h3 style={{ margin: '0 0 0.2rem 0', color: 'var(--primary-dark)' }}>{exp.title}</h3>
                      <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>{exp.type}</span> • {new Date(exp.start_date).toLocaleDateString('fr-FR')} {exp.end_date ? `- ${new Date(exp.end_date).toLocaleDateString('fr-FR')}` : ''}
                      </p>
                      {exp.description && (
                        <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: '1.5' }}>
                          {exp.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Aucune expérience publique dans le carnet pour le moment.</p>
              )}
            </div>

          </div>

          {/* Sidebar */}
          <div>
            <div className="corp-card sidebar-sticky">
              <h3 style={{ color: 'var(--primary-dark)', margin: '0 0 1rem 0' }}>Informations Académiques</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold' }}>École / Université</p>
                  <p style={{ margin: 0, color: 'var(--text-main)', fontWeight: '500' }}>{student.school || 'Non renseigné'}</p>
                </div>
                <div>
                  <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold' }}>Filière</p>
                  <p style={{ margin: 0, color: 'var(--text-main)', fontWeight: '500' }}>{student.major || 'Non renseigné'}</p>
                </div>
                <div>
                  <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold' }}>Niveau</p>
                  <p style={{ margin: 0, color: 'var(--text-main)', fontWeight: '500' }}>{student.level || 'Non renseigné'}</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  )
}
