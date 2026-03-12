export default function AboutEcoSync() {
  return (
    <div id="why-ecosync" className="panel" style={{ marginTop: '2rem', padding: '3rem' }}>
      <div className="panel-header" style={{ justifyContent: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>Why EcoSync AI?</h2>
      </div>
      <div className="grid-2" style={{ gap: '3rem' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', color: 'var(--accent-green)', marginBottom: '1rem' }}>Our Mission</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
            EcoSync AI is dedicated to transforming data centers into sustainable powerhouses. By dynamically shifting workloads based on real-time carbon intensity and optimizing cooling systems with advanced algorithms, we significantly reduce energy consumption and environmental impact without compromising performance.
          </p>
          <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.6, paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li><strong>Intelligent Workload Routing:</strong> Move tasks to cooler regions or times with high renewable energy availability.</li>
            <li><strong>Dynamic Cooling Optimization:</strong> Adjust fan speeds and HVAC parameters precisely where and when needed.</li>
            <li><strong>Predictive Maintenance:</strong> Identify potential hardware anomalies before they cause downtime or drain excess power.</li>
          </ul>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="kpi-card green" style={{ background: 'rgba(22, 163, 74, 0.05)', border: '1px solid rgba(22, 163, 74, 0.2)' }}>
             <div className="kpi-label" style={{ color: 'var(--text-secondary)' }}>Energy Reduction</div>
             <div className="kpi-value" style={{ color: 'var(--accent-green)' }}>Up to 30%</div>
             <div className="kpi-sub" style={{ color: 'var(--text-muted)' }}>Lower PUE across facilities</div>
          </div>
          <div className="kpi-card cyan" style={{ background: 'rgba(2, 132, 199, 0.05)', border: '1px solid rgba(2, 132, 199, 0.2)' }}>
             <div className="kpi-label" style={{ color: 'var(--text-secondary)' }}>Carbon Shifted</div>
             <div className="kpi-value" style={{ color: 'var(--accent-cyan)' }}>Thousands</div>
             <div className="kpi-sub" style={{ color: 'var(--text-muted)' }}>Of tons of CO2 negated annually</div>
          </div>
        </div>
      </div>
    </div>
  );
}
