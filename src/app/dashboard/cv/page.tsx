import Link from 'next/link'

export default function CreateCVPage() {
  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-dark)', marginBottom: '1rem', fontWeight: '800' }}>
        Créer mon CV Professionnel
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '3rem' }}>
        Choisissez la méthode qui vous convient le mieux pour construire votre CV.
      </p>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        
        {/* Option 1: AI */}
        <div style={{ 
          flex: '1 1 400px', 
          padding: '4rem 3rem', 
          textAlign: 'center', 
          backgroundColor: '#f8fbfb', 
          borderRadius: '24px',
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
        }}>
          <div style={{ 
            width: '80px', height: '80px', borderRadius: '50%', 
            backgroundColor: 'var(--primary-dark)', color: 'white', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            marginBottom: '2rem' 
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: '40px' }}>auto_awesome</span>
          </div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-dark)', marginBottom: '1.5rem', fontWeight: '700' }}>
            Générer avec l'IA
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '3rem', flex: 1 }}>
            Discutez avec notre coach IA. Donnez-lui vos informations, vos documents, et il se chargera de structurer un CV professionnel parfait pour vous.
          </p>
          <Link href="/dashboard/cv/ai" style={{ 
            color: '#4c2c72', // Purple-ish as in the image
            fontWeight: 'bold', 
            textDecoration: 'none',
            fontSize: '1.1rem'
          }}>
            Commencer avec l'IA
          </Link>
        </div>

        {/* Option 2: Manual */}
        <div style={{ 
          flex: '1 1 400px', 
          padding: '4rem 3rem', 
          textAlign: 'center', 
          backgroundColor: '#f4f7f6', 
          borderRadius: '24px',
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
        }}>
          <div style={{ 
            width: '80px', height: '80px', borderRadius: '50%', 
            backgroundColor: 'transparent', border: '1px solid var(--border-light)', 
            color: 'var(--primary-dark)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            marginBottom: '2rem' 
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: '40px' }}>edit_document</span>
          </div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-dark)', marginBottom: '1.5rem', fontWeight: '700' }}>
            Remplir manuellement
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '3rem', flex: 1 }}>
            Prenez le contrôle total. Remplissez étape par étape vos expériences, compétences et formations via nos formulaires détaillés.
          </p>
          <Link href="/dashboard/cv/builder" style={{ 
            backgroundColor: 'white',
            color: '#4c2c72', // Purple-ish as in the image
            fontWeight: 'bold', 
            textDecoration: 'none',
            padding: '1rem 2rem',
            borderRadius: '30px',
            width: '100%',
            maxWidth: '300px',
            fontSize: '1.1rem',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
          }}>
            Commencer manuellement
          </Link>
        </div>

      </div>
    </div>
  )
}
