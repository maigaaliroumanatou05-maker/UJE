'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/utils/supabase/client'
import { User } from '@supabase/supabase-js'
import logoImg from '../../LOGO1J1E.png'

interface Props {
  searchTerm?: string;
  setSearchTerm?: (term: string) => void;
}

export default function CommunityNavbar({ searchTerm = '', setSearchTerm }: Props) {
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
    <>
      <style>{`
        .comm-navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: 70px;
          background-color: var(--bg-white);
          border-bottom: 1px solid var(--border-light);
          box-shadow: 0 2px 10px rgba(0,0,0,0.02);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
        }
        .comm-search-container {
          flex: 1;
          max-width: 400px;
          margin: 0 2rem;
        }
        @media (max-width: 768px) {
          .comm-navbar {
            padding: 0 1rem;
          }
          .comm-search-container {
            margin: 0 0.5rem;
          }
        }
      `}</style>
      <nav className="comm-navbar">

      {/* Left: Logo */}
      <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
        <Image src={logoImg} alt="1J1E Logo" style={{ height: "35px", width: "auto", marginRight: "8px" }} />
        <span className="logo hidden-mobile" style={{ fontSize: "1.2rem", fontWeight: "800", color: "var(--primary-dark)" }}>
          1J1E<span style={{ color: "var(--accent)" }}>.</span>
        </span>
      </Link>

      {/* Middle: Search */}
      <div className="comm-search-container" style={{ flex: 1, maxWidth: '400px', margin: '0 2rem' }}>
        {setSearchTerm && (
          <div style={{
            display: 'flex', alignItems: 'center', backgroundColor: '#eaf1ee',
            borderRadius: '8px', padding: '0.5rem 1rem', transition: 'background-color 0.2s'
          }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--primary-dark)', fontSize: '20px' }}>search</span>
            <input
              type="text"
              placeholder="Recherche..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', paddingLeft: '0.8rem', width: '100%', fontSize: '0.9rem', color: 'var(--text-main)' }}
            />
          </div>
        )}
      </div>

      {/* Right: Icons */}
      <div className="hidden-mobile" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link href="/" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'var(--primary-dark)', textDecoration: 'none', cursor: 'pointer', borderBottom: '2px solid var(--primary-dark)' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '26px' }}>home</span>
          <span style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>Accueil</span>
        </Link>
        <Link href="/talents" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-dark)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>
          <span className="material-symbols-outlined" style={{ fontSize: '26px' }}>group</span>
          <span style={{ fontSize: '0.7rem' }}>Réseau</span>
        </Link>
        <Link href="/offres" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-dark)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>
          <span className="material-symbols-outlined" style={{ fontSize: '26px' }}>work</span>
          <span style={{ fontSize: '0.7rem' }}>Emplois</span>
        </Link>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '26px' }}>notifications</span>
          <span style={{ fontSize: '0.7rem' }}>Notifs</span>
        </div>

        {/* Profile / Login Button */}
        {user ? (
          <Link href={dashboardLink} style={{ marginLeft: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: 'var(--accent)', border: '2px solid var(--primary-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer', fontWeight: 'bold', overflow: 'hidden' }}>
              {avatarUrl ? (
                <img src={avatarUrl} alt="Profil" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                user.email?.charAt(0).toUpperCase() || 'U'
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: 'var(--primary-dark)', fontWeight: '600', fontSize: '0.85rem' }}>Mon Espace</span>
            </div>
          </Link>
        ) : (
          <Link href="/login" style={{ marginLeft: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: 'rgba(30, 82, 63, 0.1)', border: '1px solid rgba(30, 82, 63, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-dark)', cursor: 'pointer' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>person</span>
            </div>
            <span style={{ color: 'var(--primary-dark)', fontWeight: '600', fontSize: '0.9rem' }}>Connexion</span>
          </Link>
        )}
      </div>

      {/* Mobile Hamburger Toggle */}
      <button 
        className="mobile-only" 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        style={{ 
          background: 'rgba(30, 82, 63, 0.1)', 
          border: '1px solid rgba(30, 82, 63, 0.2)', 
          color: 'var(--primary-dark)', cursor: 'pointer', padding: '0.4rem', 
          borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}
      >
        <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>
          {isMenuOpen ? 'close' : 'menu'}
        </span>
      </button>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div style={{
          position: 'absolute', top: '65px', right: '1.5rem', 
          width: '240px',
          backgroundColor: 'var(--bg-white)', padding: '1rem',
          display: 'flex', flexDirection: 'column', gap: '1rem',
          borderRadius: '12px',
          border: '1px solid var(--border-light)',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
        }}>
          <Link href="/" onClick={() => setIsMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--primary-dark)', textDecoration: 'none', fontWeight: '600', fontSize: '1.1rem' }}>
            <span className="material-symbols-outlined">home</span> Accueil
          </Link>
          <Link href="/offres" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)', textDecoration: 'none', padding: '0.5rem 0' }}>
            <span className="material-symbols-outlined">work</span> Emplois
          </Link>
          <Link href="/talents" onClick={() => setIsMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--primary-dark)', textDecoration: 'none', fontWeight: '600', fontSize: '1.1rem' }}>
            <span className="material-symbols-outlined">group</span> Réseau des Talents
          </Link>
          
          {user ? (
            <Link href={dashboardLink} onClick={() => setIsMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--primary-dark)', textDecoration: 'none', fontWeight: '600', fontSize: '1.1rem' }}>
              <span className="material-symbols-outlined">dashboard</span> Mon Espace
            </Link>
          ) : (
            <Link href="/login" onClick={() => setIsMenuOpen(false)} className="btn btn-primary" style={{ textAlign: 'center', marginTop: '0.5rem' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>login</span> Connexion
            </Link>
          )}
        </div>
      )}
    </nav>
    </>
  )
}
