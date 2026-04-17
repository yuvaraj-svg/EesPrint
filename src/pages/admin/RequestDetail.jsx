import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AdminLayout from '../../components/AdminLayout'
import { getAdminRequestAPI, editRequestAPI, updateStatusAPI, getSignedFileUrlAPI } from '../../services/api'

const RequestDetail = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [request, setRequest] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [settings, setSettings] = useState({})

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getAdminRequestAPI(id)
        setRequest(data)
        setSettings({
          copies:      data.copies,
          colorMode:   data.colorMode,
          paperSize:   data.paperSize,
          orientation: data.orientation,
          printSide:   data.printSide,
          pageRange:   data.pageRange,
        })
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  const handleSaveSettings = async () => {
    try {
      setSaving(true)
      const { data } = await editRequestAPI(id, settings)
      setRequest(data)
      setEditing(false)
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  const handleStatus = async (status) => {
    try {
      const { data } = await updateStatusAPI(id, { status })
      setRequest(data)
      if (status === 'Cancelled') navigate('/admin')
    } catch (err) {
      console.error(err)
    }
  }

  const handlePrint = async () => {
  if (!request?.fileUrl || request?.fileDeleted) {
    alert('File has been deleted after completion.')
    return
  }

  try {
    // Open print window with PDF embedded
    const printWindow = window.open('', '_blank')
    printWindow.document.write(`
      <html>
        <head>
          <title>Print - ${request.fileName}</title>
          <style>
            * { margin: 0; padding: 0; }
            body { width: 100%; height: 100%; }
            iframe { width: 100vw; height: 100vh; border: none; }
          </style>
        </head>
        <body>
          <iframe 
            src="${request.fileUrl}" 
            width="100%" 
            height="100%"
            onload="setTimeout(() => { this.contentWindow.print(); }, 1500)"
          ></iframe>
        </body>
      </html>
    `)
    printWindow.document.close()
    handleStatus('In Progress')
  } catch {
    alert('Could not print file. Try again.')
  }
}

  const inputStyle = {
    width: '100%', border: '1px solid #E5E7EB', borderRadius: 6,
    padding: '8px 10px', fontSize: 13, marginTop: 4,
    outline: 'none', boxSizing: 'border-box', background: '#fff'
  }

  const statusColors = {
    Pending:       { background: '#FEF9C3', color: '#92400E' },
    'In Progress': { background: '#DBEAFE', color: '#1E40AF' },
    Completed:     { background: '#D1FAE5', color: '#065F46' },
    Cancelled:     { background: '#FEE2E2', color: '#991B1B' },
  }

  if (loading) return (
    <AdminLayout>
      <div style={{ padding: 40, textAlign: 'center', color: '#6B7280' }}>Loading request...</div>
    </AdminLayout>
  )

  if (!request) return (
    <AdminLayout>
      <div style={{ padding: 40, textAlign: 'center', color: '#991B1B' }}>Request not found.</div>
    </AdminLayout>
  )

  return (
    <AdminLayout>
      <div style={{ padding: 32 }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/admin')} style={{ background: 'transparent', color: '#6B7280', border: '1px solid #E5E7EB', padding: '6px 14px', borderRadius: 6, fontSize: 12, cursor: 'pointer' }}>
            ← Back
          </button>
          <h2 style={{ fontSize: 20, fontWeight: 600 }}>Request Detail</h2>
          <span style={{ ...statusColors[request.status], padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
            {request.status}
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

          {/* Left */}
          <div>
            {/* User Info */}
            <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, padding: 18, marginBottom: 14 }}>
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>User Info</h3>
              {[
                ['Username', request.username],
                ['Email',    request.email],
                ['Submitted', new Date(request.createdAt).toLocaleString()],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #E5E7EB' }}>
                  <span style={{ fontSize: 13, color: '#6B7280' }}>{k}</span>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>

            {/* File */}
            <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, padding: 18 }}>
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>File</h3>
              <div style={{ background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 6, padding: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 24 }}>📄</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{request.fileName}</div>
                  <div style={{ fontSize: 11, color: '#6B7280' }}>
                    {request.fileDeleted ? 'File deleted after print' : 'Available for preview'}
                  </div>
                </div>
              </div>

              {request.fileDeleted ? (
                <div style={{ marginTop: 10, padding: 10, background: '#F3F4F6', borderRadius: 6, fontSize: 12, color: '#6B7280', textAlign: 'center' }}>
                  🗑 File has been permanently deleted
                </div>
              ) : (
                <>
                  <div style={{ marginTop: 10, padding: 10, background: '#FEF9C3', borderRadius: 6, fontSize: 12, color: '#713F12', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span>⚠️</span> File opens in browser only. Not saved to this device.
                  </div>
                  <button
                    onClick={() => window.open(request.fileUrl, '_blank')}
                    style={{ width: '100%', marginTop: 10, background: '#111', color: '#fff', border: 'none', padding: 9, borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                    Preview File in Browser
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right */}
          <div>
            {/* Print Settings */}
            <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, padding: 18, marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h3 style={{ fontSize: 15, fontWeight: 600 }}>Print Settings</h3>
                {request.status !== 'Completed' && request.status !== 'Cancelled' && (
                  <button
                    onClick={() => editing ? handleSaveSettings() : setEditing(true)}
                    style={{ background: editing ? '#FACC15' : 'transparent', border: '1px solid #E5E7EB', padding: '5px 12px', borderRadius: 5, fontSize: 11, cursor: 'pointer', fontWeight: editing ? 600 : 400 }}>
                    {saving ? 'Saving...' : editing ? 'Save Changes' : 'Edit Settings'}
                  </button>
                )}
              </div>

              {editing ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div>
                    <label style={{ fontSize: 12, color: '#6B7280' }}>Copies</label>
                    <input type="number" value={settings.copies} onChange={e => setSettings({ ...settings, copies: e.target.value })} style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: '#6B7280' }}>Color Mode</label>
                    <select value={settings.colorMode} onChange={e => setSettings({ ...settings, colorMode: e.target.value })} style={inputStyle}>
                      <option>Black &amp; White</option><option>Color</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: '#6B7280' }}>Paper Size</label>
                    <select value={settings.paperSize} onChange={e => setSettings({ ...settings, paperSize: e.target.value })} style={inputStyle}>
                      <option>A4</option><option>A3</option><option>Letter</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: '#6B7280' }}>Orientation</label>
                    <select value={settings.orientation} onChange={e => setSettings({ ...settings, orientation: e.target.value })} style={inputStyle}>
                      <option>Portrait</option><option>Landscape</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: '#6B7280' }}>Print Side</label>
                    <select value={settings.printSide} onChange={e => setSettings({ ...settings, printSide: e.target.value })} style={inputStyle}>
                      <option>Single Side</option><option>Double Side</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: '#6B7280' }}>Page Range</label>
                    <input value={settings.pageRange} onChange={e => setSettings({ ...settings, pageRange: e.target.value })} style={inputStyle} />
                  </div>
                </div>
              ) : (
                Object.entries({
                  Copies:        request.copies,
                  'Color Mode':  request.colorMode,
                  'Paper Size':  request.paperSize,
                  Orientation:   request.orientation,
                  'Print Side':  request.printSide,
                  'Page Range':  request.pageRange,
                }).map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #E5E7EB' }}>
                    <span style={{ fontSize: 13, color: '#6B7280' }}>{k}</span>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{v}</span>
                  </div>
                ))
              )}
            </div>

            {/* Notes */}
            <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, padding: 18, marginBottom: 14 }}>
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>Notes from User</h3>
              <p style={{ fontSize: 13, color: '#111', fontStyle: 'italic' }}>
                {request.notes || 'No notes provided.'}
              </p>
            </div>

            {/* Admin Actions */}
            {request.status !== 'Completed' && request.status !== 'Cancelled' ? (
              <div style={{ border: '2px solid #FACC15', borderRadius: 10, padding: 16, background: '#FEF9C3' }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Admin Actions</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <button
                    onClick={handlePrint}
                    style={{ background: '#FACC15', border: 'none', padding: 10, borderRadius: 6, fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    🖨️ Print Now
                  </button>
                  <button
                    onClick={() => handleStatus('Completed')}
                    style={{ background: '#111', color: '#fff', border: 'none', padding: 10, borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                    Mark as Completed
                  </button>
                  <button
                    onClick={() => handleStatus('Cancelled')}
                    style={{ background: 'transparent', color: '#991B1B', border: '1px solid #FECACA', padding: 10, borderRadius: 6, fontSize: 13, cursor: 'pointer' }}>
                    Cancel Request
                  </button>
                </div>
                <p style={{ fontSize: 11, color: '#92400E', marginTop: 10, textAlign: 'center' }}>
                  File will be auto-deleted after marking complete.
                </p>
              </div>
            ) : (
              <div style={{ background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 10, padding: 16, textAlign: 'center' }}>
                <p style={{ fontSize: 13, color: '#6B7280' }}>
                  {request.status === 'Completed' ? '✅ This request has been completed.' : '❌ This request was cancelled.'}
                </p>
                {request.printedAt && (
                  <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 4 }}>
                    {new Date(request.printedAt).toLocaleString()}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default RequestDetail