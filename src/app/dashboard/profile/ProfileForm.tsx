'use client'

import { useState, useRef } from 'react'
import { useFormStatus } from 'react-dom'
import { updateProfile } from './actions'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" className="btn btn-accent btn-mobile-full" disabled={pending}>
      {pending ? (
        <span className="material-symbols-outlined spin" style={{ fontSize: '20px' }}>sync</span>
      ) : (
        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>save</span>
      )}
      {pending ? 'Enregistrement...' : 'Enregistrer'}
    </button>
  )
}

export default function ProfileForm({ 
  baseProfile, 
  specificProfile, 
  role, 
  email 
}: { 
  baseProfile: any, 
  specificProfile: any, 
  role: string, 
  email: string 
}) {
  const [avatarPreview, setAvatarPreview] = useState<string | null>(baseProfile?.avatar_url || null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageClick = () => {
    fileInputRef.current?.click()
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setAvatarPreview(url)
    }
  }

  return (
    <div className="grid-content-sidebar" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem', alignItems: 'start' }}>
      
      {/* Sidebar: Photo & Summary */}
      <div className="corp-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '2rem' }}>
        <div 
          onClick={handleImageClick}
          style={{
            width: '120px', height: '120px', borderRadius: '50%',
            background: 'var(--bg-app)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            marginBottom: '1.5rem', cursor: 'pointer',
            overflow: 'hidden', position: 'relative',
            border: '2px dashed var(--border-light)',
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
          }}
          className="avatar-hover-container"
        >
          {avatarPreview ? (
            <img src={avatarPreview} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <span className="material-symbols-outlined" style={{ color: 'var(--text-muted)', fontSize: '48px' }}>person</span>
          )}
          
          {/* Overlay on hover */}
          <div className="avatar-overlay" style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: 0, transition: 'opacity 0.2s ease', color: 'white'
          }}>
            <span className="material-symbols-outlined">photo_camera</span>
          </div>
        </div>
        
        <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-dark)', fontSize: '1.2rem', textAlign: 'center' }}>
          {role === 'company' 
            ? (specificProfile?.company_name || 'Votre Entreprise') 
            : `${baseProfile?.first_name || 'Votre'} ${baseProfile?.last_name || 'Nom'}`
          }
        </h3>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          {role === 'company' && baseProfile?.first_name 
            ? `Resp: ${baseProfile.first_name} ${baseProfile.last_name || ''}`
            : email
          }
        </p>

        <div style={{ width: '100%', background: 'var(--bg-app)', padding: '1rem', borderRadius: '12px', textAlign: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-dark)', fontSize: '0.9rem', fontWeight: 'bold' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>badge</span>
            Rôle
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'capitalize' }}>
            {role === 'student' ? 'Étudiant / Talent' : 'Entreprise'}
          </div>
        </div>
      </div>

      {/* Main Form Content */}
      <div className="corp-card">
        <form action={updateProfile} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Hidden file input */}
          <input 
            type="file" 
            name="avatar" 
            ref={fileInputRef} 
            onChange={handleImageChange} 
            accept="image/*" 
            style={{ display: 'none' }} 
          />

          {/* Identity Fields */}
          <div>
            <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginBottom: '1.5rem', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="material-symbols-outlined">person_outline</span>
              {role === 'company' ? 'Contact Responsable' : 'Identité'}
            </h3>
            <div className="grid-2">
              <div>
                <label htmlFor="first_name" className="input-label">Prénom</label>
                <input type="text" id="first_name" name="first_name" className="input-field"
                  defaultValue={baseProfile?.first_name || ''} placeholder="Jean" required />
              </div>
              <div>
                <label htmlFor="last_name" className="input-label">Nom</label>
                <input type="text" id="last_name" name="last_name" className="input-field"
                  defaultValue={baseProfile?.last_name || ''} placeholder="Dupont" required />
              </div>
            </div>
          </div>

          {/* Student Fields */}
          {role === 'student' && (
            <div>
              <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginBottom: '1.5rem', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="material-symbols-outlined">school</span>
                Informations Académiques
              </h3>
              <div className="grid-2">
                <div>
                  <label htmlFor="school" className="input-label">École / Université</label>
                  <input type="text" id="school" name="school" className="input-field"
                    defaultValue={specificProfile?.school || ''} placeholder="ESIG, UCAD..." required />
                </div>
                <div>
                  <label htmlFor="major" className="input-label">Filière</label>
                  <input type="text" id="major" name="major" className="input-field"
                    defaultValue={specificProfile?.major || ''} placeholder="Informatique, Commerce..." required />
                </div>
                <div>
                  <label htmlFor="level" className="input-label">Niveau d'étude</label>
                  <select id="level" name="level" className="input-field"
                    defaultValue={specificProfile?.level || ''} required>
                    <option value="">Sélectionnez...</option>
                    <option value="Bac+1">Bac+1</option>
                    <option value="Bac+2">Bac+2</option>
                    <option value="Licence (Bac+3)">Licence (Bac+3)</option>
                    <option value="Master 1 (Bac+4)">Master 1 (Bac+4)</option>
                    <option value="Master 2 (Bac+5)">Master 2 (Bac+5)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="status" className="input-label">Recherche actuelle</label>
                  <select id="status" name="status" className="input-field"
                    defaultValue={specificProfile?.status || ''} required>
                    <option value="">Sélectionnez...</option>
                    <option value="Stage">En recherche de stage</option>
                    <option value="Alternance">En recherche d'alternance</option>
                    <option value="Emploi">En recherche d'emploi</option>
                    <option value="En poste">En poste / Non à l'écoute</option>
                  </select>
                </div>
              </div>

              <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginBottom: '1.5rem', marginTop: '2rem', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="material-symbols-outlined">public</span>
                Confidentialité & Annuaire
              </h3>
              <div className="grid-2">
                <div className="col-span-2" style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--bg-app)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-dark)', fontSize: '1.1rem' }}>Profil public dans l'annuaire</h4>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      En activant cette option, votre profil académique, votre photo et votre biographie (portfolio) seront visibles par les entreprises et visiteurs sur la page Talents.
                    </p>
                  </div>
                  <div>
                    <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '26px' }}>
                      <input 
                        type="checkbox" 
                        name="privacy_portfolio" 
                        defaultChecked={specificProfile?.privacy_portfolio ?? true}
                        style={{ opacity: 0, width: 0, height: 0 }}
                        className="toggle-checkbox"
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Company Fields */}
          {role === 'company' && (
            <div>
              <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginBottom: '1.5rem', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="material-symbols-outlined">business</span>
                Informations Entreprise
              </h3>
              <div className="grid-2">
                <div className="col-span-2">
                  <label htmlFor="company_name" className="input-label">Nom de l'entreprise</label>
                  <input type="text" id="company_name" name="company_name" className="input-field"
                    defaultValue={specificProfile?.company_name || ''} required />
                </div>
                <div>
                  <label htmlFor="industry" className="input-label">Secteur d'activité</label>
                  <input type="text" id="industry" name="industry" className="input-field"
                    defaultValue={specificProfile?.industry || ''} placeholder="Tech, Finance..." required />
                </div>
                <div>
                  <label htmlFor="company_size" className="input-label">Taille de l'entreprise</label>
                  <select id="company_size" name="company_size" className="input-field"
                    defaultValue={specificProfile?.company_size || ''} required>
                    <option value="">Sélectionnez...</option>
                    <option value="1-10">1-10 employés</option>
                    <option value="11-50">11-50 employés</option>
                    <option value="51-200">51-200 employés</option>
                    <option value="201-500">201-500 employés</option>
                    <option value="500+">500+ employés</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label htmlFor="website" className="input-label">Site Web</label>
                  <input type="url" id="website" name="website" className="input-field"
                    defaultValue={specificProfile?.website || ''} placeholder="https://..." />
                </div>
              </div>
            </div>
          )}

          {/* Save button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
            <SubmitButton />
          </div>

        </form>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .avatar-hover-container:hover .avatar-overlay {
          opacity: 1 !important;
        }
        
        /* Toggle Switch CSS */
        .toggle-slider {
          position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0;
          background-color: #ccc; transition: .4s; border-radius: 26px;
        }
        .toggle-slider:before {
          position: absolute; content: ""; height: 18px; width: 18px;
          left: 4px; bottom: 4px; background-color: white; transition: .4s; border-radius: 50%;
        }
        .toggle-checkbox:checked + .toggle-slider {
          background-color: var(--success, #2b7057);
        }
        .toggle-checkbox:checked + .toggle-slider:before {
          transform: translateX(24px);
        }
        
        .spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
      `}} />
    </div>
  )
}
