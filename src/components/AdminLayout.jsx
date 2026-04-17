import { useNavigate, useLocation } from 'react-router-dom'

const navItems = [
  { icon: '⊞', label: 'Dashboard', path: '/admin' },
  { icon: '📋', label: 'Requests', path: '/admin/requests' },
  { icon: '🕐', label: 'History', path: '/admin/history' },
]

const AdminLayout = ({ children }) => {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Top Navbar */}
      <nav style={{ background: '#111', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 32, height: 32, background: '#FACC15', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <rect x="4" y="3" width="11" height="14" rx="1.5" fill="#111"/>
              <rect x="6" y="6" width="7" height="1.5" rx="0.75" fill="#FACC15"/>
              <rect x="6" y="9" width="5" height="1.5" rx="0.75" fill="#FACC15"/>
              <rect x="3" y="13" width="14" height="7" rx="2" fill="#FACC15"/>
              <rect x="5" y="15.5" width="3" height="2" rx="0.5" fill="#111"/>
            </svg>
          </div>
          <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-0.5px', color: '#fff' }}>
            Ees<span style={{ color: '#FACC15' }}>Print</span>
          </span>
          <span style={{ background: '#FACC15', color: '#111', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20, marginLeft: 4 }}>
            ADMIN
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#FACC15', color: '#111', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            AD
          </div>
          <span style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>Admin</span>
          <button
            onClick={() => navigate('/login')}
            style={{ background: 'transparent', color: '#fff', border: '1px solid #444', padding: '6px 14px', borderRadius: 6, fontSize: 12, cursor: 'pointer' }}>
            Log out
          </button>
        </div>
      </nav>

      {/* Body */}
      <div style={{ display: 'flex', flex: 1 }}>

        {/* Sidebar */}
        <div style={{ background: '#111', width: 56, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 8px', gap: 4, flexShrink: 0 }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <button
                key={item.path}
                title={item.label}
                onClick={() => navigate(item.path)}
                style={{
                  width: 40, height: 40, borderRadius: 6, border: 'none', cursor: 'pointer',
                  background: isActive ? '#222' : 'transparent',
                  color: isActive ? '#FACC15' : '#9CA3AF',
                  fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                {item.icon}
              </button>
            )
          })}
        </div>

        {/* Page Content */}
        <div style={{ flex: 1, background: '#F9FAFB', overflow: 'auto' }}>
          {children}
        </div>

      </div>
    </div>
  )
}

export default AdminLayout