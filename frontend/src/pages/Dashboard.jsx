import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import AppNavbar from '../components/layout/AppNavbar';
import Footer from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';
import { calculatorAPI } from '../services/api';

const INDIA_AVG = 1.9;
const GLOBAL_AVG = 4.7;
const PARIS_TARGET = 2.0;

function EmptyState() {
  return (
    <div style={{ textAlign: 'center', padding: '60px 24px' }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>🌱</div>
      <h2 className="font-display" style={{ fontSize: 24, color: 'var(--primary)', marginBottom: 10 }}>No data yet</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24, maxWidth: 360, margin: '0 auto 24px' }}>
        Complete the carbon calculator to see your personalised dashboard with emissions breakdown and trends.
      </p>
      <Link to="/calculator" className="btn btn-primary btn-lg">Calculate your footprint →</Link>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 14px', boxShadow: 'var(--shadow)', fontSize: 13 }}>
        <div style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>{label}</div>
        <div style={{ color: 'var(--accent)' }}>{payload[0].value}t CO₂</div>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { user } = useAuth();
  const [calculations, setCalculations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [chartRange, setChartRange] = useState('6M');

  useEffect(() => {
    calculatorAPI.getHistory()
      .then(res => setCalculations(res.data.data.calculations))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const latest = calculations[0];
  const prev = calculations[1];

  const trendPct = latest && prev
    ? (((latest.totalCO2Tons - prev.totalCO2Tons) / prev.totalCO2Tons) * 100).toFixed(1)
    : null;

  // Build chart data from history
  const chartData = [...calculations].reverse().map((c, i) => ({
    name: new Date(c.calculatedAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
    value: c.totalCO2Tons,
  }));

  // Pad with mock if insufficient data for visual
  const displayChartData = chartData.length < 3
    ? [
        { name: 'Jan', value: 4.8 }, { name: 'Feb', value: 4.5 }, { name: 'Mar', value: 4.2 },
        { name: 'Apr', value: 3.9 }, { name: 'May', value: 3.7 }, { name: 'Jun', value: latest?.totalCO2Tons || 3.5 },
      ]
    : chartData;

  const initials = user?.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'U';

  if (loading) {
    return (
      <div style={{ minHeight: '100vh' }}>
        <AppNavbar />
        <div className="full-page-center">
          <div className="spinner spinner-dark" style={{ width: 32, height: 32, borderWidth: 3 }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppNavbar />

      <div style={{ flex: 1, padding: '40px 0 64px', background: 'var(--bg)' }}>
        <div className="container">
          {/* Welcome */}
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
              Welcome back, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
              Here is your environmental impact overview for this year.
            </p>
          </div>

          {!latest ? (
            <EmptyState />
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '65fr 35fr', gap: 24, alignItems: 'start' }}>
              {/* LEFT COLUMN */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

                {/* Total emissions */}
                <div className="card" style={{ padding: 28 }}>
                  <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 600, marginBottom: 8 }}>
                    TOTAL ANNUAL EMISSIONS
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                        <span className="font-display" style={{ fontSize: 52, fontWeight: 700, color: 'var(--primary)', lineHeight: 1 }}>
                          {latest.totalCO2Tons}
                        </span>
                        <span style={{ fontSize: 18, color: 'var(--text-muted)' }}>tons CO₂e</span>
                      </div>
                      {trendPct !== null && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 6, fontSize: 13, color: parseFloat(trendPct) < 0 ? 'var(--success)' : 'var(--danger)', fontWeight: 500 }}>
                          <span>{parseFloat(trendPct) < 0 ? '↓' : '↑'}</span>
                          <span>{Math.abs(trendPct)}% {parseFloat(trendPct) < 0 ? 'lower' : 'higher'} than last calculation</span>
                        </div>
                      )}
                    </div>
                    <div style={{ minWidth: 200 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 12, color: 'var(--text-muted)' }}>
                        <span>Your Impact</span>
                        <span>Target: {PARIS_TARGET}t</span>
                      </div>
                      <div className="progress-track" style={{ height: 10 }}>
                        <div className="progress-fill" style={{
                          width: `${Math.min((latest.totalCO2Tons / (PARIS_TARGET * 2.5)) * 100, 100)}%`,
                          background: latest.totalCO2Tons > PARIS_TARGET ? 'var(--warning)' : 'var(--success)',
                        }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Category mini cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                  {[
                    { icon: '🚗', label: 'Transport', value: latest.transport?.transportCO2 ?? 0 },
                    { icon: '⚡', label: 'Home Energy', value: latest.home?.homeCO2 ?? 0 },
                    { icon: '🍽️', label: 'Diet', value: latest.food?.foodCO2 ?? 0 },
                  ].map(({ icon, label, value }) => (
                    <div key={label} className="card" style={{ padding: 20 }}>
                      <div style={{ fontSize: 24, marginBottom: 10 }}>{icon}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>{label}</div>
                      <div className="font-mono" style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)' }}>
                        {value}t
                      </div>
                    </div>
                  ))}
                </div>

                {/* Monthly Trend Chart */}
                <div className="card" style={{ padding: 28 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>Monthly Trend</h3>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {['6M', '1Y'].map(r => (
                        <button key={r} onClick={() => setChartRange(r)}
                          style={{ padding: '4px 12px', borderRadius: 100, fontSize: 12, fontWeight: 600, border: 'none', cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                            background: chartRange === r ? '#d8f3dc' : 'var(--border)',
                            color: chartRange === r ? 'var(--accent)' : 'var(--text-muted)',
                          }}>
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={displayChartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2d6a4f" stopOpacity={0.12} />
                          <stop offset="95%" stopColor="#2d6a4f" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                      <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="value" stroke="var(--primary)" strokeWidth={2.5} fill="url(#greenGrad)" dot={{ fill: 'var(--primary)', strokeWidth: 0, r: 4 }} activeDot={{ r: 6 }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Comparison vs National Avg */}
                <div className="card" style={{ padding: 28 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', marginBottom: 20 }}>Comparison vs National Avg</h3>
                  {[
                    { label: 'Transport', you: latest.transport?.transportCO2 ?? 0, avg: 0.7 },
                    { label: 'Energy', you: latest.home?.homeCO2 ?? 0, avg: 0.5 },
                  ].map(({ label, you, avg }) => {
                    const max = Math.max(you, avg, 0.1);
                    return (
                      <div key={label} style={{ marginBottom: 20 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>{label}</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{ width: 28, fontSize: 11, color: 'var(--text-muted)' }}>You</div>
                            <div style={{ flex: 1, height: 10, background: 'var(--border)', borderRadius: 100, overflow: 'hidden' }}>
                              <div style={{ height: '100%', width: `${(you / max) * 100}%`, background: 'var(--primary)', borderRadius: 100, transition: 'width 0.7s ease' }} />
                            </div>
                            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', minWidth: 30 }}>{you}t</div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{ width: 28, fontSize: 11, color: 'var(--text-muted)' }}>Avg</div>
                            <div style={{ flex: 1, height: 10, background: 'var(--border)', borderRadius: 100, overflow: 'hidden' }}>
                              <div style={{ height: '100%', width: `${(avg / max) * 100}%`, background: 'var(--accent-light)', borderRadius: 100, transition: 'width 0.7s ease' }} />
                            </div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)', minWidth: 30 }}>{avg}t</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {/* Actionable Insights */}
                <div className="card" style={{ padding: 24 }}>
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 16, fontWeight: 700, color: 'var(--text)', marginBottom: 20 }}>
                    💡 Actionable Insights
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {[
                      { icon: '🚌', title: 'Switch 2 Commutes to Transit', desc: 'Could save you approximately 0.21t CO₂e monthly based on your driving distance.' },
                      { icon: '🌡️', title: 'Adjust Thermostat by 1°C', desc: 'A small change in winter heating can reduce your home energy footprint noticeably.' },
                      { icon: '🌿', title: 'Try Plant-Based Monday', desc: 'Replacing beef with plant alternatives once a week lowers dietary emissions.' },
                    ].map(({ icon, title, desc }) => (
                      <div key={title} style={{ display: 'flex', gap: 12, paddingBottom: 16, borderBottom: '1px solid var(--border)' }}>
                        <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--accent-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>{icon}</div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 3 }}>{title}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.55 }}>{desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link to="/advice" state={{ calculationData: latest }} className="btn btn-outline btn-full" style={{ marginTop: 16, fontSize: 13 }}>
                    View All Recommendations
                  </Link>
                </div>

                {/* Log an Activity */}
                <div className="card" style={{ padding: 24, background: 'var(--primary)' }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: 'white', marginBottom: 6 }}>Log an Activity</h3>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 20, lineHeight: 1.5 }}>
                    Update your tracker with a recent trip or meal.
                  </p>
                  <Link to="/calculator" className="btn btn-full" style={{ background: 'white', color: 'var(--primary)', border: 'none', fontWeight: 700, padding: '12px 0' }}>
                    Add Entry
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
