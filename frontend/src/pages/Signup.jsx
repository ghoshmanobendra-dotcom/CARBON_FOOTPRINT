import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

function PasswordStrength({ password }) {
  const getStrength = (pw) => {
    if (!pw) return 0;
    let score = 0;
    if (pw.length >= 6) score++;
    if (pw.length >= 10) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[^a-zA-Z0-9]/.test(pw)) score++;
    return score;
  };
  const strength = getStrength(password);
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['', 'var(--danger)', 'var(--warning)', 'var(--accent-light)', 'var(--success)'];

  if (!password) return null;
  return (
    <div style={{ marginTop: 6 }}>
      <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
        {[1, 2, 3, 4].map(i => (
          <div key={i} style={{ flex: 1, height: 4, borderRadius: 4, background: i <= strength ? colors[strength] : 'var(--border)', transition: 'background 0.3s' }} />
        ))}
      </div>
      <span style={{ fontSize: 12, color: colors[strength], fontWeight: 500 }}>{labels[strength]}</span>
    </div>
  );
}

export default function Signup() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password', '');

  const onSubmit = async ({ name, email, password }) => {
    setError('');
    setLoading(true);
    try {
      await registerUser(name, email, password);
      toast.success('Account created! Let\'s calculate your footprint 🌿');
      navigate('/calculator');
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed.';
      if (msg.includes('already exists')) {
        setError(msg + ' ');
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '3fr 2fr' }}>
      {/* Left: Form */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32, background: 'var(--bg)' }}>
        <div className="card fade-in" style={{ width: '100%', maxWidth: 440, padding: 40 }}>
          <h1 className="font-display" style={{ fontSize: 30, color: 'var(--primary)', marginBottom: 6 }}>Create your account</h1>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 28 }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>Log in</Link>
          </p>

          {error && (
            <div className="error-box" style={{ marginBottom: 20 }}>
              {error}
              {error.includes('already exists') && (
                <Link to="/login" style={{ color: 'var(--danger)', fontWeight: 700, textDecoration: 'underline', marginLeft: 4 }}>Log in instead?</Link>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="input-group">
              <label className="input-label">Full Name</label>
              <input className={`input ${errors.name ? 'input-error' : ''}`} type="text" placeholder="Your name"
                {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Name must be at least 2 characters' } })} />
              {errors.name && <span style={{ fontSize: 12, color: 'var(--danger)' }}>{errors.name.message}</span>}
            </div>

            <div className="input-group">
              <label className="input-label">Email address</label>
              <input className={`input ${errors.email ? 'input-error' : ''}`} type="email" placeholder="you@example.com"
                {...register('email', { required: 'Email is required' })} />
              {errors.email && <span style={{ fontSize: 12, color: 'var(--danger)' }}>{errors.email.message}</span>}
            </div>

            <div className="input-group">
              <label className="input-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input className={`input ${errors.password ? 'input-error' : ''}`}
                  type={showPassword ? 'text' : 'password'} placeholder="Minimum 6 characters"
                  style={{ paddingRight: 44 }}
                  {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Password must be at least 6 characters' } })} />
                <button type="button" onClick={() => setShowPassword(v => !v)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 16 }}>
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
              <PasswordStrength password={password} />
              {errors.password && <span style={{ fontSize: 12, color: 'var(--danger)' }}>{errors.password.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading} style={{ marginTop: 4, padding: '13px 0', fontSize: 15 }}>
              {loading ? <><span className="spinner" /> Creating account...</> : 'Create Account'}
            </button>
          </form>
        </div>
      </div>

      {/* Right panel */}
      <div style={{ background: 'var(--primary)', padding: 48, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 32 }} className="hide-mobile">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'white', fontWeight: 700, fontSize: 20, textDecoration: 'none', marginBottom: 16 }}>
          <span>🌿</span><span className="font-display">EcoTrace</span>
        </Link>
        <blockquote className="font-display" style={{ fontSize: 26, color: 'rgba(255,255,255,0.9)', lineHeight: 1.4, fontStyle: 'italic' }}>
          "The best time to plant a tree was 20 years ago. The second best time is now."
        </blockquote>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {['Free to use forever', 'No credit card required', 'AI-powered personalised advice'].map(stat => (
            <div key={stat} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>
              <span style={{ color: 'var(--accent-light)', fontSize: 16 }}>✓</span> {stat}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
