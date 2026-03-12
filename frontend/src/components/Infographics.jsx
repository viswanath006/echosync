export default function Infographics() {
  return (
    <div className="grid-2" style={{ marginTop: '3rem', marginBottom: '2rem' }}>
      
      {/* ── Infographic Left ── */}
      <div className="panel" style={{ 
        padding: 0, 
        display: 'flex', 
        overflow: 'hidden',
        background: 'rgba(20, 40, 30, 0.4)',
        borderColor: 'rgba(255,255,255,0.1)'
      }}>
        {/* Mock Image Side */}
        <div style={{ flex: '0 0 45%', background: 'linear-gradient(135deg, rgba(34,197,94,0.3), rgba(2,132,199,0.3))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ padding: '2rem', textAlign: 'center', color: 'rgba(255,255,255,0.8)' }}>
             <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem', color: 'var(--accent-green-light)' }}>
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
             </svg>
          </div>
        </div>
        {/* Text Side */}
        <div style={{ padding: '2rem', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.75rem', lineHeight: 1.2 }}>WHERE SUSTAINABILITY MEETS STYLE.</h3>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', marginBottom: '1.5rem', lineHeight: 1.5 }}>With green designs and recycling we're making the world eco-friendly.</p>
          <button 
            style={{ 
              alignSelf: 'flex-start',
              background: 'transparent', 
              border: 'none', 
              color: 'white', 
              fontWeight: 700, 
              fontSize: '0.8rem', 
              letterSpacing: '0.5px',
              cursor: 'pointer',
              padding: 0,
              borderBottom: '2px solid var(--accent-green-light)'
            }}
            onClick={() => document.getElementById('solutions')?.scrollIntoView({ behavior: 'smooth' })}
          >
            DISCOVER OUR SERVICES
          </button>
        </div>
      </div>

      {/* ── Infographic Right Side Split ── */}
      <div className="grid-2" style={{ gap: '1.5rem' }}>
        
        {/* Customers Box */}
        <div className="panel" style={{ 
            background: 'rgba(20, 40, 30, 0.4)', 
            borderColor: 'rgba(255,255,255,0.1)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            color: 'white', textAlign: 'center'
        }}>
           <div style={{ display: 'flex', marginBottom: '1rem' }}>
             <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#fca5a5', border: '2px solid rgba(20, 40, 30, 1)' }} />
             <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#93c5fd', border: '2px solid rgba(20, 40, 30, 1)', marginLeft: -15 }} />
             <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#fdba74', border: '2px solid rgba(20, 40, 30, 1)', marginLeft: -15 }} />
           </div>
           <div style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1 }}>10M+</div>
           <div style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.5px' }}>CUSTOMERS</div>
        </div>

        {/* Efficiency Box */}
        <div className="panel" style={{ 
            background: 'rgba(20, 40, 30, 0.4)', 
            borderColor: 'rgba(255,255,255,0.1)',
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            color: 'white'
        }}>
           <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🌲</div>
           <h4 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '0.5rem', lineHeight: 1.2 }}>EFFICIENT SOLAR PANELS</h4>
           <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>Our solar panels deliver maximum efficiency ensuring you get the most out of every ray.</p>
        </div>

      </div>

    </div>
  );
}
