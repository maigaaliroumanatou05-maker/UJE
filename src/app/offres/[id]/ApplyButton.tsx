'use client'

import { useState } from 'react'
import { applyToJobOffer } from './actions'
import { useRouter } from 'next/navigation'

export default function ApplyButton({ 
  offerId, 
  isLoggedIn, 
  userRole, 
  hasApplied 
}: { 
  offerId: string, 
  isLoggedIn: boolean, 
  userRole?: string,
  hasApplied: boolean 
}) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(hasApplied)
  const router = useRouter()

  const handleApply = async () => {
    if (!isLoggedIn) {
      router.push('/login')
      return
    }

    if (userRole === 'company' || userRole === 'admin') {
      setError('Seul un compte talent peut postuler.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      await applyToJobOffer(offerId)
      setSuccess(true)
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue.')
    } finally {
      setLoading(false)
    }
  }

  if (userRole === 'company') {
    return (
      <button className="btn btn-outline" style={{ width: '100%', cursor: 'not-allowed', opacity: 0.5 }} disabled>
        Action réservée aux talents
      </button>
    )
  }

  if (success) {
    return (
      <button className="btn" style={{ width: '100%', backgroundColor: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0', cursor: 'default' }} disabled>
        <span className="material-symbols-outlined" style={{ marginRight: '8px', verticalAlign: 'middle' }}>check_circle</span>
        Candidature envoyée
      </button>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <button 
        onClick={handleApply} 
        className="btn btn-accent" 
        style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
        disabled={loading}
      >
        {loading ? (
          <span className="material-symbols-outlined spin">sync</span>
        ) : (
          <span className="material-symbols-outlined">send</span>
        )}
        {loading ? 'Envoi...' : (isLoggedIn ? 'Postuler maintenant' : 'Se connecter pour postuler')}
      </button>
      
      {error && (
        <div style={{ color: 'red', fontSize: '0.85rem', textAlign: 'center', marginTop: '0.5rem' }}>
          {error}
        </div>
      )}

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
