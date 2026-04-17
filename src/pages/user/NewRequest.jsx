import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import UserLayout from '../../components/UserLayout'
import { createRequestAPI } from '../../services/api'

const NewRequest = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    copies: 1,
    colorMode: 'Black & White',
    paperSize: 'A4',
    orientation: 'Portrait',
    printSide: 'Single Side',
    pageRange: '',
    notes: '',
  })
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleFile = (e) => { if (e.target.files[0]) setFile(e.target.files[0]) }

  const handleSubmit = async () => {
    if (!file) { setError('Please upload a file first.'); return }
    try {
      setLoading(true)
      setError('')
      const formData = new FormData()
      formData.append('file', file)
      formData.append('copies', form.copies)
      formData.append('colorMode', form.colorMode)
      formData.append('paperSize', form.paperSize)
      formData.append('orientation', form.orientation)
      formData.append('printSide', form.printSide)
      formData.append('pageRange', form.pageRange || 'All pages')
      formData.append('notes', form.notes)
      await createRequestAPI(formData)
      alert('Print request submitted! Admin will process it soon.')
      navigate('/my-requests')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%', border: '1px solid #E5E7EB', borderRadius: 6,
    padding: '9px 12px', fontSize: 13, marginTop: 4,
    outline: 'none', boxSizing: 'border-box', background: '#fff'
  }
  const labelStyle = { fontSize: 12, color: '#6B7280', fontWeight: 500 }

  return (
    <UserLayout>
      <div style={{ padding: 32 }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 4 }}>New Print Request</h2>
        <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 24 }}>Upload your file and set print preferences below.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

          {/* Left — Upload */}
          <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, padding: 18 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Upload Document</h3>
            <label htmlFor="fileInput" style={{
              border: '2px dashed #E5E7EB', borderRadius: 10, padding: 32,
              textAlign: 'center', cursor: 'pointer', display: 'block',
              background: file ? '#F0FDF4' : '#fff'
            }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>📂</div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Drop file here or click to upload</div>
              <div style={{ fontSize: 11, color: '#6B7280', marginTop: 4 }}>PDF, DOCX, JPG, PNG supported</div>
              <input id="fileInput" type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={handleFile} style={{ display: 'none' }} />
            </label>

            {file && (
              <div style={{ marginTop: 12, background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 6, padding: 10, fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span>✅</span>
                <span><strong>{file.name}</strong> — {(file.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
            )}

            {error && (
              <div style={{ marginTop: 10, background: '#FEE2E2', border: '1px solid #FECACA', borderRadius: 6, padding: 10, fontSize: 12, color: '#991B1B' }}>
                {error}
              </div>
            )}
          </div>

          {/* Right — Settings */}
          <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, padding: 18 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Print Settings</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={labelStyle}>Number of Copies</label>
                <input name="copies" type="number" min="1" value={form.copies} onChange={handleChange} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Color Mode</label>
                <select name="colorMode" value={form.colorMode} onChange={handleChange} style={inputStyle}>
                  <option>Black &amp; White</option>
                  <option>Color</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Paper Size</label>
                <select name="paperSize" value={form.paperSize} onChange={handleChange} style={inputStyle}>
                  <option>A4</option><option>A3</option><option>Letter</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Orientation</label>
                <select name="orientation" value={form.orientation} onChange={handleChange} style={inputStyle}>
                  <option>Portrait</option><option>Landscape</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Print Side</label>
                <select name="printSide" value={form.printSide} onChange={handleChange} style={inputStyle}>
                  <option>Single Side</option><option>Double Side</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Page Range</label>
                <input name="pageRange" placeholder="All pages (e.g. 1-10)" value={form.pageRange} onChange={handleChange} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Notes to Admin</label>
                <textarea name="notes" placeholder="Any special instructions..." value={form.notes} onChange={handleChange} style={{ ...inputStyle, height: 70, resize: 'none' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
          <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', color: '#6B7280', border: '1px solid #E5E7EB', padding: '9px 20px', borderRadius: 6, fontSize: 13, cursor: 'pointer' }}>
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={loading} style={{ background: '#FACC15', color: '#111', border: 'none', padding: '9px 24px', borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: 'pointer', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Submitting...' : 'Submit Request 🖨️'}
          </button>
        </div>
      </div>
    </UserLayout>
  )
}

export default NewRequest