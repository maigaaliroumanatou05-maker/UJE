import React from 'react'

export interface CVData {
  profile: any;
  studentProfile: any;
  educations: any[];
  experiences: any[];
  skills: any[];
}

// 1. MODERN TEMPLATE (1J1E Style)
export function ModernCV({ data }: { data: CVData }) {
  const { profile, studentProfile, educations, experiences, skills } = data
  const hardSkills = skills.filter((s: any) => s.type === 'hard_skill')
  const otherSkills = skills.filter((s: any) => s.type !== 'hard_skill')

  return (
    <div style={{ display: 'flex', minHeight: '800px', backgroundColor: '#fff', boxShadow: '0 0 20px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
      
      {/* LEFT COLUMN */}
      <div style={{ width: '35%', backgroundColor: 'var(--primary-dark)', color: '#fff', padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          {profile.avatar_url ? (
            <img src={profile.avatar_url} alt="Profile" style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', border: '3px solid rgba(255,255,255,0.2)' }} />
          ) : (
            <div style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', border: '3px solid rgba(255,255,255,0.2)' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '60px', color: '#fff' }}>person</span>
            </div>
          )}
        </div>
        
        <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '0.5rem', marginBottom: '1rem', color: 'var(--accent)', textTransform: 'uppercase', fontSize: '1rem', letterSpacing: '1px' }}>Contact</h3>
        <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', marginBottom: '0.5rem' }}><span className="material-symbols-outlined" style={{ fontSize: '18px' }}>phone</span> {profile.phone}</p>
        <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', marginBottom: '0.5rem' }}><span className="material-symbols-outlined" style={{ fontSize: '18px' }}>location_on</span> {profile.location}</p>

        {(studentProfile.github_url || studentProfile.linkedin_url || studentProfile.portfolio_url) && (
          <div style={{ marginTop: '2rem' }}>
            <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '0.5rem', marginBottom: '1rem', color: 'var(--accent)', textTransform: 'uppercase', fontSize: '1rem', letterSpacing: '1px' }}>Réseaux</h3>
            {studentProfile.github_url && <a href={studentProfile.github_url} style={{ display: 'block', color: '#fff', fontSize: '0.9rem', marginBottom: '0.5rem', textDecoration: 'none' }}>GitHub</a>}
            {studentProfile.linkedin_url && <a href={studentProfile.linkedin_url} style={{ display: 'block', color: '#fff', fontSize: '0.9rem', marginBottom: '0.5rem', textDecoration: 'none' }}>LinkedIn</a>}
            {studentProfile.portfolio_url && <a href={studentProfile.portfolio_url} style={{ display: 'block', color: '#fff', fontSize: '0.9rem', marginBottom: '0.5rem', textDecoration: 'none' }}>Portfolio</a>}
          </div>
        )}

        <div style={{ marginTop: '2rem' }}>
          <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '0.5rem', marginBottom: '1rem', color: 'var(--accent)', textTransform: 'uppercase', fontSize: '1rem', letterSpacing: '1px' }}>Hard Skills</h3>
          {hardSkills.map((s: any) => (
            <div key={s.id} style={{ marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              <strong style={{ display: 'block' }}>{s.name}</strong>
              <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>{s.level}</span>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div style={{ width: '65%', padding: '3rem 2rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-dark)', margin: '0 0 0.5rem', textTransform: 'uppercase' }}>
          {profile.first_name} {profile.last_name}
        </h1>
        {studentProfile.major && (
          <h2 style={{ fontSize: '1.2rem', color: 'var(--text-muted)', margin: '0 0 2rem', fontWeight: 'normal' }}>
            Étudiant en {studentProfile.major}
          </h2>
        )}

        {studentProfile.ai_bio && (
          <div style={{ marginBottom: '2.5rem' }}>
            <p style={{ color: '#444', lineHeight: 1.6, fontStyle: 'italic' }}>"{studentProfile.ai_bio}"</p>
          </div>
        )}

        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ color: 'var(--primary-dark)', borderBottom: '2px solid var(--primary-dark)', paddingBottom: '0.5rem', marginBottom: '1.5rem', textTransform: 'uppercase', fontSize: '1.1rem' }}>
            Expériences & Projets
          </h3>
          {experiences.filter((exp: any) => exp.is_in_portfolio).map((exp: any) => (
            <div key={exp.id} style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h4 style={{ margin: 0, fontSize: '1.1rem', color: '#333' }}>{exp.title}</h4>
                <span style={{ fontSize: '0.9rem', color: 'var(--primary-dark)', fontWeight: 'bold' }}>{new Date(exp.start_date).getFullYear()}</span>
              </div>
              <p style={{ margin: '0.2rem 0', fontStyle: 'italic', color: '#666', fontSize: '0.9rem' }}>{exp.type}</p>
              {exp.description && <p style={{ margin: '0.5rem 0 0', color: '#555', fontSize: '0.9rem', lineHeight: 1.5 }}>{exp.description}</p>}
            </div>
          ))}
        </div>

        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ color: 'var(--primary-dark)', borderBottom: '2px solid var(--primary-dark)', paddingBottom: '0.5rem', marginBottom: '1.5rem', textTransform: 'uppercase', fontSize: '1.1rem' }}>
            Formations
          </h3>
          {educations.map((edu: any) => (
            <div key={edu.id} style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h4 style={{ margin: 0, fontSize: '1.1rem', color: '#333' }}>{edu.degree}</h4>
                <span style={{ fontSize: '0.9rem', color: 'var(--primary-dark)', fontWeight: 'bold' }}>{edu.start_year} - {edu.end_year}</span>
              </div>
              <p style={{ margin: '0.2rem 0 0', color: '#666', fontSize: '0.9rem' }}>{edu.school}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

// 2. MINIMALIST TEMPLATE
export function MinimalistCV({ data }: { data: CVData }) {
  const { profile, studentProfile, educations, experiences, skills } = data

  return (
    <div style={{ minHeight: '800px', backgroundColor: '#fff', boxShadow: '0 0 20px rgba(0,0,0,0.1)', padding: '4rem' }}>
      
      <div style={{ textAlign: 'center', borderBottom: '1px solid #ddd', paddingBottom: '2rem', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '3rem', color: '#111', margin: '0 0 1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
          {profile.first_name} {profile.last_name}
        </h1>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', color: '#555', fontSize: '0.9rem' }}>
          {profile.phone && <span>{profile.phone}</span>}
          {profile.location && <span>{profile.location}</span>}
          {studentProfile.linkedin_url && <a href={studentProfile.linkedin_url} style={{ color: '#555', textDecoration: 'none' }}>LinkedIn</a>}
          {studentProfile.github_url && <a href={studentProfile.github_url} style={{ color: '#555', textDecoration: 'none' }}>GitHub</a>}
        </div>
      </div>

      {studentProfile.ai_bio && (
        <div style={{ marginBottom: '3rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto 3rem' }}>
          <p style={{ color: '#333', lineHeight: 1.8, fontSize: '1rem' }}>{studentProfile.ai_bio}</p>
        </div>
      )}

      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ color: '#111', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '1.2rem', marginBottom: '1.5rem' }}>Expériences</h3>
        {experiences.filter((exp: any) => exp.is_in_portfolio).map((exp: any) => (
          <div key={exp.id} style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
              <h4 style={{ margin: 0, fontSize: '1.1rem', color: '#111' }}>{exp.title} <span style={{ fontWeight: 'normal', color: '#666', fontStyle: 'italic' }}>- {exp.type}</span></h4>
              <span style={{ fontSize: '0.9rem', color: '#111' }}>{new Date(exp.start_date).getFullYear()}</span>
            </div>
            {exp.description && <p style={{ margin: 0, color: '#444', fontSize: '0.95rem', lineHeight: 1.6 }}>{exp.description}</p>}
          </div>
        ))}
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ color: '#111', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '1.2rem', marginBottom: '1.5rem' }}>Formations</h3>
        {educations.map((edu: any) => (
          <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div>
              <h4 style={{ margin: 0, fontSize: '1rem', color: '#111' }}>{edu.degree}</h4>
              <p style={{ margin: '0.2rem 0 0', color: '#555', fontSize: '0.9rem' }}>{edu.school}</p>
            </div>
            <span style={{ fontSize: '0.9rem', color: '#555' }}>{edu.start_year} - {edu.end_year}</span>
          </div>
        ))}
      </div>

      <div>
        <h3 style={{ color: '#111', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '1.2rem', marginBottom: '1.5rem' }}>Compétences</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          {skills.map((s: any) => (
            <span key={s.id} style={{ border: '1px solid #ddd', padding: '0.4rem 1rem', borderRadius: '4px', fontSize: '0.9rem', color: '#333' }}>
              {s.name}
            </span>
          ))}
        </div>
      </div>

    </div>
  )
}

// 3. CREATIVE TEMPLATE
export function CreativeCV({ data }: { data: CVData }) {
  const { profile, studentProfile, educations, experiences, skills } = data
  const hardSkills = skills.filter((s: any) => s.type === 'hard_skill')
  const otherSkills = skills.filter((s: any) => s.type !== 'hard_skill')

  return (
    <div style={{ minHeight: '800px', backgroundColor: '#fff', boxShadow: '0 0 20px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
      
      {/* HEADER */}
      <div style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, #4c2c72 100%)', padding: '3rem 2rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '2rem' }}>
        {profile.avatar_url && (
          <img src={profile.avatar_url} alt="Profile" style={{ width: '100px', height: '100px', borderRadius: '20px', objectFit: 'cover', border: '3px solid rgba(255,255,255,0.3)', boxShadow: '0 8px 16px rgba(0,0,0,0.2)' }} />
        )}
        <div>
          <h1 style={{ fontSize: '3rem', margin: '0 0 0.5rem', fontWeight: '900', letterSpacing: '-1px' }}>{profile.first_name} {profile.last_name}</h1>
          <p style={{ margin: 0, fontSize: '1.2rem', opacity: 0.9 }}>{studentProfile.major || 'Développeur / Concepteur'}</p>
        </div>
      </div>

      <div style={{ display: 'flex' }}>
        {/* LEFT COLUMN */}
        <div style={{ width: '35%', backgroundColor: '#f9fbfc', padding: '2rem', borderRight: '1px solid #eee' }}>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#4c2c72', fontSize: '1.2rem', borderBottom: '2px solid #e1d5ef', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Contact</h3>
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#555', marginBottom: '0.5rem' }}><span className="material-symbols-outlined" style={{ fontSize: '18px' }}>phone</span> {profile.phone}</p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#555', marginBottom: '0.5rem' }}><span className="material-symbols-outlined" style={{ fontSize: '18px' }}>location_on</span> {profile.location}</p>
            
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {studentProfile.github_url && <a href={studentProfile.github_url} style={{ padding: '0.3rem 0.8rem', backgroundColor: '#eee', borderRadius: '15px', color: '#333', fontSize: '0.8rem', textDecoration: 'none' }}>GitHub</a>}
              {studentProfile.linkedin_url && <a href={studentProfile.linkedin_url} style={{ padding: '0.3rem 0.8rem', backgroundColor: '#eee', borderRadius: '15px', color: '#333', fontSize: '0.8rem', textDecoration: 'none' }}>LinkedIn</a>}
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#4c2c72', fontSize: '1.2rem', borderBottom: '2px solid #e1d5ef', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Langues & Soft Skills</h3>
            {otherSkills.map((s: any) => (
              <div key={s.id} style={{ marginBottom: '0.8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#333', marginBottom: '0.2rem' }}>
                  <strong>{s.name}</strong> <span>{s.level}</span>
                </div>
                <div style={{ height: '4px', backgroundColor: '#e1d5ef', borderRadius: '2px' }}>
                  <div style={{ height: '100%', backgroundColor: '#4c2c72', width: s.level === 'Courant' || s.level === 'Maîtrisé' ? '90%' : '50%', borderRadius: '2px' }}></div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 style={{ color: '#4c2c72', fontSize: '1.2rem', borderBottom: '2px solid #e1d5ef', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Formations</h3>
            {educations.map((edu: any) => (
              <div key={edu.id} style={{ marginBottom: '1rem' }}>
                <h4 style={{ margin: 0, fontSize: '1rem', color: '#333' }}>{edu.degree}</h4>
                <p style={{ margin: '0.2rem 0', color: '#777', fontSize: '0.85rem' }}>{edu.school}</p>
                <span style={{ fontSize: '0.8rem', color: '#999', fontWeight: 'bold' }}>{edu.start_year} - {edu.end_year}</span>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div style={{ width: '65%', padding: '2rem' }}>
          
          {studentProfile.ai_bio && (
            <div style={{ marginBottom: '3rem' }}>
              <h3 style={{ color: 'var(--primary-dark)', fontSize: '1.4rem', marginBottom: '1rem' }}>À propos de moi</h3>
              <p style={{ color: '#555', lineHeight: 1.7, fontSize: '1rem' }}>{studentProfile.ai_bio}</p>
            </div>
          )}

          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ color: 'var(--primary-dark)', fontSize: '1.4rem', marginBottom: '1.5rem' }}>Projets & Expériences</h3>
            {experiences.filter((exp: any) => exp.is_in_portfolio).map((exp: any) => (
              <div key={exp.id} style={{ marginBottom: '2rem', position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px solid var(--accent)' }}>
                <div style={{ position: 'absolute', left: '-6px', top: '5px', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--accent)' }}></div>
                <h4 style={{ margin: '0 0 0.3rem', fontSize: '1.2rem', color: '#222' }}>{exp.title}</h4>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--primary-dark)', fontWeight: 'bold', backgroundColor: 'var(--bg-light)', padding: '0.2rem 0.6rem', borderRadius: '12px' }}>{exp.type}</span>
                  <span style={{ fontSize: '0.9rem', color: '#777' }}>{new Date(exp.start_date).getFullYear()}</span>
                </div>
                {exp.description && <p style={{ margin: 0, color: '#555', fontSize: '0.95rem', lineHeight: 1.6 }}>{exp.description}</p>}
              </div>
            ))}
          </div>

          <div>
            <h3 style={{ color: 'var(--primary-dark)', fontSize: '1.4rem', marginBottom: '1.5rem' }}>Expertise Technique</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              {hardSkills.map((s: any) => (
                <span key={s.id} style={{ backgroundColor: 'var(--primary-dark)', color: '#fff', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.9rem', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
                  {s.name}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}
