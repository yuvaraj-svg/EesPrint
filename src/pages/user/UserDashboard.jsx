import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import UserLayout from '../../components/UserLayout'
import { getMyRequestsAPI } from '../../services/api'
import { useAuth } from '../../context/AuthContext'

const statusStyle = (status) => {
  const map = {
    Pending:       { background: '#FEF9C3', color: '#92400E' },
    Completed:     { background: '#D1FAE5', color: '#065F46' },
    Cancelled:     { background: '#FEE2E2', color: '#991B1B' },
    'In Progress': { background: '#DBEAFE', color: '#1E40AF' },
  }
  return { ...map[status], padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, display: 'inline-block' }
}

const UserDashboard = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getMyRequestsAPI()
        setRequests(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const stats = {
    total:     requests.length,
    pending:   requests.filter(r => r.status === 'Pending').length,
    completed: requests.filter(r => r.status === 'Completed').length,
    cancelled: requests.filter(r => r.status === 'Cancelled').length,
  }

  const recent = requests.slice(0, 3)

  return (
    <UserLayout>
      <div style={{ padding: 32 }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 4 }}>Good morning, {user?.username} 👋</h2>
            <p style={{ fontSize: 14, color: '#6B7280' }}>Manage your print requests here.</p>
          </div>
          <button onClick={() => navigate('/new-request')} style={{ background: '#FACC15', color: '#111', border: 'none', padding: '9px 18px', borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
            + New Print Request
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 28 }}>
          {[
            { label: 'Total Requests', value: stats.total,     yellow: true },
            { label: 'Pending',        value: stats.pending,   yellow: false },
            { label: 'Completed',      value: stats.completed, yellow: false },
            { label: 'Cancelled',      value: stats.cancelled, yellow: false },
          ].map((s) => (
            <div key={s.label} style={{ background: s.yellow ? '#FACC15' : '#111', color: s.yellow ? '#111' : '#fff', borderRadius: 10, padding: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 28, fontWeight: 700 }}>{s.value}</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Recent Requests */}
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 15, fontWeight: 600 }}>Recent Requests</h3>
            <button onClick={() => navigate('/my-requests')} style={{ background: 'transparent', color: '#6B7280', border: '1px solid #E5E7EB', padding: '5px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer' }}>
              View all →
            </button>
          </div>

          {loading ? (
            <div style={{ padding: 40, textAlign: 'center', color: '#6B7280' }}>Loading...</div>
          ) : recent.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', color: '#6B7280' }}>
              No requests yet.{' '}
              <span onClick={() => navigate('/new-request')} style={{ color: '#111', fontWeight: 600, cursor: 'pointer' }}>Create your first one →</span>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#F9FAFB' }}>
                    {['File', 'Settings', 'Date', 'Status', ''].map((h) => (
                      <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, color: '#6B7280', fontWeight: 600, textTransform: 'uppercase', borderBottom: '1px solid #E5E7EB' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recent.map((r) => (
                    <tr key={r._id} style={{ borderBottom: '1px solid #E5E7EB' }}>
                      <td style={{ padding: '12px 16px', fontWeight: 500 }}>{r.fileName}</td>
                      <td style={{ padding: '12px 16px', color: '#6B7280' }}>{r.copies} copies · {r.paperSize} · {r.colorMode}</td>
                      <td style={{ padding: '12px 16px', color: '#6B7280' }}>{new Date(r.createdAt).toLocaleDateString()}</td>
                      <td style={{ padding: '12px 16px' }}><span style={statusStyle(r.status)}>{r.status}</span></td>
                      <td style={{ padding: '12px 16px' }}>
                        <button style={{ background: 'transparent', border: '1px solid #E5E7EB', padding: '5px 12px', borderRadius: 5, fontSize: 11, cursor: 'pointer' }}>
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </UserLayout>
  )
}

export default UserDashboard