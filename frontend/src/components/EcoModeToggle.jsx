import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api';

export default function EcoModeToggle() {
  const [ecoMode, setEcoMode] = useState(false);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    // Get initial state
    fetch(`${API}/status`)
      .then(r => r.json())
      .then(d => setEcoMode(d.eco_mode))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!ecoMode) return;
    const poll = () => {
      fetch(`${API}/logs`)
        .then(r => r.json())
        .then(d => setLogs(d.logs || []))
        .catch(() => {});
    };
    poll();
    const id = setInterval(poll, 2000);
    return () => clearInterval(id);
  }, [ecoMode]);

  const toggle = () => {
    const next = !ecoMode;
    fetch(`${API}/ecomode`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled: next }),
    })
      .then(r => r.json())
      .then(d => setEcoMode(d.eco_mode))
      .catch(() => {});
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <span className="panel-title">
          <span className="panel-badge">Control</span>
          Eco-Mode AI
        </span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', margin: '2rem 0' }}>
        <div className="eco-toggle-wrapper" onClick={toggle} style={{ cursor: 'pointer', padding: '0.75rem 1rem 0.75rem 2rem' }}>
          <span className={`eco-label ${ecoMode ? 'active' : 'inactive'}`} style={{ fontSize: '1.1rem', marginRight: '1rem' }}>
            {ecoMode ? 'ON' : 'OFF'}
          </span>
          <div className={`eco-toggle ${ecoMode ? 'active' : ''}`}>
            <div className="knob" />
          </div>
        </div>
      </div>

      {ecoMode ? (
        <div className="opt-log">
          {logs.length === 0 && (
            <div className="no-data" style={{ height: 60 }}>Waiting for optimisation events…</div>
          )}
          {logs.slice(-20).reverse().map((log, i) => (
            <div key={i} className={`opt-log-entry ${log.module || ''}`}>
              <span className="opt-log-tag" style={{
                color: log.module === 'cooling' ? 'var(--accent-cyan)'
                  : log.module === 'workload' ? 'var(--accent-purple)'
                  : 'var(--accent-green)',
              }}>
                [{log.module?.toUpperCase()}]
              </span>
              {log.detail || log.reason || log.action || JSON.stringify(log)}
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginTop: '1.5rem', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-secondary)' }}>
            AI Optimization is Inactive
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, maxWidth: '80%' }}>
            Enable Eco-Mode to dynamically balance Cooling, Workload Migration, and Renewable Energy.
          </span>
        </div>
      )}
    </div>
  );
}
