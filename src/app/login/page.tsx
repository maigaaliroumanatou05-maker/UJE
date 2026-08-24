import Link from 'next/link'
import Image from 'next/image'
import { login } from './actions'
import logoImg from '../../../LOGO1J1E.png'
export default function LoginPage() {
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
          <span className="logo" style={{ fontSize: "1.5rem", fontWeight: "800", color: "#fff" }}>1J1E<span style={{ color: "var(--accent)" }}>.</span></span>
        </Link>
        <div>
          <h2 style={{ fontSize: "3rem", marginBottom: "1.5rem", color: "#fff" }}>L'excellence certifiée.</h2>
          <p style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.7)", lineHeight: "1.6" }}>
            Connectez-vous pour accéder à votre carnet d'expérience ou pour trouver les meilleurs talents de demain.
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
            <h1 style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>Bienvenue</h1>
            <p style={{ color: "var(--text-muted)", fontSize: "1rem" }}>
              Entrez vos identifiants pour continuer.
            </p>
          </div>

          <form action={login} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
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
                placeholder="••••••••"
                className="input-field"
              />
            </div>

            <button type="submit" className="btn btn-dark" style={{ width: "100%", marginTop: "1rem", padding: "1rem" }}>
              Se connecter
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "2.5rem", fontSize: "0.95rem", color: "var(--text-muted)" }}>
            Vous n'avez pas de compte ?{' '}
            <Link href="/register?type=student" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: "700" }}>
              Créer un compte
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
