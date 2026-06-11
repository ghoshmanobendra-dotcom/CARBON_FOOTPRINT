import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async ({ email, password }) => {
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`Welcome back, ${user.name}! 🌿`);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '2fr 3fr' }}>
      {/* Left panel */}
      <div style={{ background: 'var(--primary)', padding: 48, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 32 }} className="hide-mobile">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'white', fontWeight: 700, fontSize: 20, textDecoration: 'none', marginBottom: 16 }}>
          <span>🌿</span><span className="font-display">EcoTrace</span>
        </Link>
        <blockquote className="font-display" style={{ fontSize: 28, color: 'rgba(255,255,255,0.9)', lineHeight: 1.4, fontStyle: 'italic' }}>
          "Every action you take today shapes the climate of tomorrow."
        </blockquote>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 16 }}>
          {[
            '10,000+ users tracking their footprint',
            'Average 23% reduction in 3 months',
            'Trusted by sustainability teams',
          ].map(stat => (
            <div key={stat} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>
              <span style={{ color: 'var(--accent-light)', fontSize: 16 }}>✓</span> {stat}
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32, background: 'var(--bg)' }}>
        <div className="card fade-in" style={{ width: '100%', maxWidth: 420, padding: 40 }}>
          <h1 className="font-display" style={{ fontSize: 30, color: 'var(--primary)', marginBottom: 6 }}>Welcome back</h1>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 28 }}>
            Don't have an account? <Link to="/signup" style={{ color: 'var(--accent)', fontWeight: 600 }}>Sign up</Link>
          </p>

          {error && <div className="error-box" style={{ marginBottom: 20 }}>{error}</div>}

          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="input-group">
              <label className="input-label">Email address</label>
              <input
                className={`input ${errors.email ? 'input-error' : ''}`}
                type="email" placeholder="you@example.com"
                {...register('email', { required: 'Email is required' })}
              />
              {errors.email && <span style={{ fontSize: 12, color: 'var(--danger)' }}>{errors.email.message}</span>}
            </div>

            <div className="input-group">
              <label className="input-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  className={`input ${errors.password ? 'input-error' : ''}`}
                  type={showPassword ? 'text' : 'password'} placeholder="Enter your password"
                  style={{ paddingRight: 44 }}
                  {...register('password', { required: 'Password is required' })}
                />
                <button type="button" onClick={() => setShowPassword(v => !v)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 16 }}>
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
              {errors.password && <span style={{ fontSize: 12, color: 'var(--danger)' }}>{errors.password.message}</span>}
            </div>

            <div style={{ textAlign: 'right', marginTop: -8 }}>
              <span style={{ fontSize: 13, color: 'var(--accent)', cursor: 'pointer', fontWeight: 500 }}>Forgot password?</span>
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading} style={{ marginTop: 4, padding: '13px 0', fontSize: 15 }}>
              {loading ? <><span className="spinner" /> Logging in...</> : 'Log In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
