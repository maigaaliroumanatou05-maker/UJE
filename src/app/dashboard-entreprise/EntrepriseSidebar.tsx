'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import logoImg from '../../../LOGO1J1E.png'
import { signout } from '../login/actions'

export default function EntrepriseSidebar() {
  const pathname = usePathname()

  return (
    <aside className="dashboard-sidebar">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', width: '100%' }}>
        <Link href="/" className="sidebar-logo" style={{ textDecoration: 'none', marginBottom: 0 }}>
          <Image src={logoImg} alt="1J1E Logo" style={{ height: "32px", width: "auto" }} />
          <span style={{ fontSize: "1.2rem", fontWeight: "800", color: "var(--primary-dark)", marginLeft: "10px" }}>1J1E<span style={{ color: "var(--accent)" }}>.</span></span>
        </Link>
        <label htmlFor="mobile-menu-toggle" className="material-symbols-outlined hidden-desktop" style={{ cursor: 'pointer', fontSize: '24px', color: 'var(--text-muted)' }}>close</label>
      </div>

      <div className="sidebar-menu-title">Menu Entreprise</div>
      <nav className="sidebar-menu">
        <Link 
          href="/dashboard-entreprise" 
          className={`sidebar-link ${pathname === '/dashboard-entreprise' ? 'active' : ''}`}
        >
          <span className="material-symbols-outlined">dashboard</span>
          Tableau de bord
        </Link>
        <Link 
          href="/dashboard-entreprise/profile" 
          className={`sidebar-link ${pathname === '/dashboard-entreprise/profile' ? 'active' : ''}`}
        >
          <span className="material-symbols-outlined">business</span>
          Mon Entreprise
        </Link>
        <Link 
          href="/dashboard-entreprise/offres" 
          className={`sidebar-link ${pathname.startsWith('/dashboard-entreprise/offres') ? 'active' : ''}`}
        >
          <span className="material-symbols-outlined">work</span>
          Mes Offres
        </Link>
      </nav>

      <div className="sidebar-menu-title" style={{ marginTop: 'auto' }}>Général</div>
      <nav className="sidebar-menu" style={{ marginBottom: 0 }}>
        <Link href="#" className="sidebar-link">
          <span className="material-symbols-outlined">settings</span>
          Paramètres
        </Link>
        <Link href="#" className="sidebar-link">
          <span className="material-symbols-outlined">help</span>
          Aide
        </Link>
        
        <form action={signout}>
          <button type="submit" className="sidebar-link" style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', fontSize: '1rem' }}>
            <span className="material-symbols-outlined">logout</span>
            Déconnexion
          </button>
        </form>
      </nav>
    </aside>
  )
}
