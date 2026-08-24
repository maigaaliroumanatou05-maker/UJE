'use client'

import Link from 'next/link'
import { useFormStatus } from 'react-dom'
import { createJobOffer } from '../actions'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" className="btn btn-accent btn-mobile-full" disabled={pending}>
      {pending ? (
        <span className="material-symbols-outlined spin" style={{ fontSize: '20px' }}>sync</span>
      ) : (
        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>publish</span>
      )}
      {pending ? 'Publication...' : 'Publier l\'offre'}
    </button>
  )
}

export default function CreerOffrePage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Link href="/dashboard-entreprise/offres" className="icon-btn-rounded" style={{ textDecoration: 'none', color: 'inherit' }}>
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <div>
          <h1 className="page-title" style={{ fontSize: '1.8rem', margin: 0 }}>Créer une offre</h1>
          <p className="page-subtitle" style={{ margin: 0 }}>
            Publiez une nouvelle opportunité pour les talents de la plateforme.
          </p>
        </div>
      </div>

      <div className="corp-card">
        <form action={createJobOffer} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div>
            <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginBottom: '1.5rem', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="material-symbols-outlined">info</span>
              Informations générales
            </h3>
            
            <div className="grid-2">
              <div className="col-span-2">
                <label htmlFor="title" className="input-label">Titre du poste <span style={{color: 'red'}}>*</span></label>
                <input type="text" id="title" name="title" className="input-field" placeholder="Ex: Développeur Fullstack Junior, Assistant Marketing..." required />
              </div>
              
              <div>
                <label htmlFor="contract_type" className="input-label">Type de contrat <span style={{color: 'red'}}>*</span></label>
                <select id="contract_type" name="contract_type" className="input-field" required>
                  <option value="">Sélectionnez...</option>
                  <option value="CDI">CDI</option>
                  <option value="CDD">CDD</option>
                  <option value="Stage">Stage</option>
                  <option value="Alternance">Alternance / Apprentissage</option>
                  <option value="Freelance">Freelance / Indépendant</option>
                  <option value="Bénévolat">Bénévolat</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="location" className="input-label">Localisation</label>
                <input type="text" id="location" name="location" className="input-field" placeholder="Ex: Dakar, Paris, Télétravail..." />
              </div>
            </div>
          </div>

          <div>
            <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginBottom: '1.5rem', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="material-symbols-outlined">description</span>
              Détails de l'offre
            </h3>
            
            <div className="col-span-2">
              <label htmlFor="description" className="input-label">Description du poste et pré-requis <span style={{color: 'red'}}>*</span></label>
              <textarea 
                id="description" 
                name="description" 
                className="input-field" 
                rows={8} 
                placeholder="Décrivez les missions, le profil recherché, les avantages..." 
                required 
                style={{ resize: 'vertical' }}
              />
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '1rem', borderTop: '1px solid var(--border-light)', gap: '1rem' }}>
            <Link href="/dashboard-entreprise/offres" className="btn btn-outline" style={{ textDecoration: 'none' }}>
              Annuler
            </Link>
            <SubmitButton />
          </div>

        </form>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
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
