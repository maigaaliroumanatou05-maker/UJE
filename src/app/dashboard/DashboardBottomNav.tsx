'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function DashboardBottomNav() {
  const pathname = usePathname()

  return (
    <nav className="bottom-nav-bar hidden-desktop">
      <Link href="/dashboard" className={`bottom-nav-item ${pathname === '/dashboard' ? 'active' : ''}`}>
        <span className="material-symbols-outlined">home</span>
        <span>Accueil</span>
      </Link>
      
      <Link href="/dashboard/profile" className={`bottom-nav-item ${pathname === '/dashboard/profile' ? 'active' : ''}`}>
        <span className="material-symbols-outlined">person</span>
        <span>Profil</span>
      </Link>

      <Link href="/dashboard/carnet" className={`bottom-nav-item ${pathname === '/dashboard/carnet' ? 'active' : ''}`}>
        <span className="material-symbols-outlined">menu_book</span>
        <span>Carnet</span>
      </Link>
      
      <Link href="/dashboard/settings" className={`bottom-nav-item ${pathname === '/dashboard/settings' ? 'active' : ''}`}>
        <span className="material-symbols-outlined">settings</span>
        <span>Options</span>
      </Link>
    </nav>
  )
}
