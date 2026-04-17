import { useState, useEffect } from 'react'
import AdminLayout from '../../components/AdminLayout'
import { getAllRequestsAPI } from '../../services/api'

const statusStyle = (status) => {
  const map = {
    Completed: { background: '#D1FAE5', color: '#065F46' },
    Cancelled: { background: '#FEE2E2', color: '#991B1B' },
  }
  return { ...map[status], padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, display: 'inline-block' }
}

const tabs = ['All', 'Today', 'This Week', 'This Month']

const AdminHistory = () => {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('All')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getAllRequestsAPI()
        const done = data.filter(r => r.status === 'Completed' || r.status === 'Cancelled')
        setRequests(done)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const now = new Date()

  const filterByTab = (r) => {
    const date = new Date(r.createdAt)
    if (activeTab === 'Today') {
      return date.toDateString() === now.toDateString()
    }
    if (activeTab === 'This Week') {
      const weekAgo = new Date(now)
      weekAgo.setDate(now.getDate() - 7)
      return date >= weekAgo
    }
    if (activeTab === 'This Month') {
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
    }
    return true
  }

  const filtered = requests
    .filter(filterByTab)
    .filter(r =>
      r.username.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase()) ||
      r.fileName.toLowerCase().includes(search.toLowerCase())
    )

  return (
    <AdminLayout>
      <div style={{ padding: 32 }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 600 }}>Print History</h2>
            <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>Records are stored. Files are not.</p>
          </div>
          <input
            placeholder="Search by name, email or file..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ border: '1px solid #E5E7EB', borderRadius: 6, padding: '8px 12px', fontSize: 13, outline: 'none', width: 260 }}
          />
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '2px solid #E5E7EB', margin: '16px 0' }}>
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: '8px 16px', fontSize: 13, cursor: 'pointer', border: 'none', background: 'transparent',
              color: activeTab === tab ? '#111' : '#6B7280',
              borderBottom: activeTab === tab ? '2px solid #FACC15' : '2px solid transparent',
              fontWeight: activeTab === tab ? 600 : 400,
              marginBottom: -2
            }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, overflow: 'hidden' }}>
          {loading ? (
            <div style={{ padding: 40, textAlign: 'center', color: '#6B7280' }}>Loading history...</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#F9FAFB' }}>
                    {['Username', 'Email', 'File Name', 'Settings', 'Date', 'Status', 'File'].map((h) => (
                      <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, color: '#6B7280', fontWeight: 600, textTransform: 'uppercase', borderBottom: '1px solid #E5E7EB' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r) => (
                    <tr key={r._id} style={{ borderBottom: '1px solid #E5E7EB' }}>
                      <td style={{ padding: '12px 16px', fontWeight: 500 }}>{r.username}</td>
                      <td style={{ padding: '12px 16px', color: '#6B7280', fontSize: 12 }}>{r.email}</td>
                      <td style={{ padding: '12px 16px' }}>{r.fileName}</td>
                      <td style={{ padding: '12px 16px', color: '#6B7280', fontSize: 12 }}>{r.copies} · {r.paperSize} · {r.colorMode}</td>
                      <td style={{ padding: '12px 16px', color: '#6B7280', fontSize: 12 }}>{new Date(r.createdAt).toLocaleDateString()}</td>
                      <td style={{ padding: '12px 16px' }}><span style={statusStyle(r.status)}>{r.status}</span></td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ fontSize: 11, color: '#6B7280' }}>🗑 Deleted</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div style={{ padding: 40, textAlign: 'center', color: '#6B7280', fontSize: 14 }}>
                  No records found.
                </div>
              )}
            </div>
          )}
        </div>

        <div style={{ marginTop: 14, padding: 12, background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 6, fontSize: 12, color: '#065F46', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>✅</span> All completed request files are permanently deleted. Only metadata is stored in history.
        </div>

      </div>
    </AdminLayout>
  )
}

export default AdminHistory