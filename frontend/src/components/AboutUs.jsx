export default function AboutUs() {
  return (
    <div id="about-us" className="panel" style={{ marginTop: '2rem', padding: '3rem' }}>
      <div className="panel-header" style={{ justifyContent: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>About Us</h2>
      </div>
      
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 3rem auto', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
          We are <strong>Team Ecoes</strong>, passionate developers on a mission to build a sustainable digital future. 
        </p>
        <p>
          EcoSync AI was created to solve the rapidly growing energy crisis in modern server infrastructure. By integrating advanced software solutions directly into hardware management layers, we aim to bridge the gap between high-performance computing and environmental responsibility.
        </p>
      </div>

      <div style={{ background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', padding: '2rem', marginTop: '3rem' }}>
        <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '1.5rem', textAlign: 'center', fontWeight: 700 }}>Our AI Architecture</h3>
        <div className="grid-2">
          {/* Workload Mod */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ fontSize: '1.5rem', background: 'white', padding: '0.5rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>🧠</div>
            <div>
              <h4 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Workload Optimizer</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                A custom heuristic engine that continuously scores server racks based on real-time temperature and CPU load, migrating heavy processes away from thermal danger zones.
              </p>
            </div>
          </div>

          {/* Cooling Mod */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ fontSize: '1.5rem', background: 'white', padding: '0.5rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>❄️</div>
            <div>
              <h4 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Dynamic Cooling Agent</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                A closed-loop control system that manages localized HVAC fan speeds. It aggressively cools during load spikes and safely dials back during idle periods to slash PUE.
              </p>
            </div>
          </div>

          {/* Renewable Mod */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ fontSize: '1.5rem', background: 'white', padding: '0.5rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>☀️</div>
            <div>
              <h4 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Carbon-Aware Scheduler</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Monitors external grid APIs. When the grid is powered by renewables, the scheduler shifts deferrable jobs to immediately utilize 'clean' energy.
              </p>
            </div>
          </div>

          {/* Predictive Mod */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ fontSize: '1.5rem', background: 'white', padding: '0.5rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>📈</div>
            <div>
              <h4 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Predictive Maintenance Engine</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Analyzes telemetry streams using Z-Score statistical anomaly detection, proactively alerting operators to failing hardware before outages occur.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
