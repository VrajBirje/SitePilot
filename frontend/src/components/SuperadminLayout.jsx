import { useState, useEffect, useRef } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { X, Menu } from 'lucide-react';

// links for superadmin
const NAV_ITEMS = [
  { label: 'Dashboard', href: '/superadmin' },
  { label: 'Tenants', href: '/superadmin/tenants' },
  // add more links here as needed
];

export default function SuperadminLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const sidebarRef = useRef(null);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 768);
      if (!isMobile) setSidebarOpen(false);
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobile]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target) && e.target.getAttribute('aria-label') !== 'Toggle sidebar') {
        setSidebarOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  async function handleLogout() {
    localStorage.removeItem('superadmin');
    navigate('/admin-login');
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* sidebar */}
      {isMobile && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 60, background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', zIndex: 50 }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
            style={{ background: 'transparent', border: 'none', color: 'var(--text-high)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div style={{ fontWeight: 800, fontSize: 16 }}>Superadmin</div>
          <button
            onClick={handleLogout}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-high)', cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      )}

      {/* sidebar overlay mobile */}
      {isMobile && sidebarOpen && (
        <div
          style={{ position: 'fixed', top: 60, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        ref={sidebarRef}
        style={{
          width: 260,
          background: 'var(--bg-surface)',
          borderRight: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          transition: 'transform 0.3s',
          position: isMobile ? 'fixed' : 'sticky',
          top: isMobile ? 60 : 0,
          height: isMobile ? 'calc(100vh - 60px)' : '100vh',
          transform: isMobile && !sidebarOpen ? 'translateX(-100%)' : 'translateX(0)',
          zIndex: 41,
        }}>
        {!isMobile && (
          <div style={{ padding: '20px', borderBottom: '1px solid var(--border-color)', fontWeight: 800, fontSize: 18 }}>Superadmin</div>
        )}
        <nav style={{ flex: 1, padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
          {NAV_ITEMS.map(item => {
            const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => isMobile && setSidebarOpen(false)}
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-hard)',
                  fontSize: 13,
                  fontWeight: 500,
                  color: isActive ? 'var(--text-high)' : 'var(--text-muted)',
                  background: isActive ? 'var(--bg-primary)' : 'transparent',
                  textDecoration: 'none',
                  transition: 'all 0.15s',
                }}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        {!isMobile && (
          <button
            onClick={handleLogout}
            style={{ width: '100%', padding: '12px 16px', border: 'none', background: 'transparent', color: '#ef4444', textAlign: 'left', cursor: 'pointer', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Logout
          </button>
        )}
      </aside>

      <main style={{ flex: 1, padding: isMobile ? '76px 16px 16px' : '32px 40px', minWidth: 0, background: 'var(--bg-primary)', marginTop: isMobile ? 0 : 0 }}>
        <Outlet />
      </main>
    </div>
  );
}
