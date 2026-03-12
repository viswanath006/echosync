import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api';

export default function ServerTable({ selectedZone }) {
  const [racks, setRacks] = useState([]);

  useEffect(() => {
    const poll = () => {
      fetch(`${API}/status`)
        .then(r => r.json())
        .then(d => setRacks(d.racks || []))
        .catch(() => {});
    };
    poll();
    const id = setInterval(poll, 2000);
    return () => clearInterval(id);
  }, []);

  if (!racks.length) {
    return <div className="no-data">Loading server data…</div>;
  }

  const filteredRacks = selectedZone !== null && selectedZone !== undefined 
    ? racks.filter(r => r.zone_id === selectedZone)
    : racks;

  return (
    <div className="panel">
      <div className="panel-header">
        <span className="panel-title">
          <span className="panel-badge">Hardware</span>
          Active Racks {selectedZone !== null && selectedZone !== undefined ? `(Zone ${String.fromCharCode(65 + selectedZone)})` : ''}
        </span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>{filteredRacks.length} Online</span>
      </div>
      <div style={{ overflowX: 'auto', maxHeight: '350px' }}>
        <table className="server-table">
          <thead>
            <tr>
              <th>Rack</th>
              <th>Zone</th>
              <th>CPU %</th>
              <th>Temp °C</th>
              <th>Power W</th>
              <th>Fan %</th>
              <th>Health</th>
              <th>Tasks</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredRacks.map(r => (
              <tr key={r.rack_id}>
                <td style={{ fontWeight: 600, color: 'var(--accent-cyan)' }}>R{r.rack_id}</td>
                <td>{String.fromCharCode(65 + r.zone_id)}</td>
                <td style={{
                  color: r.cpu_load > 80 ? 'var(--accent-red)'
                    : r.cpu_load > 50 ? 'var(--accent-amber)'
                    : 'var(--accent-green)'
                }}>
                  {r.cpu_load}%
                </td>
                <td style={{
                  color: r.temperature > 35 ? 'var(--accent-red)'
                    : r.temperature > 28 ? 'var(--accent-amber)'
                    : 'var(--accent-green)'
                }}>
                  {r.temperature}°
                </td>
                <td>{r.power_watts}</td>
                <td>{r.fan_speed}%</td>
                <td style={{
                  color: r.health_score < 50 ? 'var(--accent-red)'
                    : r.health_score < 80 ? 'var(--accent-amber)'
                    : 'var(--accent-green)'
                }}>
                  {r.health_score}%
                </td>
                <td>{r.task_count}</td>
                <td><span className={`status-badge ${r.status}`}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
