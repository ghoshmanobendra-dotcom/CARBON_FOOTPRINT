import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Animated counter hook
function useCountUp(target, duration = 1800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setValue(target); clearInterval(timer); }
      else setValue(parseFloat(start.toFixed(1)));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return value;
}

const HOW_IT_WORKS = [
  { icon: '🔢', title: '1. Calculate', desc: 'Answer simple questions about your transport, home energy, and food habits to generate your personal carbon score.' },
  { icon: '📊', title: '2. Understand', desc: 'Get your personal carbon score with category breakdown and comparison against Indian and global averages.' },
  { icon: '🤖', title: '3. Reduce', desc: 'Receive AI-powered, personalized recommendations to lower your footprint, tailored to your specific data.' },
];

const FEATURES = [
  { icon: '🔢', title: 'Real Science', desc: 'Emission factors from IPCC and IEA data, calibrated for India.' },
  { icon: '🤖', title: 'AI Advisor', desc: 'Claude AI analyses your data and gives personal, actionable advice.' },
  { icon: '📊', title: 'Visual Tracking', desc: 'Charts and trends to see your progress over time.' },
  { icon: '🎯', title: 'Goal Setting', desc: 'Set weekly targets and track your carbon reduction journey.' },
  { icon: '🔒', title: 'Private & Secure', desc: 'Your data is yours, stored securely with JWT authentication.' },
  { icon: '🌍', title: 'India-Specific', desc: 'Calibrated for Indian grid emission factors and lifestyle.' },
];

export default function Landing() {
  const counter = useCountUp(2.1);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* HERO */}
      <section style={{ background: 'linear-gradient(135deg, #f5f7f4 0%, #e8f3e8 100%)', padding: '80px 0 100px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
          <div className="fade-in">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--accent-pale)', color: 'var(--accent)', borderRadius: 100, padding: '6px 14px', fontSize: 13, fontWeight: 600, marginBottom: 28 }}>
              🌿 Carbon-aware since 2024
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(40px, 5vw, 64px)', lineHeight: 1.1, color: 'var(--primary)', marginBottom: 24, fontWeight: 700 }}>
              Trace Your Impact.<br />
              <span style={{ color: 'var(--accent)' }}>Transform</span><br />
              Our Future.
            </h1>
            <p style={{ fontSize: 18, color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 36, maxWidth: 460 }}>
              Understand, track, and reduce your personal carbon footprint with AI-powered insights and real science.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/calculator" className="btn btn-primary btn-lg">Start Your Calculation →</Link>
              <a href="#how-it-works" className="btn btn-outline btn-lg">View How It Works</a>
            </div>
          </div>

          {/* Hero card */}
          <div className="fade-in fade-in-delay-2" style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
              borderRadius: 24, padding: 40, minHeight: 340,
              display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
              position: 'relative', overflow: 'hidden', width: '100%', maxWidth: 420,
              boxShadow: '0 24px 60px rgba(26,61,43,0.25)',
            }}>
              {/* Decorative circles */}
              <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
              <div style={{ position: 'absolute', top: 20, right: 20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />

              <div style={{ background: 'rgba(255,255,255,0.95)', borderRadius: 16, padding: 20, backdropFilter: 'blur(10px)' }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Carbon Impact</div>
                <div className="font-mono count-up" style={{ fontSize: 48, fontWeight: 700, color: 'var(--primary)', lineHeight: 1 }}>
                  {counter}t
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>tons CO₂/year</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 12, color: 'var(--success)', fontSize: 13, fontWeight: 600 }}>
                  <span>↓</span>
                  <span>54% below global average</span>
                </div>
                <div className="progress-track" style={{ marginTop: 12 }}>
                  <div className="progress-fill" style={{ width: '35%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ padding: '80px 0', background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 className="font-display" style={{ fontSize: 36, color: 'var(--primary)', marginBottom: 12 }}>How EcoTrace Works</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 16, maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>
              A streamlined three-step process to transform complex environmental data into clear, actionable insights.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {HOW_IT_WORKS.map(({ icon, title, desc }) => (
              <div key={title} className="card fade-in" style={{ padding: 32, transition: 'box-shadow 0.2s, transform 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--accent-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, marginBottom: 20 }}>{icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--primary)', marginBottom: 10 }}>{title}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BANNER */}
      <section style={{ background: 'var(--primary)', padding: '56px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, textAlign: 'center' }}>
            {[
              { val: '1.9t', label: 'avg Indian emits per year' },
              { val: '4.7t', label: 'global average per year' },
              { val: '2.0t', label: 'Paris Agreement target' },
            ].map(({ val, label }, i) => (
              <div key={val} style={{ padding: '12px 0', borderRight: i < 2 ? '1px solid rgba(255,255,255,0.15)' : 'none' }}>
                <div className="font-mono" style={{ fontSize: 40, fontWeight: 700, color: 'var(--accent-light)', marginBottom: 8 }}>{val}</div>
                <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ padding: '80px 0', background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 className="font-display" style={{ fontSize: 36, color: 'var(--primary)', marginBottom: 12 }}>Everything you need to go carbon-neutral</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {FEATURES.map(({ icon, title, desc }) => (
              <div key={title} className="card" style={{ padding: 24 }}>
                <div style={{ fontSize: 24, marginBottom: 12 }}>{icon}</div>
                <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text)', marginBottom: 6 }}>{title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0', background: 'var(--accent-pale)', textAlign: 'center' }}>
        <div className="container">
          <h2 className="font-display" style={{ fontSize: 36, color: 'var(--primary)', marginBottom: 16 }}>Ready to know your footprint?</h2>
          <p style={{ fontSize: 16, color: 'var(--text-muted)', marginBottom: 32 }}>Join thousands tracking their carbon impact with real data.</p>
          <Link to="/calculator" className="btn btn-primary btn-lg">Calculate for Free →</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
