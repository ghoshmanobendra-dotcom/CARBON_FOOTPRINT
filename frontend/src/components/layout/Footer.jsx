import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '40px 0 24px', marginTop: 'auto' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 32, marginBottom: 32 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 18, color: 'var(--primary)', marginBottom: 8 }}>
              <span>🌿</span>
              <span className="font-display">EcoTrace</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', maxWidth: 220, lineHeight: 1.5 }}>
              Empowering actionable clarity for a sustainable future.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Privacy Policy', 'Terms of Service'].map(l => (
                <span key={l} style={{ fontSize: 13, color: 'var(--text-muted)', cursor: 'pointer' }}>{l}</span>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Contact Us', 'Methodology'].map(l => (
                <span key={l} style={{ fontSize: 13, color: 'var(--text-muted)', cursor: 'pointer' }}>{l}</span>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 13, color: 'var(--text-muted)', cursor: 'pointer' }}>API Documentation</span>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, fontSize: 12, color: 'var(--text-muted)' }}>
          © 2024 EcoTrace. Empowering actionable clarity for a sustainable future.
        </div>
      </div>
    </footer>
  );
}
