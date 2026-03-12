import React from 'react';

export default function ImpactStats() {
  const stats = [
    { label: 'Carbon Offset', value: '840 Tons', icon: '☁️', color: 'var(--accent-cyan)' },
    { label: 'Trees Equivalent', value: '15,402', icon: '🌲', color: 'var(--accent-green)' },
    { label: 'Water Saved', value: '1.2M Gal', icon: '💧', color: '#60a5fa' },
    { label: 'Homes Powered', value: '850', icon: '🏠', color: 'var(--accent-amber)' },
  ];

  return (
    <div style={{
      display: 'grid', 
      gridTemplateColumns: 'repeat(4, 1fr)', 
      gap: '1.5rem', 
      height: '100%'
    }}>
      {stats.map((s, i) => (
        <div key={i} className="panel" style={{ 
            display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' 
        }}>
          <div style={{ 
              fontSize: '2rem', 
              width: 50, height: 50, 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(255,255,255,0.5)',
              borderRadius: '12px',
              border: `1px solid ${s.color}40`
          }}>
            {s.icon}
          </div>
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.2 }}>{s.value}</div>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
