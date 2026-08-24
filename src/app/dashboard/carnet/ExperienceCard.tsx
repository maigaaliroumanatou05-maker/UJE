'use client'

import { useState } from 'react'
import { editExperience, deleteExperience, togglePortfolio } from './actions'

export default function ExperienceCard({ exp }: { exp: any }) {
  const [isEditing, setIsEditing] = useState(false)

  const match = exp.title?.match(/^\[(.*?)\] (.*)$/)
  const isCustomType = !!match
  const customTypeValue = match ? match[1] : ''
  const cleanTitle = match ? match[2] : exp.title

  let defaultTypeSelect = 'Autre'
  if (!isCustomType) {
    if (exp.type === 'stage') defaultTypeSelect = 'Stage'
    else if (exp.type === 'emploi') defaultTypeSelect = 'Emploi'
    else if (exp.type === 'projet') defaultTypeSelect = 'Projet académique'
    else if (exp.type === 'formation') defaultTypeSelect = 'Formation'
    else if (exp.type === 'benevolat') defaultTypeSelect = 'Bénévolat'
    else defaultTypeSelect = exp.type
  }
  
  const [selectedType, setSelectedType] = useState(defaultTypeSelect)

  if (isEditing) {
    return (
      <div className="corp-card">
        <h3 style={{ fontSize: '1.25rem', margin: '0 0 1rem', color: 'var(--primary-dark)' }}>Modifier l'expérience</h3>
        <form action={async (formData) => {
          await editExperience(formData)
          setIsEditing(false)
        }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="hidden" name="id" value={exp.id} />

          <div>
            <label htmlFor={`title-${exp.id}`} className="input-label">Titre du poste / projet</label>
            <input type="text" id={`title-${exp.id}`} name="title" className="input-field" defaultValue={cleanTitle} required />
          </div>

          <div>
            <label htmlFor={`type_select-${exp.id}`} className="input-label">Type d'expérience</label>
            <select
              id={`type_select-${exp.id}`}
              name="type_select"
              className="input-field"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              required
            >
              <option value="Stage">Stage</option>
              <option value="Emploi">Emploi</option>
              <option value="Projet académique">Projet académique</option>
              <option value="Formation">Formation</option>
              <option value="Bénévolat">Bénévolat</option>
              <option value="Autre">Autre (préciser)</option>
            </select>

            {selectedType === 'Autre' ? (
              <input
                type="text"
                name="type"
                className="input-field"
                style={{ marginTop: '0.5rem' }}
                placeholder="Ex: Hackathon, Bootcamp, Concours..."
                defaultValue={isCustomType ? customTypeValue : ''}
                required
              />
            ) : (
              <input type="hidden" name="type" value={selectedType || ''} />
            )}
          </div>

          <div className="grid-2">
            <div>
              <label htmlFor={`start_date-${exp.id}`} className="input-label">Date de début</label>
              <input type="date" id={`start_date-${exp.id}`} name="start_date" className="input-field" defaultValue={exp.start_date} required />
            </div>
            <div>
              <label htmlFor={`end_date-${exp.id}`} className="input-label">Date de fin</label>
              <input type="date" id={`end_date-${exp.id}`} name="end_date" className="input-field" defaultValue={exp.end_date || ''} />
            </div>
          </div>

          <div>
            <label htmlFor={`description-${exp.id}`} className="input-label">Description</label>
            <textarea id={`description-${exp.id}`} name="description" className="input-field" rows={4} defaultValue={exp.description} required></textarea>
          </div>

          <div>
            <label htmlFor={`proof_file-${exp.id}`} className="input-label">Document de preuve (Optionnel)</label>
            {exp.proof_url && (
              <p style={{ margin: '0 0 0.5rem', fontSize: '0.85rem' }}>
                Fichier actuel : <a href={exp.proof_url} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }}>Voir</a>
              </p>
            )}
            <input type="file" id={`proof_file-${exp.id}`} name="proof_file" className="input-field" accept=".pdf,.doc,.docx,image/*" />
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Ajouter un nouveau fichier remplacera l'ancien.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button type="button" onClick={() => setIsEditing(false)} className="btn btn-secondary" style={{ flex: 1 }}>Annuler</button>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Enregistrer</button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className="corp-card">
      {/* Card header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <span className="badge badge-teal" style={{ marginBottom: '0.5rem' }}>
            {isCustomType ? customTypeValue : defaultTypeSelect}
          </span>
          <h3 style={{ fontSize: '1.25rem', margin: '0 0 0.3rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {cleanTitle}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>calendar_today</span>
            {new Date(exp.start_date).toLocaleDateString('fr-FR')}
            {' — '}
            {exp.end_date ? new Date(exp.end_date).toLocaleDateString('fr-FR') : 'Présent'}
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0 }}>
          <button onClick={() => setIsEditing(true)} className="icon-btn-action" title="Modifier">
            <span className="material-symbols-outlined" style={{ fontSize: '20px', color: 'inherit' }}>edit</span>
          </button>
          <form action={togglePortfolio}>
            <input type="hidden" name="id" value={exp.id} />
            <input type="hidden" name="current_state" value={exp.is_in_portfolio.toString()} />
            <button
              type="submit"
              className="icon-btn-action"
              title={exp.is_in_portfolio ? 'Retirer du CV public' : 'Ajouter au CV public'}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                {exp.is_in_portfolio ? 'visibility' : 'visibility_off'}
              </span>
            </button>
          </form>
          <form action={deleteExperience}>
            <input type="hidden" name="id" value={exp.id} />
            <button type="submit" className="icon-btn-action" title="Supprimer">
              <span className="material-symbols-outlined" style={{ fontSize: '20px', color: 'inherit' }}>delete</span>
            </button>
          </form>
        </div>
      </div>

      {exp.description && (
        <p style={{ color: 'var(--text-main)', lineHeight: '1.65', margin: '0.75rem 0', fontSize: '0.95rem', whiteSpace: 'pre-wrap' }}>
          {exp.description}
        </p>
      )}

      {exp.proof_url && (
        <div style={{ margin: '0.75rem 0' }}>
          <a href={exp.proof_url} target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>description</span>
            Voir la preuve
          </a>
        </div>
      )}

      {/* Card footer */}
      <div style={{
        borderTop: '1px solid var(--border-light)', paddingTop: '1rem', marginTop: '1rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: exp.is_in_portfolio ? 'var(--accent)' : 'var(--text-muted)', fontSize: '0.85rem', fontWeight: exp.is_in_portfolio ? '600' : 'normal' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
            {exp.is_in_portfolio ? 'check_circle' : 'visibility_off'}
          </span>
          {exp.is_in_portfolio ? 'Publié sur votre CV' : 'Non publié'}
        </div>
        
        <form action={togglePortfolio}>
          <input type="hidden" name="id" value={exp.id} />
          <input type="hidden" name="current_state" value={exp.is_in_portfolio.toString()} />
          <button type="submit" className={`btn ${exp.is_in_portfolio ? 'btn-outline' : 'btn-accent'}`} style={{ padding: '0.45rem 1.1rem', fontSize: '0.85rem' }}>
            {exp.is_in_portfolio ? 'Retirer du CV' : 'Publier sur le CV'}
          </button>
        </form>
      </div>
    </div>
  )
}
