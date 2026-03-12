export default function EcoSyncSolutions() {
  return (
    <div id="solutions" className="panel" style={{ marginTop: '2rem', padding: '3rem' }}>
      <div className="panel-header" style={{ justifyContent: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>EcoSync Solutions</h2>
      </div>
      
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 3rem auto', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        We provide a comprehensive suite of AI-driven tools designed to tackle the most pressing challenges in modern data center management, blending operational excellence with environmental responsibility.
      </div>

      <div className="grid-3">
        {/* Solution 1 */}
        <div className="panel" style={{ background: 'rgba(2, 132, 199, 0.03)', border: '1px solid rgba(2, 132, 199, 0.1)', padding: '2rem' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🌡️</div>
          <h3 style={{ fontSize: '1.2rem', color: 'var(--accent-cyan)', marginBottom: '1rem', fontWeight: 700 }}>Thermal Balancing</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Eliminates hot spots by automatically migrating heavy compute tasks to cooler zones. This prevents thermal degradation and drastically reduces the need for aggressive, power-hungry CRAC (Computer Room Air Conditioning) units.
          </p>
        </div>

        {/* Solution 2 */}
        <div className="panel" style={{ background: 'rgba(22, 163, 74, 0.03)', border: '1px solid rgba(22, 163, 74, 0.1)', padding: '2rem' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🍃</div>
          <h3 style={{ fontSize: '1.2rem', color: 'var(--accent-green)', marginBottom: '1rem', fontWeight: 700 }}>Carbon-Aware Routing</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Integrates with live power grid carbon intensity APIs. When local green energy (like solar or wind) peaks, EcoSync shifts flexible workloads to capitalize on clean power, directly minimizing your facility's Scope 2 emissions.
          </p>
        </div>

        {/* Solution 3 */}
        <div className="panel" style={{ background: 'rgba(124, 58, 237, 0.03)', border: '1px solid rgba(124, 58, 237, 0.1)', padding: '2rem' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚡</div>
          <h3 style={{ fontSize: '1.2rem', color: 'var(--accent-purple)', marginBottom: '1rem', fontWeight: 700 }}>Intelligent Power Capping</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Identifies consistently idle racks and safely transitions them into low-power sleep states, waking them dynamically only when overall demand spikes. This slashes baseline "vampire" power draw across the server floor.
          </p>
        </div>
      </div>
    </div>
  );
}
