import { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  Filler, Tooltip, Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const API = 'http://localhost:5000/api';

export default function EnergyChart() {
  const [history, setHistory] = useState(null);

  useEffect(() => {
    const poll = () => {
      fetch(`${API}/history`)
        .then(r => r.json())
        .then(setHistory)
        .catch(() => {});
    };
    poll();
    const id = setInterval(poll, 2000);
    return () => clearInterval(id);
  }, []);

  if (!history || !history.total_power?.length) {
    return (
      <div className="panel">
        <div className="panel-header">
          <span className="panel-title">⚡ Energy & Carbon Trends</span>
        </div>
        <div className="no-data">Collecting data…</div>
      </div>
    );
  }

  const labels = history.total_power.map((_, i) => i);

  const data = {
    labels,
    datasets: [
      {
        label: 'Power (W)',
        data: history.total_power,
        borderColor: '#0284c7', // cyan
        backgroundColor: 'rgba(2, 132, 199, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2,
        yAxisID: 'y',
      },
      {
        label: 'Carbon Score',
        data: history.carbon_scores,
        borderColor: '#dc2626', // red
        backgroundColor: 'rgba(220, 38, 38, 0.05)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2,
        yAxisID: 'y1',
      },
      {
        label: 'Renewable %',
        data: history.renewable_pct,
        borderColor: '#16a34a', // green
        backgroundColor: 'rgba(22, 163, 74, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2,
        borderDash: [5, 5],
        yAxisID: 'y1',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        labels: {
          color: '#334155',
          font: { family: 'Plus Jakarta Sans', size: 12, weight: '600' },
          usePointStyle: true,
          pointStyleWidth: 10,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#0f172a',
        bodyColor: '#334155',
        borderColor: 'rgba(0, 0, 0, 0.1)',
        borderWidth: 1,
        titleFont: { family: 'Plus Jakarta Sans', weight: '700', size: 13 },
        bodyFont: { family: 'Plus Jakarta Sans', size: 12, weight: '500' },
        cornerRadius: 8,
        padding: 12,
        boxPadding: 4,
      },
    },
    scales: {
      x: { display: false },
      y: {
        position: 'left',
        title: { display: true, text: 'POWER (W)', color: '#64748b', font: { family: 'Plus Jakarta Sans', size: 10, weight: '700' } },
        grid: { color: 'rgba(0, 0, 0, 0.04)' },
        ticks: { color: '#64748b', font: { family: 'Space Mono', size: 10 } },
      },
      y1: {
        position: 'right',
        min: 0, max: 100,
        title: { display: true, text: 'INDEX SCORE %', color: '#64748b', font: { family: 'Plus Jakarta Sans', size: 10, weight: '700' } },
        grid: { display: false },
        ticks: { color: '#64748b', font: { family: 'Space Mono', size: 10 } },
      },
    },
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <span className="panel-title">
          <span className="panel-badge">Analytics</span>
          Performance Trends
        </span>
      </div>
      <div className="chart-wrapper">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
