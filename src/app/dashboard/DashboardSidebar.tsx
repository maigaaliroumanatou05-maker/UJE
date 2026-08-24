'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import logoImg from '../../../LOGO1J1E.png'
import { signout } from '../login/actions'

export default function DashboardSidebar({ role }: { role: string }) {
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

      <div className="sidebar-menu-title">Menu</div>
      <nav className="sidebar-menu">
        <Link 
          href="/dashboard" 
          className={`sidebar-link ${pathname === '/dashboard' ? 'active' : ''}`}
        >
          <span className="material-symbols-outlined">dashboard</span>
          Tableau de bord
        </Link>
        <Link 
          href="/dashboard/profile" 
          className={`sidebar-link ${pathname === '/dashboard/profile' ? 'active' : ''}`}
        >
          <span className="material-symbols-outlined">person</span>
          Mon Profil
        </Link>
        
        {role === 'student' ? (
          <>
            <Link 
              href="/dashboard/carnet" 
              className={`sidebar-link ${pathname === '/dashboard/carnet' ? 'active' : ''}`}
            >
              <span className="material-symbols-outlined">menu_book</span>
              Carnet d'Expérience
            </Link>
            <Link 
              href="/dashboard/cv" 
              className={`sidebar-link ${pathname.startsWith('/dashboard/cv') ? 'active' : ''}`}
            >
              <span className="material-symbols-outlined">description</span>
              Créer mon CV
            </Link>
          </>
        ) : (
          <Link 
            href="/dashboard/offres" 
            className={`sidebar-link ${pathname === '/dashboard/offres' ? 'active' : ''}`}
          >
            <span className="material-symbols-outlined">work</span>
            Gestion des Offres
          </Link>
        )}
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
