import Link from 'next/link'
import Image from 'next/image'
import { signup } from '../login/actions'
import logoImg from '../../../LOGO1J1E.png'
export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>
}) {
  const resolvedParams = await searchParams;
  const accountType = resolvedParams.type === 'company' ? 'company' : 'student';
  const title = accountType === 'company' ? 'Créer un compte Entreprise' : 'Créer un compte Talent';

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "var(--bg-light)" }}>
      {/* Left side - Dark Teal */}
      <div style={{
        flex: "1",
        backgroundColor: "var(--primary-dark)",
        color: "var(--text-inverse)",
        padding: "4rem",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }} className="auth-sidebar">
        <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <Image src={logoImg} alt="1J1E Logo" style={{ height: "40px", width: "auto", marginRight: "10px" }} />
          <span className="logo" style={{ marginLeft: "10px" }}>1J1E<span className="logo-dot">.</span></span>
        </Link>
        <div>
          <h2 style={{ fontSize: "3rem", marginBottom: "1.5rem", color: "#fff" }}>Rejoignez le mouvement.</h2>
          <p style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.7)", lineHeight: "1.6" }}>
            {accountType === 'company'
              ? "Accédez aux meilleurs profils dont les compétences ont été rigoureusement vérifiées par des tiers de confiance."
              : "Créez votre carnet d'expérience, certifiez vos acquis et attirez les meilleures entreprises sans envoyer de CV."}
          </p>
        </div>
        <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem" }}>
          © 2026 1Jeune 1Emploi. Tous droits réservés.
        </div>
      </div>

      {/* Right side - Form */}
      <div style={{ flex: "1", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
        <div style={{ width: "100%", maxWidth: "450px" }}>

          <div style={{ marginBottom: "3rem" }}>
            <h1 style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>{title}</h1>
            <p style={{ color: "var(--text-muted)", fontSize: "1rem" }}>
              Inscrivez-vous en quelques secondes.
            </p>
          </div>

          <form action={signup} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Role Selection (Radio Buttons) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label className="input-label">Vous êtes :</label>
              <div style={{ display: "flex", gap: "1rem" }}>
                <label style={{ 
                  flex: 1, padding: "1rem", border: "1px solid var(--border-light)", 
                  borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.5rem",
                  backgroundColor: accountType === 'student' ? 'rgba(30, 82, 63, 0.05)' : 'transparent',
                  borderColor: accountType === 'student' ? 'var(--primary-dark)' : 'var(--border-light)'
                }}>
                  <input type="radio" name="role" value="student" defaultChecked={accountType === 'student'} style={{ cursor: 'pointer' }} />
                  <span style={{ fontWeight: '500' }}>Talent / Diplômé</span>
                </label>
                
                <label style={{ 
                  flex: 1, padding: "1rem", border: "1px solid var(--border-light)", 
                  borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.5rem",
                  backgroundColor: accountType === 'company' ? 'rgba(30, 82, 63, 0.05)' : 'transparent',
                  borderColor: accountType === 'company' ? 'var(--primary-dark)' : 'var(--border-light)'
                }}>
                  <input type="radio" name="role" value="company" defaultChecked={accountType === 'company'} style={{ cursor: 'pointer' }} />
                  <span style={{ fontWeight: '500' }}>Entreprise</span>
                </label>
              </div>
            </div>

            <div>
              <label htmlFor="email" className="input-label">Adresse Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="vous@exemple.com"
                className="input-field"
              />
            </div>

            <div>
              <label htmlFor="password" className="input-label">Mot de passe</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                placeholder="Minimum 6 caractères"
                className="input-field"
              />
            </div>

            <button type="submit" className="btn btn-accent" style={{ width: "100%", marginTop: "1rem", padding: "1rem" }}>
              S'inscrire
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "2.5rem", fontSize: "0.95rem", color: "var(--text-muted)" }}>
            Vous avez déjà un compte ?{' '}
            <Link href="/login" style={{ color: "var(--primary-dark)", textDecoration: "none", fontWeight: "700" }}>
              Se connecter
            </Link>
          </div>

          <div style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.9rem", borderTop: "1px solid var(--border-light)", paddingTop: "1.5rem" }}>
            <p style={{ color: "var(--text-muted)", marginBottom: "0" }}>
              En vous inscrivant, vous acceptez nos Conditions Générales d'Utilisation.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
