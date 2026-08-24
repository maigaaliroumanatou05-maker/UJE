import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'
import { ModernCV, MinimalistCV, CreativeCV } from '../../../components/cv-templates/CVTemplates'
import Link from 'next/link'

export default async function PublicCVPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  // Fetch the student profile
  const { data: student, error: studentError } = await supabase
    .from('student_profiles')
    .select(`
      *,
      profiles (
        first_name,
        last_name,
        avatar_url,
        phone,
        location
      )
    `)
    .eq('id', params.id)
    .single()

  if (studentError) {
    if (studentError.code === '42703') {
      return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-app)', padding: '2rem' }}>
          <div className="corp-card" style={{ padding: '3rem', maxWidth: '600px', textAlign: 'center' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '48px', color: 'var(--accent)', margin: '0 auto 1rem' }}>warning</span>
            <h1 style={{ fontSize: '1.5rem', color: 'var(--primary-dark)', marginBottom: '1rem' }}>Mise à jour de la base de données requise</h1>
            <p style={{ color: 'var(--text-main)', marginBottom: '2rem' }}>
              Pour afficher ce CV, vous devez exécuter le script de mise à jour dans votre base de données Supabase.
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

  if (!student || !student.is_cv_published) {
    notFound()
  }

  // Fetch other data
  const { data: educations } = await supabase.from('educations').select('*').eq('student_id', params.id).order('end_year', { ascending: false })
  const { data: experiences } = await supabase.from('experiences').select('*').eq('student_id', params.id).order('start_date', { ascending: false })
  const { data: student_skills } = await supabase.from('student_skills').select('*, skills(*)').eq('student_id', params.id)
  
  const skills = student_skills?.map((sk: any) => ({
    id: sk.id,
    name: sk.skills.name,
    level: sk.level,
    type: sk.type
  })) || []

  const data = {
    profile: student.profiles,
    studentProfile: student,
    educations: educations || [],
    experiences: experiences || [],
    skills: skills
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f4f7f6', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', marginBottom: '2rem', display: 'flex', justifyContent: 'flex-start' }}>
        <Link href={`/talents/${params.id}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--primary-dark)', fontWeight: 'bold' }}>
          <span className="material-symbols-outlined">arrow_back</span>
          Retour au profil
        </Link>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {student.cv_template === 'modern' && <ModernCV data={data} />}
        {student.cv_template === 'minimalist' && <MinimalistCV data={data} />}
        {student.cv_template === 'creative' && <CreativeCV data={data} />}
        {/* Default fallback */}
        {!['modern', 'minimalist', 'creative'].includes(student.cv_template) && <ModernCV data={data} />}
      </div>
    </div>
  )
}
