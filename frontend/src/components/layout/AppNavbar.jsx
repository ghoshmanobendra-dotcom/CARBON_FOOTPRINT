import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AppNavbar() {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dropRef = useRef(null);

  const initials = user?.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'U';

  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropdownOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navItems = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/calculator', label: 'Calculator' },
    { to: '/advice', label: 'AI Advice' },
  ];

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'white',
      borderBottom: '1px solid var(--border)',
      boxShadow: 'var(--shadow-sm)',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: 64, gap: 32 }}>
        <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 18, color: 'var(--primary)' }}>
          <span style={{ fontSize: 22 }}>🌿</span>
          <span className="font-display">EcoTrace</span>
        </Link>

        <div style={{ display: 'flex', gap: 4, flex: 1 }} className="hide-mobile">
          {navItems.map(({ to, label }) => (
            <Link key={to} to={to} style={{
              padding: '6px 14px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              color: location.pathname === to ? 'var(--primary)' : 'var(--text-muted)',
              borderBottom: location.pathname === to ? '2px solid var(--primary)' : '2px solid transparent',
            }}>{label}</Link>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 'auto' }} ref={dropRef}>
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setDropdownOpen(v => !v)}
              style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'var(--primary)', color: 'white',
                border: 'none', cursor: 'pointer',
                fontWeight: 700, fontSize: 13, fontFamily: 'Inter, sans-serif',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
              aria-label="User menu"
            >{initials}</button>

            {dropdownOpen && (
              <div style={{
                position: 'absolute', right: 0, top: 44,
                background: 'white', border: '1px solid var(--border)',
                borderRadius: 12, boxShadow: 'var(--shadow)',
                minWidth: 180, padding: '6px 0',
                zIndex: 200,
              }}>
                <div style={{ padding: '10px 16px', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                  <div style={{ fontWeight: 600, color: 'var(--text)' }}>{user?.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{user?.email}</div>
                </div>
                <Link to="/profile" onClick={() => setDropdownOpen(false)} style={{ display: 'block', padding: '9px 16px', fontSize: 14, color: 'var(--text)', transition: 'background 0.1s' }}
                  onMouseEnter={e => e.target.style.background = 'var(--bg)'}
                  onMouseLeave={e => e.target.style.background = 'transparent'}>
                  Profile Settings
                </Link>
                <button
                  onClick={handleLogout}
                  style={{ display: 'block', width: '100%', textAlign: 'left', padding: '9px 16px', fontSize: 14, color: 'var(--danger)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}
                  onMouseEnter={e => e.target.style.background = 'var(--danger-bg)'}
                  onMouseLeave={e => e.target.style.background = 'transparent'}>
                  Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
