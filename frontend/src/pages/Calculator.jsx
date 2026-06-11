import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import AppNavbar from '../components/layout/AppNavbar';
import Footer from '../components/layout/Footer';
import { calculatorAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const TRANSPORT_MODES = [
  { key: 'gas_car', label: 'Gas Car', icon: '🚗' },
  { key: 'ev', label: 'EV', icon: '⚡' },
  { key: 'public_transit', label: 'Public Transit', icon: '🚌' },
  { key: 'bike_walk', label: 'Bike/Walk', icon: '🚴' },
];
const DIET_TYPES = [
  { key: 'vegan', label: 'Vegan', icon: '🌱' },
  { key: 'vegetarian', label: 'Vegetarian', icon: '🥗' },
  { key: 'omnivore', label: 'Omnivore', icon: '🍗' },
  { key: 'heavy_meat', label: 'Heavy Meat Eater', icon: '🥩' },
];

const FACTORS = {
  transport: { gas_car: 0.404, ev: 0.108, public_transit: 0.089, bike_walk: 0 },
  flight: { short: 0.255, long: 0.825 },
  home: { electricity_india: 0.00082, natural_gas: 0.0053 },
  food: { vegan: 1.5, vegetarian: 1.7, omnivore: 2.5, heavy_meat: 3.3 },
  beef_extra: 0.027,
};

function computeEstimate(transport, home, food) {
  const annualMiles = (transport.dailyCommuteMiles || 0) * 250;
  const transportCO2 =
    (annualMiles / 1000) * (FACTORS.transport[transport.commuteMode] || 0) +
    (transport.shortFlightsPerYear || 0) * FACTORS.flight.short +
    (transport.longFlightsPerYear || 0) * FACTORS.flight.long;
  const homeCO2 =
    ((home.electricityKwhPerMonth || 0) * 12 * FACTORS.home.electricity_india) +
    ((home.naturalGasThermsPerMonth || 0) * 12 * FACTORS.home.natural_gas);
  const foodCO2 =
    FACTORS.food[food.dietType || 'omnivore'] +
    (food.beefMealsPerWeek || 0) * FACTORS.beef_extra;
  return {
    transportCO2: +transportCO2.toFixed(2),
    homeCO2: +homeCO2.toFixed(2),
    foodCO2: +foodCO2.toFixed(2),
    total: +(transportCO2 + homeCO2 + foodCO2).toFixed(2),
  };
}

const TIPS = {
  gas_car: '💡 Switching to public transit could reduce your transport emissions by up to 40%.',
  ev: '💡 Great choice! EVs are significantly cleaner than petrol cars.',
  public_transit: '💡 Public transit is one of the best choices for low emissions.',
  bike_walk: '💡 Zero emissions for commuting — you\'re leading by example!',
};

export default function Calculator() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [pendingResults, setPendingResults] = useState(null);

  const [transport, setTransport] = useState({
    dailyCommuteMiles: 25,
    commuteMode: 'gas_car',
    shortFlightsPerYear: 0,
    longFlightsPerYear: 0,
  });
  const [home, setHome] = useState({
    electricityKwhPerMonth: 90,
    naturalGasThermsPerMonth: 0,
    numPeople: 1,
  });
  const [food, setFood] = useState({
    dietType: 'omnivore',
    beefMealsPerWeek: 3,
  });

  const estimate = useMemo(() => computeEstimate(transport, home, food), [transport, home, food]);

  const handleCalculate = async () => {
    setLoading(true);
    try {
      const res = await calculatorAPI.calculate({ transport, home, food });
      const data = res.data.data;
      if (!user) {
        setPendingResults(data);
        setShowGuestModal(true);
      } else {
        navigate('/advice', { state: { calculationData: data } });
      }
    } catch (err) {
      alert('Calculation failed. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const STEPS = ['Transport', 'Home', 'Food'];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {user ? <AppNavbar /> : <Navbar />}

      <div style={{ flex: 1, padding: '48px 0 64px' }}>
        <div className="container">
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h1 className="font-display" style={{ fontSize: 40, color: 'var(--primary)', marginBottom: 10 }}>Calculate Your Impact</h1>
            <p style={{ color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>
              Step through our streamlined assessment to understand your environmental footprint and discover actionable clarity.
            </p>
          </div>

          {/* Step Progress */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 40, gap: 0 }}>
            {STEPS.map((s, i) => {
              const num = i + 1;
              const done = step > num;
              const active = step === num;
              return (
                <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%',
                      background: done || active ? 'var(--primary)' : 'transparent',
                      border: `2px solid ${done || active ? 'var(--primary)' : 'var(--border-strong)'}`,
                      color: done || active ? 'white' : 'var(--text-muted)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: 14, transition: 'all 0.3s',
                    }}>{done ? '✓' : num}</div>
                    <span style={{ fontSize: 12, color: active ? 'var(--primary)' : 'var(--text-muted)', fontWeight: active ? 600 : 400 }}>{s}</span>
                  </div>
                  {i < 2 && (
                    <div style={{ width: 120, height: 2, background: step > num ? 'var(--primary)' : 'var(--border)', margin: '0 8px', marginBottom: 22, transition: 'background 0.3s' }} />
                  )}
                </div>
              );
            })}
          </div>

          {/* Main grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 24, alignItems: 'start' }}>
            {/* Step card */}
            <div className="card" style={{ padding: 36 }}>
              {step === 1 && (
                <div className="fade-in">
                  <h2 style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 22, color: 'var(--primary)', marginBottom: 8 }}>
                    🚗 Transport & Travel
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 28, lineHeight: 1.6 }}>
                    How do you primarily get around? Transport is often a significant portion of an individual's carbon footprint.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                        <label className="input-label">Daily Commute Distance (miles)</label>
                        <span className="font-mono" style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 14 }}>{transport.dailyCommuteMiles} mi</span>
                      </div>
                      <input type="range" min={0} max={100} value={transport.dailyCommuteMiles}
                        onChange={e => setTransport(p => ({ ...p, dailyCommuteMiles: +e.target.value }))}
                        style={{ width: '100%', accentColor: 'var(--primary)' }} />
                    </div>

                    <div>
                      <label className="input-label" style={{ marginBottom: 10, display: 'block' }}>Primary Commute Mode</label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
                        {TRANSPORT_MODES.map(({ key, label, icon }) => (
                          <button key={key} onClick={() => setTransport(p => ({ ...p, commuteMode: key }))}
                            style={{
                              padding: '12px 8px', border: `1.5px solid ${transport.commuteMode === key ? 'var(--primary)' : 'var(--border)'}`,
                              borderRadius: 10, background: transport.commuteMode === key ? 'var(--accent-pale)' : 'var(--surface)',
                              cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                              transition: 'all 0.2s', fontFamily: 'Inter, sans-serif',
                              color: transport.commuteMode === key ? 'var(--primary)' : 'var(--text-muted)',
                            }}>
                            <span style={{ fontSize: 20 }}>{icon}</span>
                            <span style={{ fontSize: 12, fontWeight: 600 }}>{label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                      <div className="input-group">
                        <label className="input-label">Short-Haul Flights/year (under 3h)</label>
                        <input className="input" type="number" min={0} value={transport.shortFlightsPerYear}
                          onChange={e => setTransport(p => ({ ...p, shortFlightsPerYear: +e.target.value }))} />
                      </div>
                      <div className="input-group">
                        <label className="input-label">Long-Haul Flights/year (over 3h)</label>
                        <input className="input" type="number" min={0} value={transport.longFlightsPerYear}
                          onChange={e => setTransport(p => ({ ...p, longFlightsPerYear: +e.target.value }))} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="fade-in">
                  <h2 style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 22, color: 'var(--primary)', marginBottom: 8 }}>
                    ⚡ Home Energy
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 28, lineHeight: 1.6 }}>
                    Your home energy usage contributes significantly to your carbon footprint.
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <div className="input-group">
                      <label className="input-label">Monthly Electricity (kWh)</label>
                      <input className="input" type="number" min={0} value={home.electricityKwhPerMonth}
                        onChange={e => setHome(p => ({ ...p, electricityKwhPerMonth: +e.target.value }))} />
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Check your electricity bill. India average: ~90 kWh/month</span>
                    </div>
                    <div className="input-group">
                      <label className="input-label">Monthly Natural Gas (therms)</label>
                      <input className="input" type="number" min={0} value={home.naturalGasThermsPerMonth}
                        onChange={e => setHome(p => ({ ...p, naturalGasThermsPerMonth: +e.target.value }))} />
                    </div>
                    <div className="input-group">
                      <label className="input-label">Number of people in household</label>
                      <input className="input" type="number" min={1} max={20} value={home.numPeople}
                        onChange={e => setHome(p => ({ ...p, numPeople: +e.target.value }))} />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="fade-in">
                  <h2 style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 22, color: 'var(--primary)', marginBottom: 8 }}>
                    🍽️ Food & Diet
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 28, lineHeight: 1.6 }}>
                    Food production accounts for around 26% of global greenhouse gas emissions.
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    <div>
                      <label className="input-label" style={{ marginBottom: 10, display: 'block' }}>Diet Type</label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                        {DIET_TYPES.map(({ key, label, icon }) => (
                          <button key={key} onClick={() => setFood(p => ({ ...p, dietType: key }))}
                            style={{
                              padding: '12px 16px', border: `1.5px solid ${food.dietType === key ? 'var(--primary)' : 'var(--border)'}`,
                              borderRadius: 10, background: food.dietType === key ? 'var(--accent-pale)' : 'var(--surface)',
                              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
                              transition: 'all 0.2s', fontFamily: 'Inter, sans-serif',
                              color: food.dietType === key ? 'var(--primary)' : 'var(--text)', fontWeight: 500,
                            }}>
                            <span style={{ fontSize: 20 }}>{icon}</span>
                            <span style={{ fontSize: 14 }}>{label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                        <label className="input-label">Beef/Lamb meals per week</label>
                        <span className="font-mono" style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 14 }}>{food.beefMealsPerWeek}</span>
                      </div>
                      <input type="range" min={0} max={14} value={food.beefMealsPerWeek}
                        onChange={e => setFood(p => ({ ...p, beefMealsPerWeek: +e.target.value }))}
                        style={{ width: '100%', accentColor: 'var(--primary)' }} />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 36, paddingTop: 24, borderTop: '1px solid var(--border)' }}>
                <button onClick={() => setStep(s => s - 1)} className="btn btn-ghost" style={{ visibility: step === 1 ? 'hidden' : 'visible' }}>
                  ← Back
                </button>
                {step < 3 ? (
                  <button onClick={() => setStep(s => s + 1)} className="btn btn-primary">Next Step →</button>
                ) : (
                  <button onClick={handleCalculate} className="btn btn-primary" disabled={loading}>
                    {loading ? <><span className="spinner" /> Calculating...</> : 'Calculate →'}
                  </button>
                )}
              </div>
            </div>

            {/* Live Estimate Panel */}
            <div className="card" style={{ padding: 28, position: 'sticky', top: 80 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', marginBottom: 20 }}>Current Estimate</h3>

              <div style={{ background: 'var(--bg)', borderRadius: 12, padding: '20px 24px', textAlign: 'center', marginBottom: 20 }}>
                <div className="font-mono" style={{ fontSize: 52, fontWeight: 700, color: 'var(--primary)', lineHeight: 1 }}>{estimate.total}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Tons CO₂e / Year</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
                {[
                  { label: 'Transport', value: estimate.transportCO2, pct: (estimate.transportCO2 / Math.max(estimate.total, 0.1)) * 100 },
                  { label: 'Home Energy', value: estimate.homeCO2, pct: (estimate.homeCO2 / Math.max(estimate.total, 0.1)) * 100, pending: step < 2 },
                  { label: 'Food', value: estimate.foodCO2, pct: (estimate.foodCO2 / Math.max(estimate.total, 0.1)) * 100, pending: step < 3 },
                ].map(({ label, value, pct, pending }) => (
                  <div key={label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 13, color: 'var(--text-muted)' }}>
                      <span>{label}</span>
                      <span className="font-mono" style={{ fontWeight: 600, color: pending ? 'var(--text-muted)' : 'var(--text)' }}>
                        {pending ? '--' : `${value}t`}
                      </span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: pending ? '0%' : `${Math.min(pct, 100)}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ background: 'var(--accent-pale)', borderRadius: 10, padding: 14, fontSize: 13, color: 'var(--accent)', lineHeight: 1.55 }}>
                {TIPS[transport.commuteMode]}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Guest modal */}
      {showGuestModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300 }}>
          <div className="card" style={{ padding: 40, maxWidth: 440, width: '90%', textAlign: 'center' }}>
            <div style={{ fontSize: 36, marginBottom: 16 }}>🌿</div>
            <h2 className="font-display" style={{ fontSize: 22, color: 'var(--primary)', marginBottom: 10 }}>Save your results</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6, marginBottom: 28 }}>
              Create a free account to save your calculation, track your progress over time, and get personalised AI advice.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button onClick={() => navigate('/signup')} className="btn btn-primary">Create Account</button>
              <button onClick={() => { setShowGuestModal(false); navigate('/advice', { state: { calculationData: pendingResults } }); }} className="btn btn-outline">
                Continue as Guest
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
