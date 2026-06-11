import { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import AppNavbar from '../components/layout/AppNavbar';
import Footer from '../components/layout/Footer';
import { aiAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CATEGORY_COLORS = {
  transport: 'var(--accent)',
  home: 'var(--warning)',
  food: 'var(--success)',
  lifestyle: 'var(--primary)',
};

const CATEGORY_ICONS = {
  transport: '🚗',
  home: '⚡',
  food: '🍽️',
  lifestyle: '🌍',
};

const DIFFICULTY_BADGES = {
  easy: { label: 'Easy', color: 'var(--success)', bg: '#eafaf1' },
  medium: { label: 'Medium', color: 'var(--warning)', bg: '#fef9ee' },
  hard: { label: 'Hard', color: 'var(--danger)', bg: 'var(--danger-bg)' },
};

const STATUS_CONFIG = {
  good: { label: 'Great Job! 🌟', color: 'var(--success)', bg: '#eafaf1', border: '#a9dfbf' },
  average: { label: 'Room to Improve', color: 'var(--warning)', bg: '#fef9ee', border: '#f5cba7' },
  high: { label: 'Above Average', color: 'var(--warning)', bg: '#fef3e2', border: '#f5cba7' },
  critical: { label: 'Needs Attention', color: 'var(--danger)', bg: 'var(--danger-bg)', border: '#f5c6c2' },
};

function SkeletonCard() {
  return (
    <div className="card" style={{ padding: 28 }}>
      <div className="skeleton" style={{ height: 16, width: '30%', marginBottom: 16 }} />
      <div className="skeleton" style={{ height: 20, width: '60%', marginBottom: 12 }} />
      <div className="skeleton" style={{ height: 14, width: '90%', marginBottom: 8 }} />
      <div className="skeleton" style={{ height: 14, width: '75%' }} />
    </div>
  );
}

export default function Advice() {
  const { state } = useLocation();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [advice, setAdvice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const calcData = state?.calculationData;

  useEffect(() => {
    const fetchAdvice = async () => {
      if (!calcData) {
        setError('No calculation data found. Please complete the calculator first.');
        setLoading(false);
        return;
      }
      try {
        const res = await aiAPI.getAdvice(calcData);
        setAdvice(res.data.data.advice);
      } catch (err) {
        setError('Failed to generate AI advice. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchAdvice();
  }, []);

  const Nav = user ? AppNavbar : Navbar;
  const statusCfg = STATUS_CONFIG[advice?.status] || STATUS_CONFIG.average;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Nav />
      <div style={{ flex: 1, padding: '48px 0 64px' }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h1 className="font-display" style={{ fontSize: 38, color: 'var(--primary)', marginBottom: 8 }}>
              Your AI Carbon Advice
            </h1>
            <p style={{ color: 'var(--text-muted)' }}>Personalised recommendations based on your footprint</p>
          </div>

          {/* Summary card */}
          {calcData && (
            <div className="card" style={{ padding: 28, marginBottom: 28, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, textAlign: 'center' }}>
              <div>
                <div className="font-mono" style={{ fontSize: 36, fontWeight: 700, color: 'var(--primary)' }}>{calcData.totalCO2Tons}t</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Total CO₂/year</div>
              </div>
              <div>
                <div className="font-mono" style={{ fontSize: 36, fontWeight: 700, color: calcData.totalCO2Tons > calcData.comparedToIndia ? 'var(--warning)' : 'var(--success)' }}>
                  {calcData.totalCO2Tons > calcData.comparedToIndia ? '+' : ''}{(((calcData.totalCO2Tons - calcData.comparedToIndia) / calcData.comparedToIndia) * 100).toFixed(0)}%
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>vs India avg (1.9t)</div>
              </div>
              <div>
                <div className="font-mono" style={{ fontSize: 36, fontWeight: 700, color: calcData.totalCO2Tons > 2.0 ? 'var(--warning)' : 'var(--success)' }}>
                  {calcData.totalCO2Tons > 2.0 ? '+' : ''}{(calcData.totalCO2Tons - 2.0).toFixed(2)}t
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>vs Paris target (2.0t)</div>
              </div>
            </div>
          )}

          {loading && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ textAlign: 'center', padding: 24, color: 'var(--accent)', fontWeight: 500 }}>
                <div className="spinner spinner-dark" style={{ width: 28, height: 28, margin: '0 auto 12px' }} />
                EcoTrace AI is analysing your footprint...
              </div>
              {[1, 2, 3].map(i => <SkeletonCard key={i} />)}
            </div>
          )}

          {error && (
            <div className="error-box" style={{ textAlign: 'center', padding: 28 }}>
              <p>{error}</p>
              <Link to="/calculator" className="btn btn-primary" style={{ marginTop: 16 }}>Back to Calculator</Link>
            </div>
          )}

          {advice && !loading && (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Status + summary */}
              <div style={{ background: statusCfg.bg, border: `1px solid ${statusCfg.border}`, borderRadius: 12, padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <span style={{ background: statusCfg.color, color: 'white', borderRadius: 100, padding: '3px 12px', fontSize: 12, fontWeight: 700 }}>{statusCfg.label}</span>
                </div>
                <p style={{ color: 'var(--text)', fontSize: 15, fontStyle: 'italic' }}>{advice.summary}</p>
              </div>

              {/* Recommendations */}
              {advice.recommendations?.map((rec, i) => {
                const catColor = CATEGORY_COLORS[rec.category] || 'var(--primary)';
                const diff = DIFFICULTY_BADGES[rec.difficulty] || DIFFICULTY_BADGES.medium;
                return (
                  <div key={i} className="card fade-in" style={{ padding: 28, animationDelay: `${i * 0.08}s` }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                      <div style={{ width: 44, height: 44, borderRadius: 10, background: `${catColor}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
                        {CATEGORY_ICONS[rec.category] || '🌱'}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                          <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>{rec.title}</h3>
                          <span style={{ background: diff.bg, color: diff.color, borderRadius: 100, padding: '2px 10px', fontSize: 11, fontWeight: 700 }}>{diff.label}</span>
                          <span style={{ background: 'var(--accent-pale)', color: 'var(--accent)', borderRadius: 100, padding: '2px 10px', fontSize: 11, fontWeight: 600 }}>
                            {rec.category}
                          </span>
                        </div>
                        <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: 12 }}>{rec.description}</p>
                        {rec.savings && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--success)', fontSize: 13, fontWeight: 600 }}>
                            <span>↓</span>
                            <span>Potential saving: {rec.savings}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Motivational */}
              {advice.motivationalMessage && (
                <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)', borderRadius: 16, padding: 28, color: 'white' }}>
                  <div style={{ fontSize: 24, marginBottom: 10 }}>🌿</div>
                  <p className="font-display" style={{ fontSize: 18, lineHeight: 1.5, fontStyle: 'italic' }}>{advice.motivationalMessage}</p>
                </div>
              )}

              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', paddingTop: 8 }}>
                <button onClick={() => navigate('/calculator')} className="btn btn-outline">Recalculate</button>
                {user && <Link to="/dashboard" className="btn btn-primary">View Dashboard →</Link>}
                {!user && <Link to="/signup" className="btn btn-primary">Save to Dashboard →</Link>}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
