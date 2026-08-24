'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/utils/supabase/client'
import { User } from '@supabase/supabase-js'
import logoImg from '../../LOGO1J1E.png'

export default function PublicNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  const dashboardLink = user?.user_metadata?.role === 'company' ? '/dashboard-entreprise' : '/dashboard'
  const avatarUrl = user?.user_metadata?.avatar_url || user?.user_metadata?.picture

  return (
    <header className="corp-header" style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 1000 }}>
      <div className="container corp-nav" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <Image src={logoImg} alt="1J1E Logo" style={{ height: "40px", width: "auto", marginRight: "10px" }} />
          <span className="logo hidden-mobile" style={{ fontSize: "1.5rem", fontWeight: "800", color: "#fff" }}>1J1E<span style={{ color: "var(--accent)" }}>.</span></span>
        </Link>
        
        {/* Middle: Search (Optional for public, but requested for layout match) */}
        <div className="hidden-mobile" style={{ flex: 1, maxWidth: '400px', margin: '0 2rem' }}>
          <div style={{
            display: 'flex', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '8px', padding: '0.5rem 1rem', backdropFilter: 'blur(4px)'
          }}>
            <span className="material-symbols-outlined" style={{ color: '#fff', fontSize: '20px' }}>search</span>
            <input 
              type="text"
              placeholder="Recherche de talents..."
              style={{ border: 'none', background: 'transparent', outline: 'none', paddingLeft: '0.8rem', width: '100%', fontSize: '0.9rem', color: '#fff' }}
            />
          </div>
        </div>

        {/* Desktop Menu (Icon Layout like CommunityNavbar but white) */}
        <div className="hidden-mobile" style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          <Link href="/" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#fff', textDecoration: 'none', borderBottom: '2px solid #fff' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '26px' }}>home</span>
            <span style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>Accueil</span>
          </Link>
          <Link href="/talents" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}>
            <span className="material-symbols-outlined" style={{ fontSize: '26px' }}>group</span>
            <span style={{ fontSize: '0.7rem' }}>Réseau</span>
          </Link>
          <Link href="/offres" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}>
            <span className="material-symbols-outlined" style={{ fontSize: '26px' }}>work</span>
            <span style={{ fontSize: '0.7rem' }}>Emplois</span>
          </Link>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}>
            <span className="material-symbols-outlined" style={{ fontSize: '26px' }}>notifications</span>
            <span style={{ fontSize: '0.7rem' }}>Notifs</span>
          </div>

          {/* Profile / Login Button */}
          {user ? (
            <Link href={dashboardLink} style={{ marginLeft: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: 'var(--accent)', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer', fontWeight: 'bold', overflow: 'hidden' }}>
                {avatarUrl ? (
                  <img src={avatarUrl} alt="Profil" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  user.email?.charAt(0).toUpperCase() || 'U'
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: '#fff', fontWeight: '600', fontSize: '0.85rem' }}>Mon Espace</span>
              </div>
            </Link>
          ) : (
            <Link href="/login" style={{ marginLeft: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>person</span>
              </div>
              <span style={{ color: '#fff', fontWeight: '600', fontSize: '0.9rem' }}>Connexion</span>
            </Link>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button 
          className="mobile-only" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{ 
            background: 'rgba(255, 255, 255, 0.15)', 
            border: '1px solid rgba(255, 255, 255, 0.2)', 
            color: '#fff', cursor: 'pointer', padding: '0.4rem', 
            borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(4px)'
          }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>
            {isMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div style={{
          position: 'absolute', top: '75px', right: '1.5rem', 
          width: '240px',
          backgroundColor: 'var(--primary-dark)', padding: '1rem',
          display: 'flex', flexDirection: 'column', gap: '1rem',
          borderRadius: '12px',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
          backdropFilter: 'blur(10px)'
        }}>
          <Link href="/" onClick={() => setIsMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#fff', textDecoration: 'none', fontWeight: '600', fontSize: '1.1rem' }}>
            <span className="material-symbols-outlined">home</span> Accueil
          </Link>
          <Link href="/talents" onClick={() => setIsMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#fff', textDecoration: 'none', fontWeight: '600', fontSize: '1.1rem' }}>
            <span className="material-symbols-outlined">group</span> Réseau des Talents
          </Link>
          <Link href="/offres" onClick={() => setIsMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#fff', textDecoration: 'none', fontWeight: '600', fontSize: '1.1rem' }}>
            <span className="material-symbols-outlined">work</span> Emplois
          </Link>
          {user ? (
            <Link href={dashboardLink} onClick={() => setIsMenuOpen(false)} className="btn btn-accent" style={{ textAlign: 'center', marginTop: '0.5rem', color: 'var(--primary-dark)', fontWeight: 'bold' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>dashboard</span> Mon Espace
            </Link>
          ) : (
            <Link href="/login" onClick={() => setIsMenuOpen(false)} className="btn btn-outline-light" style={{ textAlign: 'center', marginTop: '0.5rem' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>login</span> Connexion
            </Link>
          )}
        </div>
      )}
    </header>
  )
}
