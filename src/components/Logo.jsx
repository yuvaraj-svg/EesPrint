const Logo = ({ size = 'md' }) => {
  const sizes = {
    sm: { box: 24, svg: 14, text: 14 },
    md: { box: 32, svg: 18, text: 19 },
    lg: { box: 52, svg: 30, text: 32 },
  }
  const s = sizes[size]

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{
        width: s.box, height: s.box,
        background: '#FACC15', borderRadius: 8,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0
      }}>
        <svg width={s.svg} height={s.svg} viewBox="0 0 24 24" fill="none">
          <rect x="4" y="3" width="11" height="14" rx="1.5" fill="#111"/>
          <rect x="6" y="6" width="7" height="1.5" rx="0.75" fill="#FACC15"/>
          <rect x="6" y="9" width="5" height="1.5" rx="0.75" fill="#FACC15"/>
          <rect x="6" y="12" width="6" height="1.5" rx="0.75" fill="#FACC15"/>
          <rect x="3" y="13" width="14" height="7" rx="2" fill="#FACC15"/>
          <rect x="5" y="15.5" width="3" height="2" rx="0.5" fill="#111"/>
          <circle cx="14" cy="16.5" r="1" fill="#111"/>
        </svg>
      </div>
      <span style={{ fontSize: s.text, fontWeight: 800, letterSpacing: '-0.5px', color: '#fff' }}>
        Ees<span style={{ color: '#FACC15' }}>Print</span>
      </span>
    </div>
  )
}

export default Logo