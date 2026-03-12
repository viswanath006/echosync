import { useState, useEffect, Fragment } from 'react';

const API = 'http://localhost:5000/api';

function tempToColor(temp) {
  // Green (20°C) → Red (35°C+)
  const t = Math.max(20, Math.min(35, temp));
  const ratio = (t - 20) / (35 - 20); // 0 to 1
  
  if (ratio < 0.3) {
    // 20 - 24.5C: Stay mostly green, add a little red
    const r = Math.round(ratio * (1/0.3) * 200);
    return `rgba(${r}, 180, 50, 0.9)`;
  } else {
    // 24.5 - 35C+: Rapidly drop green, max out red
    const r = Math.min(255, 200 + Math.round((ratio - 0.3) * (1/0.7) * 55));
    const g = Math.max(30, 180 - Math.round((ratio - 0.3) * (1/0.7) * 150));
    return `rgba(${r}, ${g}, 40, 0.9)`;
  }
}

export default function ThermalHeatmap({ selectedZone, onZoneSelect }) {
  const [grid, setGrid] = useState(null);

  useEffect(() => {
    const poll = () => {
      fetch(`${API}/heatmap`)
        .then(r => r.json())
        .then(d => setGrid(d.grid))
        .catch(() => {});
    };
    poll();
    const id = setInterval(poll, 2000);
    return () => clearInterval(id);
  }, []);

  if (!grid) {
    return <div className="no-data">Loading thermal data…</div>;
  }

  const zoneNames = ['Zone A', 'Zone B', 'Zone C', 'Zone D'];

  return (
    <div className="panel">
      <div className="panel-header">
        <span className="panel-title">
          <span className="panel-badge">Map</span>
          Thermal Load
        </span>
      </div>
      <div className="heatmap-grid">
        {grid.map((zone, zi) => {
          const isSelected = selectedZone === zi;
          const isFaded = selectedZone !== null && !isSelected;
          
          return (
          <Fragment key={zi}>
            <div 
              key={`label-${zi}`} 
              className={`heatmap-zone-label ${isSelected ? 'active-zone' : ''}`}
              style={{
                cursor: 'pointer',
                opacity: isFaded ? 0.4 : 1,
                color: isSelected ? 'var(--accent-green)' : 'var(--text-secondary)',
                transition: 'all 0.3s'
              }}
              onClick={() => onZoneSelect(isSelected ? null : zi)}
            >
              {zoneNames[zi]} {isSelected && '(Selected)'}
            </div>
            {zone.map((temp, ri) => {
              const rackNum = zi * 5 + ri + 1;
              return (
                <div
                  key={`${zi}-${ri}`}
                  className="heatmap-cell"
                  style={{
                    background: `linear-gradient(135deg, ${tempToColor(temp)}, ${tempToColor(temp - 2)})`,
                    boxShadow: temp > 35 ? `0 0 12px ${tempToColor(temp)}40` : 'none',
                    opacity: isFaded ? 0.3 : 1,
                    transform: isFaded ? 'scale(0.95)' : 'none',
                  }}
                  title={`Rack ${rackNum}: ${temp}°C`}
                  onClick={() => onZoneSelect(isSelected ? null : zi)}
                >
                  <span className="rack-label">R{rackNum}</span>
                  <span>{temp}°</span>
                </div>
              );
            })}
          </Fragment>
          );
        })}
      </div>
    </div>
  );
}
