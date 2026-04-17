import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminLayout from '../../components/AdminLayout'
import { getAllRequestsAPI } from '../../services/api'

const statusStyle = (status) => {
  const map = {
    Pending:       { background: '#FEF9C3', color: '#92400E' },
    'In Progress': { background: '#DBEAFE', color: '#1E40AF' },
    Completed:     { background: '#D1FAE5', color: '#065F46' },
    Cancelled:     { background: '#FEE2E2', color: '#991B1B' },
  }
  return { ...map[status], padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, display: 'inline-block' }
}

const AdminDashboard = () => {
  const navigate = useNavigate()
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getAllRequestsAPI()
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

  const pending = requests.filter(r => r.status === 'Pending' || r.status === 'In Progress')

  return (
    <AdminLayout>
      <div style={{ padding: 32 }}>

        <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 4 }}>Print Center Dashboard</h2>
        <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 24 }}>Today: {new Date().toDateString()}</p>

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

        {/* Pending Requests Table */}
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 15, fontWeight: 600 }}>Pending Requests</h3>
            <button onClick={() => navigate('/admin/history')} style={{ background: 'transparent', color: '#6B7280', border: '1px solid #E5E7EB', padding: '5px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer' }}>
              View History →
            </button>
          </div>

          {loading ? (
            <div style={{ padding: 40, textAlign: 'center', color: '#6B7280' }}>Loading requests...</div>
          ) : pending.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', color: '#6B7280' }}>No pending requests right now.</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#F9FAFB' }}>
                    {['Username', 'Email', 'File', 'Settings', 'Submitted', 'Status', 'Actions'].map((h) => (
                      <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, color: '#6B7280', fontWeight: 600, textTransform: 'uppercase', borderBottom: '1px solid #E5E7EB' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pending.map((r) => (
                    <tr key={r._id} style={{ borderBottom: '1px solid #E5E7EB' }}>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div style={{ width: 26, height: 26, borderRadius: '50%', background: '#FACC15', color: '#111', fontSize: 9, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {r.username.slice(0, 2).toUpperCase()}
                          </div>
                          {r.username}
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px', color: '#6B7280', fontSize: 12 }}>{r.email}</td>
                      <td style={{ padding: '12px 16px', fontWeight: 500 }}>{r.fileName}</td>
                      <td style={{ padding: '12px 16px', color: '#6B7280', fontSize: 12 }}>{r.copies} · {r.paperSize} · {r.colorMode}</td>
                      <td style={{ padding: '12px 16px', color: '#6B7280', fontSize: 12 }}>{new Date(r.createdAt).toLocaleTimeString()}</td>
                      <td style={{ padding: '12px 16px' }}><span style={statusStyle(r.status)}>{r.status}</span></td>
                      <td style={{ padding: '12px 16px' }}>
  <button onClick={() => navigate(`/admin/request/${r._id}`)} style={{ background: '#FACC15', border: 'none', padding: '5px 12px', borderRadius: 5, fontSize: 11, fontWeight: 600, cursor: 'pointer', marginRight: 4 }}>
    View
  </button>
  <button onClick={() => navigate(`/admin/request/${r._id}`)} style={{ background: '#111', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: 5, fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
    🖨️ Print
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
    </AdminLayout>
  )
}

export default AdminDashboard