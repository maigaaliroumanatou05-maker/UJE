'use client'

import { useState } from 'react'
import { useFormStatus } from 'react-dom'
import { addExperience } from './actions'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" className="btn btn-dark" style={{ width: '100%', marginTop: '0.25rem' }} disabled={pending}>
      {pending ? 'Ajout en cours...' : 'Ajouter au carnet'}
    </button>
  )
}

export default function AddExperienceForm() {
  const [selectedType, setSelectedType] = useState('Stage')

  return (
    <form action={addExperience} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div>
        <label htmlFor="title" className="input-label">Titre du poste / projet</label>
        <input type="text" id="title" name="title" className="input-field"
          placeholder="Développeur web junior" required />
      </div>

      <div>
        <label htmlFor="type_select" className="input-label">Type d'expérience</label>
        <select
          id="type_select"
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

        {/* If 'Autre' is selected, show this input instead to capture the real type */}
        {selectedType === 'Autre' ? (
          <input
            type="text"
            name="type"
            className="input-field"
            style={{ marginTop: '0.5rem' }}
            placeholder="Ex: Hackathon, Bootcamp, Concours..."
            required
            autoFocus
          />
        ) : (
          <input type="hidden" name="type" value={selectedType || ''} />
        )}
      </div>

      <div className="grid-2">
        <div>
          <label htmlFor="start_date" className="input-label">Date de début</label>
          <input type="date" id="start_date" name="start_date" className="input-field" required />
        </div>
        <div>
          <label htmlFor="end_date" className="input-label">Date de fin</label>
          <input type="date" id="end_date" name="end_date" className="input-field" />
        </div>
      </div>

      <div>
        <label htmlFor="description" className="input-label">Description des tâches</label>
        <textarea id="description" name="description" className="input-field"
          rows={4} placeholder="Décrivez vos missions..." required></textarea>
      </div>

      <div>
        <label htmlFor="proof_file" className="input-label">Document de preuve (Optionnel)</label>
        <input type="file" id="proof_file" name="proof_file" className="input-field"
          accept=".pdf,.doc,.docx,image/*" />
        <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Formats acceptés : PDF, Word, Images. Max 5Mo.
        </p>
      </div>

      <SubmitButton />
    </form>
  )
}
