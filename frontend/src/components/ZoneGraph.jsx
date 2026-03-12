import { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  Filler, Tooltip, Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const API = 'http://localhost:5000/api';

export default function ZoneGraph({ selectedZone }) {
  const [history, setHistory] = useState(null);

  useEffect(() => {
    const poll = () => {
      fetch(`${API}/zone_history`)
        .then(r => r.json())
        .then(setHistory)
        .catch(() => {});
    };
    poll();
    const id = setInterval(poll, 2000);
    return () => clearInterval(id);
  }, []);

  if (!history || !history.zone_history) {
    return (
      <div className="panel">
        <div className="panel-header">
          <span className="panel-title">
            <span className="panel-badge">Analytics</span>
            Zone Temperatures
          </span>
        </div>
        <div className="no-data">Loading zone data…</div>
      </div>
    );
  }

  const zoneNames = ['Zone A', 'Zone B', 'Zone C', 'Zone D'];
  const colors = ['#16a34a', '#0284c7', '#d97706', '#dc2626']; // Green, Cyan, Amber, Red

  let datasets = [];
  const maxLen = Math.max(...history.zone_history.map(arr => arr.length));
  const labels = Array.from({ length: maxLen }, (_, i) => i);

  if (selectedZone !== null && selectedZone < history.zone_history.length) {
    // Show only selected zone
    datasets.push({
      label: `${zoneNames[selectedZone]} Temp (°C)`,
      data: history.zone_history[selectedZone],
      borderColor: colors[selectedZone % colors.length],
      backgroundColor: `${colors[selectedZone % colors.length]}1A`, // 10% opacity
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      borderWidth: 2,
    });
  } else {
    // Show all zones
    datasets = history.zone_history.map((zoneData, i) => ({
      label: zoneNames[i],
      data: zoneData,
      borderColor: colors[i % colors.length],
      backgroundColor: 'transparent',
      fill: false,
      tension: 0.4,
      pointRadius: 0,
      borderWidth: 2,
    }));
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        labels: {
          color: '#334155',
          font: { family: 'Plus Jakarta Sans', size: 10, weight: '600' },
          usePointStyle: true,
          boxWidth: 8,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#0f172a',
        bodyColor: '#334155',
        borderColor: 'rgba(0, 0, 0, 0.1)',
        borderWidth: 1,
        titleFont: { family: 'Plus Jakarta Sans', weight: '700', size: 12 },
        bodyFont: { family: 'Plus Jakarta Sans', size: 11, weight: '500' },
        cornerRadius: 6,
      },
    },
    scales: {
      x: { display: false },
      y: {
        position: 'left',
        title: { display: true, text: 'TEMP (°C)', color: '#64748b', font: { family: 'Plus Jakarta Sans', size: 9, weight: '700' } },
        grid: { color: 'rgba(0, 0, 0, 0.04)' },
        ticks: { color: '#64748b', font: { family: 'Space Mono', size: 9 } },
        suggestedMin: 20,
        suggestedMax: 35,
      },
    },
  };

  return (
    <div className="panel" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="panel-header">
        <span className="panel-title">
          <span className="panel-badge">Analytics</span>
          Zone Temperatures
        </span>
      </div>
      <div className="chart-wrapper" style={{ flex: 1, minHeight: 0 }}>
        <Line data={{ labels, datasets }} options={options} />
      </div>
    </div>
  );
}
