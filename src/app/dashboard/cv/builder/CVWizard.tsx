'use client'

import { useState } from 'react'
import Link from 'next/link'
import { savePersonalInfo, saveBio, addEducation, deleteEducation, toggleExperienceVisibility, addSkill, deleteSkill, saveSocialLinks, publishCV } from './actions'
import { ModernCV, MinimalistCV, CreativeCV } from '../../../../components/cv-templates/CVTemplates'
export default function CVWizard({ initialData }: { initialData: any }) {
  const profile = initialData.profile || {}
  const studentProfile = initialData.studentProfile || {}

  const [currentStep, setCurrentStep] = useState(1)
  const [selectedTemplate, setSelectedTemplate] = useState(studentProfile.cv_template || 'modern')
  const totalSteps = 8

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, totalSteps))
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1))

  const educations = initialData.educations || []
  const experiences = initialData.experiences || []
  const skills = initialData.skills || []

  const hardSkills = skills.filter((s: any) => s.type === 'hard_skill')
  const otherSkills = skills.filter((s: any) => s.type !== 'hard_skill')

  const handlePublish = async () => {
    await publishCV(selectedTemplate)
    alert("Félicitations, votre CV est maintenant publié avec le modèle " + selectedTemplate + " !")
    window.location.href = '/dashboard/profile'
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', color: 'var(--primary-dark)', margin: 0, fontWeight: '800' }}>Création du CV</h1>
        <Link href="/dashboard/cv" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 'bold' }}>
          Quitter
        </Link>
      </div>

      {/* Progress Bar */}
      <div style={{ marginBottom: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 'bold' }}>
          <span>Étape {currentStep} sur {totalSteps}</span>
          <span>{Math.round((currentStep / totalSteps) * 100)}%</span>
        </div>
        <div style={{ height: '8px', backgroundColor: 'var(--border-light)', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ 
            height: '100%', 
            backgroundColor: 'var(--primary-dark)', 
            width: `${(currentStep / totalSteps) * 100}%`,
            transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
          }}></div>
        </div>
      </div>

      <div className="corp-card" style={{ padding: '3rem 2rem', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
        
        {/* STEP 1 */}
        {currentStep === 1 && (
          <div>
            <h2 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem', fontSize: '1.5rem' }}>1. Informations Personnelles</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Vérifiez et complétez vos coordonnées de contact.</p>
            
            <form action={savePersonalInfo} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Prénom</label>
                  <input type="text" name="first_name" defaultValue={profile.first_name} className="input-field" required />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Nom</label>
                  <input type="text" name="last_name" defaultValue={profile.last_name} className="input-field" required />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Téléphone</label>
                  <input type="text" name="phone" defaultValue={profile.phone} className="input-field" placeholder="+228 99 00 00 00" />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Ville / Localisation</label>
                  <input type="text" name="location" defaultValue={profile.location} className="input-field" placeholder="Ex: Lomé, Togo" />
                </div>
              </div>
              <button type="submit" className="btn btn-outline" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>Enregistrer les infos</button>
            </form>
          </div>
        )}

        {/* STEP 2 */}
        {currentStep === 2 && (
          <div>
            <h2 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem', fontSize: '1.5rem' }}>2. Profil & Objectif</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Rédigez une courte biographie qui sera affichée en haut de votre CV.</p>
            
            <form action={saveBio} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Votre accroche</label>
              <textarea 
                name="ai_bio" 
                defaultValue={studentProfile.ai_bio} 
                className="input-field" 
                rows={5} 
                placeholder="Étudiant(e) passionné(e) par..." 
                required 
              />
              <button type="submit" className="btn btn-outline" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>Enregistrer la bio</button>
            </form>
          </div>
        )}

        {/* STEP 3 */}
        {currentStep === 3 && (
          <div>
            <h2 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem', fontSize: '1.5rem' }}>3. Formations</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Ajoutez vos diplômes et votre parcours scolaire.</p>
            
            <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {educations.map((edu: any) => (
                <div key={edu.id} style={{ padding: '1rem', border: '1px solid var(--border-light)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ margin: '0 0 0.3rem', color: 'var(--primary-dark)' }}>{edu.degree}</h4>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>{edu.school} • {edu.start_year} - {edu.end_year}</p>
                  </div>
                  <button onClick={() => deleteEducation(edu.id)} style={{ background: 'transparent', border: 'none', color: 'red', cursor: 'pointer' }}>
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              ))}
              {educations.length === 0 && <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Aucune formation ajoutée.</p>}
            </div>

            <form action={addEducation} style={{ padding: '1.5rem', backgroundColor: '#f9fbfc', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h4 style={{ margin: 0, color: 'var(--primary-dark)' }}>Ajouter une formation</h4>
              <input type="text" name="degree" placeholder="Diplôme (ex: Baccalauréat)" className="input-field" required />
              <input type="text" name="school" placeholder="Établissement (ex: Lycée X)" className="input-field" required />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input type="text" name="start_year" placeholder="Année début (ex: 2021)" className="input-field" />
                <input type="text" name="end_year" placeholder="Année fin (ex: 2024)" className="input-field" />
              </div>
              <button type="submit" className="btn btn-outline" style={{ alignSelf: 'flex-start' }}>Ajouter</button>
            </form>
          </div>
        )}

        {/* STEP 4 */}
        {currentStep === 4 && (
          <div>
            <h2 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem', fontSize: '1.5rem' }}>4. Expériences & Projets</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Cochez les projets de votre carnet d'expérience que vous souhaitez afficher sur votre CV public.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {experiences.map((exp: any) => (
                <div key={exp.id} style={{ padding: '1rem', border: '1px solid var(--border-light)', borderRadius: '8px', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <input 
                    type="checkbox" 
                    defaultChecked={exp.is_in_portfolio} 
                    onChange={(e) => toggleExperienceVisibility(exp.id, e.target.checked)}
                    style={{ width: '20px', height: '20px' }}
                  />
                  <div>
                    <h4 style={{ margin: '0 0 0.3rem', color: 'var(--primary-dark)' }}>{exp.title}</h4>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>{new Date(exp.start_date).getFullYear()} • {exp.type}</p>
                  </div>
                </div>
              ))}
              {experiences.length === 0 && (
                <div style={{ textAlign: 'center', padding: '2rem', backgroundColor: '#f9fbfc', borderRadius: '8px' }}>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Votre carnet est vide.</p>
                  <Link href="/dashboard/carnet" className="btn btn-outline">
                    Ajouter une expérience dans mon carnet
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 5 */}
        {currentStep === 5 && (
          <div>
            <h2 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem', fontSize: '1.5rem' }}>5. Compétences Techniques</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Quels langages et outils maîtrisez-vous ?</p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
              {hardSkills.map((skill: any) => (
                <div key={skill.id} style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--bg-light)', color: 'var(--primary-dark)', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>
                  {skill.name} ({skill.level})
                  <button onClick={() => deleteSkill(skill.id)} style={{ background: 'transparent', border: 'none', color: 'red', cursor: 'pointer', display: 'flex', padding: 0 }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>close</span>
                  </button>
                </div>
              ))}
            </div>

            <form action={addSkill} style={{ padding: '1.5rem', backgroundColor: '#f9fbfc', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input type="hidden" name="type" value="hard_skill" />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input type="text" name="name" placeholder="Ex: React, HTML, CSS..." className="input-field" style={{ flex: 2 }} required />
                <select name="level" className="input-field" style={{ flex: 1 }} required>
                  <option value="Maîtrisé">Maîtrisé</option>
                  <option value="En apprentissage">En apprentissage</option>
                  <option value="Débutant">Débutant</option>
                </select>
              </div>
              <button type="submit" className="btn btn-outline" style={{ alignSelf: 'flex-start' }}>Ajouter</button>
            </form>
          </div>
        )}

        {/* STEP 6 */}
        {currentStep === 6 && (
          <div>
            <h2 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem', fontSize: '1.5rem' }}>6. Langues & Soft Skills</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Ajoutez vos qualités (Autonomie, Esprit d'équipe) et les langues parlées.</p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
              {otherSkills.map((skill: any) => (
                <div key={skill.id} style={{ padding: '0.5rem 1rem', backgroundColor: skill.type === 'language' ? '#e6f0fa' : '#fff3e0', color: 'var(--primary-dark)', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>
                  {skill.name} ({skill.level})
                  <button onClick={() => deleteSkill(skill.id)} style={{ background: 'transparent', border: 'none', color: 'red', cursor: 'pointer', display: 'flex', padding: 0 }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>close</span>
                  </button>
                </div>
              ))}
            </div>

            <form action={addSkill} style={{ padding: '1.5rem', backgroundColor: '#f9fbfc', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input type="text" name="name" placeholder="Ex: Anglais, ou Autonomie..." className="input-field" style={{ flex: 2 }} required />
                <select name="type" className="input-field" style={{ flex: 1 }} required>
                  <option value="language">Langue</option>
                  <option value="soft_skill">Qualité (Soft Skill)</option>
                </select>
                <select name="level" className="input-field" style={{ flex: 1 }} required>
                  <option value="Courant">Courant</option>
                  <option value="Moyen">Moyen</option>
                  <option value="Débutant">Débutant</option>
                </select>
              </div>
              <button type="submit" className="btn btn-outline" style={{ alignSelf: 'flex-start' }}>Ajouter</button>
            </form>
          </div>
        )}

        {/* STEP 7 */}
        {currentStep === 7 && (
          <div>
            <h2 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem', fontSize: '1.5rem' }}>7. Liens & Réseaux Sociaux</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Ajoutez vos profils en ligne. Ces champs sont optionnels.</p>
            
            <form action={saveSocialLinks} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Profil GitHub</label>
                <input type="url" name="github_url" defaultValue={studentProfile.github_url} className="input-field" placeholder="https://github.com/votre_profil" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Profil LinkedIn</label>
                <input type="url" name="linkedin_url" defaultValue={studentProfile.linkedin_url} className="input-field" placeholder="https://linkedin.com/in/votre_profil" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Lien vers votre Portfolio</label>
                <input type="url" name="portfolio_url" defaultValue={studentProfile.portfolio_url} className="input-field" placeholder="https://mon-portfolio.com" />
              </div>
              <button type="submit" className="btn btn-outline" style={{ alignSelf: 'flex-start' }}>Sauvegarder les liens</button>
            </form>
          </div>
        )}

        {/* STEP 8 */}
        {currentStep === 8 && (
          <div>
            <h2 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem', fontSize: '1.5rem' }}>8. Aperçu & Publication</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Voici un résumé rapide de votre CV. Si tout est correct, vous pouvez le publier.</p>
            
            <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button 
                onClick={() => setSelectedTemplate('modern')}
                style={{ padding: '0.8rem 1.5rem', borderRadius: '8px', border: selectedTemplate === 'modern' ? '2px solid var(--primary-dark)' : '1px solid #ccc', backgroundColor: selectedTemplate === 'modern' ? '#eefdf5' : '#fff', cursor: 'pointer', fontWeight: 'bold', color: 'var(--primary-dark)' }}
              >
                Moderne
              </button>
              <button 
                onClick={() => setSelectedTemplate('minimalist')}
                style={{ padding: '0.8rem 1.5rem', borderRadius: '8px', border: selectedTemplate === 'minimalist' ? '2px solid var(--primary-dark)' : '1px solid #ccc', backgroundColor: selectedTemplate === 'minimalist' ? '#eefdf5' : '#fff', cursor: 'pointer', fontWeight: 'bold', color: '#333' }}
              >
                Minimaliste
              </button>
              <button 
                onClick={() => setSelectedTemplate('creative')}
                style={{ padding: '0.8rem 1.5rem', borderRadius: '8px', border: selectedTemplate === 'creative' ? '2px solid var(--primary-dark)' : '1px solid #ccc', backgroundColor: selectedTemplate === 'creative' ? '#eefdf5' : '#fff', cursor: 'pointer', fontWeight: 'bold', color: '#4c2c72' }}
              >
                Créatif
              </button>
            </div>

            <div style={{ transform: 'scale(0.9)', transformOrigin: 'top center' }}>
              {selectedTemplate === 'modern' && <ModernCV data={initialData} />}
              {selectedTemplate === 'minimalist' && <MinimalistCV data={initialData} />}
              {selectedTemplate === 'creative' && <CreativeCV data={initialData} />}
            </div>
            
          </div>
        )}

        {/* Navigation Buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '3rem' }}>
          <button 
            onClick={prevStep} 
            disabled={currentStep === 1}
            className="btn btn-outline"
            style={{ opacity: currentStep === 1 ? 0.5 : 1, cursor: currentStep === 1 ? 'not-allowed' : 'pointer' }}
          >
            Précédent
          </button>
          
          {currentStep < totalSteps ? (
            <button onClick={nextStep} className="btn" style={{ backgroundColor: 'var(--primary-dark)', color: 'white', border: 'none' }}>
              Étape suivante
            </button>
          ) : (
            <button onClick={handlePublish} className="btn btn-accent" style={{ color: 'white', border: 'none' }}>
              Publier mon CV
            </button>
          )}
        </div>

      </div>
    </div>
  )
}
