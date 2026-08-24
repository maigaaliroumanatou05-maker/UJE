import Link from 'next/link'

export default function CVManualGeneratorPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 100px)' }}>
      <div className="page-title-section" style={{ paddingBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <Link href="/dashboard/cv" style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', fontSize: '0.9rem' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_back</span>
            Retour
          </Link>
        </div>
        <h1 className="page-title">Créer mon CV Manuellement</h1>
        <p className="page-subtitle">Remplissez les formulaires pour construire votre CV étape par étape.</p>
      </div>

      <div className="corp-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <span className="material-symbols-outlined" style={{ fontSize: '64px', color: 'var(--text-muted)', marginBottom: '1rem' }}>construction</span>
        <h2 style={{ color: 'var(--primary-dark)', marginBottom: '1rem' }}>Mode Manuel en construction</h2>
        <p style={{ color: 'var(--text-main)', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
          Les formulaires pour remplir votre CV étape par étape (informations personnelles, expériences, compétences) seront bientôt disponibles sur cette page !
        </p>
      </div>
    </div>
  )
}
