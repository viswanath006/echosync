import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api';

export default function KPICards({ selectedZone }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    const poll = () => {
      fetch(`${API}/status`)
        .then(r => r.json())
        .then(setData)
        .catch(() => {});
    };
    poll();
    const id = setInterval(poll, 2000);
    return () => clearInterval(id);
  }, []);

  if (!data) {
    return (
      <div className="kpi-grid">
        {[1,2,3,4,5,6].map(i => (
          <div key={i} className="kpi-card skeleton" style={{ height: 100 }} />
        ))}
      </div>
    );
  }

  // Determine if we should show global or zone-specific data
  let displayData = { ...data };
  let isZoneFiltered = false;

  if (selectedZone !== null && selectedZone !== undefined && data.racks) {
    const zoneRacks = data.racks.filter(r => r.zone_id === selectedZone);
    if (zoneRacks.length > 0) {
      isZoneFiltered = true;
      const zonePowerW = zoneRacks.reduce((sum, r) => sum + r.power_watts, 0);
      const zoneAvgTemp = zoneRacks.reduce((sum, r) => sum + r.temperature, 0) / zoneRacks.length;
      const zoneTasks = zoneRacks.reduce((sum, r) => sum + r.task_count, 0);
      
      displayData = {
        ...data,
        total_power_kw: (zonePowerW / 1000).toFixed(1),
        total_power_w: zonePowerW,
        active_racks: zoneRacks.length,
        avg_temperature: zoneAvgTemp.toFixed(1),
        total_tasks: zoneTasks,
      };
    }
  }

  const cards = [
    {
      label: isZoneFiltered ? `ZONE_${String.fromCharCode(65 + selectedZone)}_PWR` : 'TOTAL_PWR_DRAW',
      value: `${displayData.total_power_kw}`,
      unit: 'kW',
      color: 'cyan',
      sub: `${displayData.total_power_w.toFixed(0)} W // ${displayData.active_racks} NODES`,
    },
    {
      label: isZoneFiltered ? `ZONE_${String.fromCharCode(65 + selectedZone)}_TEMP` : 'AVG_SYS_TEMP',
      value: `${displayData.avg_temperature}`,
      unit: '°C',
      color: displayData.avg_temperature > 32 ? 'red' : displayData.avg_temperature > 28 ? 'amber' : 'green',
      sub: displayData.avg_temperature > 32 ? 'CRITICAL TEMP DETECTED' : 'THERMAL_NOMINAL',
    },
    {
      label: 'PUE_INDEX',
      value: `${displayData.pue}`,
      unit: '',
      color: displayData.pue < 1.3 ? 'green' : displayData.pue < 1.5 ? 'amber' : 'red',
      sub: displayData.pue < 1.3 ? 'EFFICIENCY: OPTIMAL' : displayData.pue < 1.5 ? 'EFFICIENCY: STABLE' : 'WARNING: SUB_OPTIMAL',
    },
    {
      label: 'CARBON_OFFSET',
      value: `${displayData.renewable?.co2_saved_kg?.toFixed(2) || '0.00'}`,
      unit: 'kg',
      color: 'green',
      sub: `${displayData.renewable?.energy_shifted_kwh?.toFixed(3) || '0'} kWh SHIFTED`,
    },
    {
      label: isZoneFiltered ? `ZONE_${String.fromCharCode(65 + selectedZone)}_NODES` : 'ACTIVE_NODES',
      value: `${displayData.active_racks}`,
      unit: isZoneFiltered ? `/ 5` : `/ 20`,
      color: 'purple',
      sub: `PROCESSES: ${displayData.total_tasks}`,
    },
    {
      label: 'OVERRIDE_AI',
      value: data.eco_mode ? 'ONLINE' : 'OFFLINE',
      unit: '',
      color: data.eco_mode ? 'green' : 'amber',
      sub: data.eco_mode ? 'AI_CTL: ACTIVE' : 'MANUAL_MODE',
    },
  ];

  return (
    <div className="kpi-grid">
      {cards.slice(0, 3).map((c, i) => (
        <div key={i} className={`kpi-card ${c.color}`}>
          {/* We use an emoji/icon placeholder similar to the reference image */}
          <div className="kpi-icon">
            {i === 0 ? '⚡' : i === 1 ? '🌡️' : '📊'}
          </div>
          <span className="kpi-label">{c.label}</span>
          <span className="kpi-value">
            {c.value}
            {c.unit && <span style={{ fontSize: '1rem', opacity: 0.8, marginLeft: 4 }}>{c.unit}</span>}
          </span>
          <span className="kpi-sub">{c.sub}</span>
        </div>
      ))}
    </div>
  );
}
