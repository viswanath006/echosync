import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api';

export default function RenewableGauge() {
  const [carbon, setCarbon] = useState(null);

  useEffect(() => {
    const poll = () => {
      fetch(`${API}/carbon`)
        .then(r => r.json())
        .then(d => setCarbon(d.current))
        .catch(() => {});
    };
    poll();
    const id = setInterval(poll, 2000);
    return () => clearInterval(id);
  }, []);

  if (!carbon) {
    return (
      <div className="panel">
        <div className="panel-header">
          <span className="panel-title">🌱 Renewable Energy</span>
        </div>
        <div className="no-data">Loading…</div>
      </div>
    );
  }

  const pct = carbon.renewable_pct;
  const r = 60;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;

  // Color based on renewable %
  let strokeColor = '#f87171';  // red (low renewable)
  if (pct > 60) strokeColor = '#34d399'; // green
  else if (pct > 30) strokeColor = '#fbbf24'; // amber

  return (
    <div className="panel">
      <div className="panel-header">
        <span className="panel-title">
          <span className="panel-badge">Energy</span>
          Power Source
        </span>
      </div>
      <div className="gauge-container">
        <div className="gauge-ring">
          <svg width="140" height="140" viewBox="0 0 140 140">
            <circle className="track" cx="70" cy="70" r={r} />
            <circle
              className="fill"
              cx="70" cy="70" r={r}
              stroke={strokeColor}
              strokeDasharray={circ}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="gauge-value">
            <span className="gauge-pct" style={{ color: strokeColor }}>{pct}%</span>
            <span className="gauge-label">Renewable</span>
          </div>
        </div>

        <div className="source-tag">
          {carbon.solar_available ? '☀️' : '🌙'}{' '}
          {carbon.wind_available ? '💨' : ''}{' '}
          {carbon.energy_source}
        </div>

        <div style={{
          display: 'flex', gap: '1rem', justifyContent: 'center',
          fontSize: '0.7rem', color: 'var(--text-muted)',
        }}>
          <span>Carbon: <b style={{ color: carbon.carbon_score > 70 ? 'var(--accent-red)' : 'var(--accent-cyan)' }}>
            {carbon.carbon_score}
          </b></span>
        </div>
      </div>
    </div>
  );
}
