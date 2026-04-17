import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signupAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import Logo from '../components/Logo'

const Signup = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    if (!form.username || !form.email || !form.password) {
      setError('Please fill in all fields.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    try {
      setLoading(true)
      setError('')
      const { data } = await signupAPI(form)
      login(data)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%', border: '1px solid #E5E7EB', borderRadius: 6,
    padding: '9px 12px', fontSize: 13, marginTop: 4,
    outline: 'none', boxSizing: 'border-box'
  }
  const labelStyle = { fontSize: 12, color: '#6B7280', fontWeight: 500 }

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', minHeight: '100vh', background: '#F9FAFB' }}>
      <nav style={{ background: '#111', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <Logo size="md" />
        </div>
        <button onClick={() => navigate('/login')} style={{ background: 'transparent', color: '#fff', border: '1px solid #444', padding: '7px 16px', borderRadius: 6, fontSize: 13, cursor: 'pointer' }}>
          Log in
        </button>
      </nav>

      <div style={{ maxWidth: 380, margin: '48px auto', padding: '0 16px' }}>
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, padding: 24 }}>
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
              <div style={{ width: 28, height: 28, background: '#FACC15', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="3" width="11" height="14" rx="1.5" fill="#111"/>
                  <rect x="6" y="6" width="7" height="1.5" rx="0.75" fill="#FACC15"/>
                  <rect x="6" y="9" width="5" height="1.5" rx="0.75" fill="#FACC15"/>
                  <rect x="3" y="13" width="14" height="7" rx="2" fill="#FACC15"/>
                  <rect x="5" y="15.5" width="3" height="2" rx="0.5" fill="#111"/>
                </svg>
              </div>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#111' }}>EesPrint</span>
            </div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>Create account</div>
            <p style={{ fontSize: 13, color: '#6B7280', marginTop: 4 }}>Start using EesPrint for free</p>
          </div>

          {error && (
            <div style={{ background: '#FEE2E2', border: '1px solid #FECACA', borderRadius: 6, padding: '10px 12px', fontSize: 12, color: '#991B1B', marginBottom: 14 }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={labelStyle}>Username</label>
              <input name="username" type="text" placeholder="yuvaraj123" value={form.username} onChange={handleChange} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Email address</label>
              <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Password</label>
              <input name="password" type="password" placeholder="••••••••" value={form.password} onChange={handleChange} style={inputStyle} />
            </div>
            <button onClick={handleSubmit} disabled={loading} style={{ background: '#FACC15', color: '#111', border: 'none', padding: '10px', borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: 'pointer', width: '100%', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
            <div style={{ textAlign: 'center', fontSize: 12, color: '#6B7280' }}>
              Already have an account?{' '}
              <span onClick={() => navigate('/login')} style={{ color: '#111', fontWeight: 600, cursor: 'pointer' }}>Sign in</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup