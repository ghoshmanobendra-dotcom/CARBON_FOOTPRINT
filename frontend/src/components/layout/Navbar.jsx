import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'white',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
      transition: 'all 0.2s ease',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: 64, gap: 32 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 18, color: 'var(--primary)' }}>
          <span style={{ fontSize: 22 }}>🌿</span>
          <span className="font-display">EcoTrace</span>
        </Link>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: 4, flex: 1 }} className="hide-mobile">
          {[
            { to: '/dashboard', label: 'Dashboard' },
            { to: '/calculator', label: 'Calculator' },
            { to: '/advice', label: 'AI Advice' },
          ].map(({ to, label }) => (
            <Link key={to} to={to} style={{
              padding: '6px 14px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              color: location.pathname === to ? 'var(--primary)' : 'var(--text-muted)',
              borderBottom: location.pathname === to ? '2px solid var(--primary)' : '2px solid transparent',
              transition: 'color 0.15s',
            }}>{label}</Link>
          ))}
        </div>

        {/* Auth buttons */}
        <div style={{ display: 'flex', gap: 8, marginLeft: 'auto' }}>
          <Link to="/login" className="btn btn-ghost btn-sm">Log In</Link>
          <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
        </div>
      </div>
    </nav>
  );
}
