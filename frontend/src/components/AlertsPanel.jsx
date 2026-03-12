import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api';

export default function AlertsPanel() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const poll = () => {
      fetch(`${API}/alerts`)
        .then(r => r.json())
        .then(d => setAlerts(d.alerts || []))
        .catch(() => {});
    };
    poll();
    const id = setInterval(poll, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="panel">
      <div className="panel-header">
        <span className="panel-title">
          <span className="panel-badge">Alerts</span>
          System Health
        </span>
        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: alerts.length ? 'var(--accent-amber)' : 'var(--accent-green)' }}>
          {alerts.length ? `${alerts.length} Issues Detected` : 'All Clear'}
        </span>
      </div>
      {alerts.length === 0 ? (
        <div className="no-data" style={{ padding: '3rem 1rem' }}>
          <div>🌿</div>
          <div style={{ marginTop: '0.5rem', color: 'var(--accent-green)', fontWeight: 600 }}>Zero Anomalies</div>
          <div style={{ fontSize: '0.85rem' }}>All systems operating efficiently</div>
        </div>
      ) : (
        <div className="alerts-list">
          {alerts.slice(0, 10).map((a, i) => (
            <div key={i} className={`alert-item ${a.severity}`}>
              <span className={`alert-badge ${a.severity}`}>{a.severity}</span>
              <span>{a.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
