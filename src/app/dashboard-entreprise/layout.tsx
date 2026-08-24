import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import EntrepriseSidebar from './EntrepriseSidebar'
import logoImg from '../../../LOGO1J1E.png'

export default async function DashboardEntrepriseLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const { data: authData, error: authError } = await supabase.auth.getUser()
  if (authError || !authData?.user) {
    redirect('/login')
  }

  const user = authData.user
  const role = user.user_metadata?.role || 'student'
  
  // Security check: only companies can access this dashboard
  if (role !== 'company') {
    redirect('/dashboard')
  }

  // Fetch basic profile info
  const { data: baseProfile } = await supabase
    .from('profiles')
    .select('first_name, last_name, avatar_url')
    .eq('id', user.id)
    .single()

  // Fetch company profile info
  const { data: companyProfile } = await supabase
    .from('company_profiles')
    .select('company_name')
    .eq('id', user.id)
    .single()

  const displayName = companyProfile?.company_name || 'Mon Entreprise'

  return (
    <div className="dashboard-layout">
      {/* Mobile Menu Toggle (CSS Hack) */}
      <input type="checkbox" id="mobile-menu-toggle" className="mobile-menu-toggle" style={{ display: 'none' }} />
      <label htmlFor="mobile-menu-toggle" className="mobile-sidebar-overlay"></label>

      {/* Sidebar */}
      <EntrepriseSidebar />

      <main className="dashboard-main">
        {/* Topbar */}
        <header className="dashboard-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <label htmlFor="mobile-menu-toggle" className="material-symbols-outlined mobile-menu-btn hidden-desktop" style={{ cursor: 'pointer', fontSize: '28px', color: 'var(--primary-dark)' }}>menu</label>
            
            <Link href="/dashboard-entreprise" className="mobile-logo hidden-desktop" style={{ display: 'none' }}>
              <Image src={logoImg} alt="1J1E Logo" style={{ height: "32px", width: "auto" }} />
              <span style={{ fontSize: "1.2rem", fontWeight: "800", color: "var(--primary-dark)" }}>1J1E<span style={{ color: "var(--accent)" }}>.</span></span>
            </Link>
          </div>

          <div className="search-bar">
            <span className="material-symbols-outlined">search</span>
            <input type="text" placeholder="Rechercher des talents..." />
          </div>

          <div className="topbar-actions">
            <button className="icon-btn-rounded">
              <span className="material-symbols-outlined">mail</span>
            </button>
            <button className="icon-btn-rounded">
              <span className="material-symbols-outlined">notifications</span>
            </button>

            <div className="user-profile-sm">
              <div className="user-avatar-sm" style={{ overflow: 'hidden', backgroundColor: 'var(--accent)' }}>
                {baseProfile?.avatar_url ? (
                  <img src={baseProfile.avatar_url} alt="Logo Entreprise" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <>{displayName.charAt(0).toUpperCase()}</>
                )}
              </div>
              <div className="user-info-sm hidden-mobile">
                <p className="user-name-sm">{displayName}</p>
                <p className="user-email-sm">{user.email}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        {children}
      </main>
    </div>
  )
}
