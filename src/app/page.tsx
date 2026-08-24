import Link from "next/link";
import Image from "next/image";
import logoImg from "../../LOGO1J1E.png";
import "./globals.css";
import PublicNavbar from "@/components/PublicNavbar";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="hero-bg">
        <PublicNavbar />

        <div className="container" style={{ paddingTop: "180px", textAlign: "center", position: "relative", zIndex: 10 }}>
          <div style={{ display: "inline-block", background: "rgba(255, 107, 53, 0.2)", color: "var(--accent)", padding: "0.4rem 1rem", borderRadius: "50px", fontSize: "0.9rem", fontWeight: "600", marginBottom: "1.5rem", backdropFilter: "blur(4px)" }}>
            Plateforme Certifiée
          </div>
          <h1 className="hero-title" style={{ fontSize: "4rem", color: "var(--text-inverse)", marginBottom: "1.5rem", maxWidth: "900px", margin: "0 auto 1.5rem auto", textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}>
            Votre carnet d'expérience validé pour l'emploi
          </h1>
          <p style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.9)", maxWidth: "700px", margin: "0 auto 3rem auto", lineHeight: "1.6", textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}>
            Prouvez vos compétences, faites valider vos projets par vos mentors et trouvez les meilleures opportunités sans envoyer un seul CV classique.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/register?type=student" className="btn btn-accent btn-mobile-full">
              Inscription Talent
            </Link>
            <Link href="/register?type=company" className="btn btn-outline-light btn-mobile-full">
              Espace Entreprise
            </Link>
          </div>
        </div>
      </div>

      <main style={{ paddingBottom: "100px", flex: "1" }}>
        {/* Overlapping Features Section */}
        <section className="container" style={{ marginTop: "-5rem", position: "relative", zIndex: 20 }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem"
          }}>
            {/* Feature 1 */}
            <div className="corp-card">
              <div style={{
                width: "60px", height: "60px", borderRadius: "50%",
                background: "rgba(10, 42, 53, 0.05)",
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: "1.5rem"
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: "32px", color: "var(--primary-dark)" }}>folder_special</span>
              </div>
              <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Carnet Privé</h3>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                Documentez tous vos projets académiques, personnels et vos stages dans un portefeuille sécurisé.
              </p>
              <Link href="/register?type=student" style={{ color: "var(--accent)", fontWeight: "600", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                En savoir plus <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_forward</span>
              </Link>
            </div>

            {/* Feature 2 (Accentuated) */}
            <div className="corp-card-dark" style={{ transform: "translateY(-1.5rem)" }}>
              <div style={{
                width: "60px", height: "60px", borderRadius: "50%",
                background: "rgba(255,255,255,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: "1.5rem"
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: "32px", color: "var(--accent)" }}>verified</span>
              </div>
              <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem", color: "#fff" }}>Validation Externe</h3>
              <p style={{ color: "rgba(255,255,255,0.8)", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                Faites certifier vos compétences par vos professeurs pour garantir leur authenticité aux yeux des recruteurs.
              </p>
              <Link href="/register?type=student" style={{ color: "var(--accent)", fontWeight: "600", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                Voir comment <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_forward</span>
              </Link>
            </div>

            {/* Feature 3 */}
            <div className="corp-card">
              <div style={{
                width: "60px", height: "60px", borderRadius: "50%",
                background: "rgba(10, 42, 53, 0.05)",
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: "1.5rem"
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: "32px", color: "var(--primary-dark)" }}>handshake</span>
              </div>
              <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Matching Algorithmique</h3>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                Notre système vous connecte aux offres d'emploi qui correspondent exactement à vos compétences vérifiées.
              </p>
              <Link href="/register?type=company" style={{ color: "var(--accent)", fontWeight: "600", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                Recruter <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="container section-padding">
          <div className="responsive-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
            <div>
              <div style={{ color: "var(--accent)", fontWeight: "700", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "1px", fontSize: "0.9rem" }}>
                Pourquoi nous choisir ?
              </div>
              <h2 style={{ fontSize: "2.5rem", marginBottom: "1.5rem" }}>La nouvelle norme du recrutement en ligne.</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", lineHeight: "1.8", marginBottom: "2rem" }}>
                Contrairement aux plateformes classiques où chacun peut déclarer ce qu'il veut sur son CV, 1J1E repose sur un système de validation par des tiers de confiance. Cela permet aux entreprises de recruter avec certitude et aux talents de prouver leur réelle valeur.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2.5rem 0" }}>
                {[
                  { text: 'Profils 100% vérifiés', icon: 'shield_locked' },
                  { text: 'Connexion directe Talent-Entreprise', icon: 'forum' },
                  { text: 'Suivi de carrière continu', icon: 'trending_up' }
                ].map((item, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem", fontWeight: "600", color: "var(--primary-dark)" }}>
                    <div style={{ background: "rgba(255, 107, 53, 0.1)", borderRadius: "50%", padding: "6px", display: "flex" }}>
                      <span className="material-symbols-outlined" style={{ fontSize: "20px", color: "var(--accent)" }}>{item.icon}</span>
                    </div>
                    {item.text}
                  </li>
                ))}
              </ul>
              <Link href="/register?type=student" className="btn btn-dark btn-mobile-full">
                Rejoignez le mouvement
              </Link>
            </div>
            <div style={{ background: "var(--primary-dark)", borderRadius: "20px", height: "500px", position: "relative", overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}>
              {/* Decorative image placeholder */}
              <div style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", background: "linear-gradient(45deg, var(--primary-dark), var(--primary-light))", opacity: "0.9" }}></div>
              <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", color: "rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span className="material-symbols-outlined" style={{ fontSize: "120px" }}>business_center</span>
              </div>
              <div style={{ position: "absolute", bottom: "30px", left: "30px", background: "var(--bg-white)", padding: "1.5rem", borderRadius: "12px", width: "250px", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}>
                <div style={{ fontSize: "2rem", fontWeight: "800", color: "var(--accent)" }}>+500</div>
                <div style={{ color: "var(--text-main)", fontWeight: "600" }}>Talents Validés</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="corp-footer">
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "3rem", marginBottom: "3rem" }}>
          <div>
            <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none", marginBottom: "1.5rem" }}>
              <Image src={logoImg} alt="1J1E Logo" style={{ height: "40px", width: "auto", marginRight: "10px" }} />
              <span className="logo" style={{ fontSize: "1.5rem", fontWeight: "800", color: "#fff" }}>1J1E<span className="logo-dot">.</span></span>
            </Link>
            <p style={{ fontSize: "0.9rem", lineHeight: "1.6" }}>
              1Jeune 1Emploi connecte les étudiants aux entreprises grâce à un carnet de compétences certifiées. Fini les faux CV.
            </p>
          </div>
          <div>
            <h4 style={{ color: "#fff", marginBottom: "1.5rem", fontSize: "1.1rem" }}>Liens utiles</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <li><Link href="/" className="footer-link">Accueil</Link></li>
              <li><Link href="/login" className="footer-link">Connexion</Link></li>
              <li><Link href="/register?type=student" className="footer-link">Espace Talent</Link></li>
              <li><Link href="/register?type=company" className="footer-link">Espace Entreprise</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: "#fff", marginBottom: "1.5rem", fontSize: "1.1rem" }}>Contact</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>mail</span>
                <a href="mailto:contact@1j1e.com" className="footer-link">contact@1j1e.com</a>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>phone</span>
                <span>+228 90 00 00 00</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>location_on</span>
                <span>Lomé, Togo (ESIG Global Success)</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="container" style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "2rem", textAlign: "center", fontSize: "0.85rem" }}>
          © {new Date().getFullYear()} 1Jeune 1Emploi. Tous droits réservés. Réalisé dans le cadre du projet de fin de licence.
        </div>
      </footer>
    </>
  );
}
