import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'

const features = [
  { icon: '📤', title: 'Easy Upload', desc: 'Upload PDF, Word, or image files in seconds.' },
  { icon: '🖨️', title: 'Custom Settings', desc: 'Choose copies, color, paper size, and more.', highlight: true },
  { icon: '🔒', title: 'File Privacy', desc: 'Files are auto-deleted after printing. History stays, file doesn\'t.' },
  { icon: '⚡', title: 'Instant Queue', desc: 'Admin sees requests live in real time dashboard.' },
  { icon: '📋', title: 'Request History', desc: 'Track all past requests with date and status.' },
  { icon: '✏️', title: 'Admin Edit', desc: 'Admin can adjust print settings before printing.' },
]

const Landing = () => {
  const navigate = useNavigate()

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', color: '#111' }}>

      {/* Navbar */}
      <nav style={{ background: '#111', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Logo size="md" />
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => navigate('/login')} style={{ background: 'transparent', color: '#fff', border: '1px solid #444', padding: '7px 16px', borderRadius: 6, fontSize: 13, cursor: 'pointer' }}>
            Log in
          </button>
          <button onClick={() => navigate('/signup')} style={{ background: '#FACC15', color: '#111', border: 'none', padding: '7px 16px', borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
            Sign up
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ background: '#111', color: '#fff', padding: '56px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 11, background: '#222', display: 'inline-block', padding: '4px 12px', borderRadius: 20, color: '#FACC15', marginBottom: 16, fontWeight: 600 }}>
          Smart Print Management
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 12 }}>
          <div style={{ width: 52, height: 52, background: '#FACC15', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
              <rect x="4" y="3" width="11" height="14" rx="1.5" fill="#111"/>
              <rect x="6" y="6" width="7" height="1.5" rx="0.75" fill="#FACC15"/>
              <rect x="6" y="9" width="5" height="1.5" rx="0.75" fill="#FACC15"/>
              <rect x="6" y="12" width="6" height="1.5" rx="0.75" fill="#FACC15"/>
              <rect x="3" y="13" width="14" height="7" rx="2" fill="#FACC15"/>
              <rect x="5" y="15.5" width="3" height="2" rx="0.5" fill="#111"/>
              <circle cx="14" cy="16.5" r="1" fill="#111"/>
            </svg>
          </div>
          <h1 style={{ fontSize: 38, fontWeight: 800, color: '#FACC15', margin: 0 }}>EesPrint</h1>
        </div>
        <p style={{ color: '#9CA3AF', fontSize: 15, maxWidth: 480, margin: '0 auto 24px' }}>
          Upload your document, choose print settings, and send it directly to the print center. No confusion, no messy emails.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/signup')} style={{ background: '#FACC15', color: '#111', border: 'none', padding: '12px 28px', borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
            Get Started
          </button>
          <button onClick={() => navigate('/login')} style={{ background: 'transparent', color: '#fff', border: '1px solid #444', padding: '12px 28px', borderRadius: 6, fontSize: 14, cursor: 'pointer' }}>
            Admin Login
          </button>
        </div>
        <div style={{ display: 'flex', gap: 32, justifyContent: 'center', marginTop: 40, flexWrap: 'wrap' }}>
          {[['500+', 'Print Requests'], ['100%', 'File Privacy'], ['Auto', 'File Deletion']].map(([val, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#FACC15' }}>{val}</div>
              <div style={{ fontSize: 12, color: '#9CA3AF' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, padding: '32px 24px' }}>
        {features.map((f) => (
          <div key={f.title} style={{ border: `1px solid #E5E7EB`, borderTop: f.highlight ? '3px solid #FACC15' : '1px solid #E5E7EB', borderRadius: 10, padding: 20 }}>
            <div style={{ width: 36, height: 36, background: '#FACC15', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, marginBottom: 10 }}>
              {f.icon}
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{f.title}</h3>
            <p style={{ fontSize: 14, color: '#6B7280', lineHeight: 1.6 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA Footer */}
      <div style={{ background: '#111', padding: 32, textAlign: 'center' }}>
        <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 600, marginBottom: 8 }}>Ready to simplify your printing?</h2>
        <p style={{ color: '#9CA3AF', marginBottom: 20 }}>Join hundreds of users already using EesPrint.</p>
        <button onClick={() => navigate('/signup')} style={{ background: '#FACC15', color: '#111', border: 'none', padding: '12px 28px', borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
          Create Free Account
        </button>
      </div>

    </div>
  )
}

export default Landing