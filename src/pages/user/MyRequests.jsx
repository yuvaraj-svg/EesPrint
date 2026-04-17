import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import UserLayout from '../../components/UserLayout'
import { getMyRequestsAPI } from '../../services/api'

const statusStyle = (status) => {
  const map = {
    Pending:       { background: '#FEF9C3', color: '#92400E' },
    Completed:     { background: '#D1FAE5', color: '#065F46' },
    Cancelled:     { background: '#FEE2E2', color: '#991B1B' },
    'In Progress': { background: '#DBEAFE', color: '#1E40AF' },
  }
  return { ...map[status], padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, display: 'inline-block' }
}

const tabs = ['All', 'Pending', 'In Progress', 'Completed', 'Cancelled']

const MyRequests = () => {
  const navigate = useNavigate()
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('All')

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

  const filtered = activeTab === 'All' ? requests : requests.filter(r => r.status === activeTab)
  const count = (tab) => tab === 'All' ? requests.length : requests.filter(r => r.status === tab).length

  return (
    <UserLayout>
      <div style={{ padding: 32 }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600 }}>My Requests</h2>
          <button onClick={() => navigate('/new-request')} style={{ background: '#FACC15', color: '#111', border: 'none', padding: '9px 18px', borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
            + New Request
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '2px solid #E5E7EB', marginBottom: 20 }}>
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: '8px 16px', fontSize: 13, cursor: 'pointer', border: 'none', background: 'transparent',
              color: activeTab === tab ? '#111' : '#6B7280',
              borderBottom: activeTab === tab ? '2px solid #FACC15' : '2px solid transparent',
              fontWeight: activeTab === tab ? 600 : 400,
              marginBottom: -2
            }}>
              {tab} ({count(tab)})
            </button>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, overflow: 'hidden' }}>
          {loading ? (
            <div style={{ padding: 40, textAlign: 'center', color: '#6B7280' }}>Loading requests...</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#F9FAFB' }}>
                    {['#', 'File Name', 'Copies', 'Color', 'Paper', 'Date', 'Status', 'Action'].map((h) => (
                      <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, color: '#6B7280', fontWeight: 600, textTransform: 'uppercase', borderBottom: '1px solid #E5E7EB' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r, i) => (
                    <tr key={r._id} style={{ borderBottom: '1px solid #E5E7EB' }}>
                      <td style={{ padding: '12px 16px', color: '#6B7280' }}>PR-{String(i + 1).padStart(3, '0')}</td>
                      <td style={{ padding: '12px 16px', fontWeight: 500 }}>{r.fileName}</td>
                      <td style={{ padding: '12px 16px' }}>{r.copies}</td>
                      <td style={{ padding: '12px 16px' }}>{r.colorMode}</td>
                      <td style={{ padding: '12px 16px' }}>{r.paperSize}</td>
                      <td style={{ padding: '12px 16px', color: '#6B7280' }}>{new Date(r.createdAt).toLocaleDateString()}</td>
                      <td style={{ padding: '12px 16px' }}><span style={statusStyle(r.status)}>{r.status}</span></td>
                      <td style={{ padding: '12px 16px' }}>
                        <button style={{ background: 'transparent', border: '1px solid #E5E7EB', padding: '5px 12px', borderRadius: 5, fontSize: 11, cursor: 'pointer' }}>
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div style={{ padding: 40, textAlign: 'center', color: '#6B7280', fontSize: 14 }}>
                  No requests found.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </UserLayout>
  )
}

export default MyRequests