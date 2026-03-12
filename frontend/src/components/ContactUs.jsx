import { useState } from 'react';

export default function ContactUs() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div id="contact-us" className="panel" style={{ marginTop: '2rem', padding: '3rem' }}>
      <div className="panel-header" style={{ justifyContent: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>Contact Us</h2>
      </div>

      <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3rem auto', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        Interested in deploying EcoSync AI in your data center? Reach out to our team to discuss your specific infrastructure requirements and schedule a technical demonstration.
      </div>

      <div style={{ maxWidth: '600px', margin: '0 auto', background: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-sm)' }}>
        {submitted ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--accent-green)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Message Received</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Thank you for reaching out. An EcoSync engineer will contact you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>First Name *</label>
                <input required type="text" placeholder="Jane" style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Last Name *</label>
                <input required type="text" placeholder="Doe" style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Work Email *</label>
              <input required type="email" placeholder="jane@company.com" style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Facility Size (MW)</label>
              <select style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}>
                <option>Less than 1 MW</option>
                <option>1 - 10 MW</option>
                <option>10 - 50 MW</option>
                <option>50+ MW</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Message</label>
              <textarea placeholder="How can EcoSync help you?" rows="4" style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }}></textarea>
            </div>

            <button type="submit" style={{ marginTop: '1rem', background: 'var(--accent-green)', color: 'black', fontWeight: 800, padding: '1rem', borderRadius: '4px', border: 'none', cursor: 'pointer', transition: 'opacity 0.2s' }}>
              SEND INQUIRY
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
