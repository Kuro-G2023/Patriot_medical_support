import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Globe, Zap, AlertTriangle, Shield, Activity, CheckCircle, ArrowRight } from 'lucide-react';

export default function Operations() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => e.isIntersecting && e.target.classList.add('active'));
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const ops = [
    { icon: <Clock size={28} />, title: '24/7 Operations Center', desc: 'Round-the-clock coordination of medical responses globally.', features: ['Real-time medical coordination', 'Global communications network', 'Incident command integration', 'Multi-lingual operator support'] },
    { icon: <Zap size={28} />, title: 'Rapid Deployment Capability', desc: 'Teams deploy within hours — fully equipped and mission-ready.', features: ['Under 2-hour response initiation', 'Pre-positioned medical kits', 'Air-mobile medical teams', 'Forward staging logistics'] },
    { icon: <Globe size={28} />, title: 'Global Medical Reach', desc: 'Supporting operations in 100+ countries with consistent clinical standards.', features: ['100+ countries supported', 'Regional medical coordinators', 'Partner hospital network', 'International evacuation routes'] },
    { icon: <AlertTriangle size={28} />, title: 'Disaster & Mass Casualty Response', desc: 'Trained and equipped for large-scale medical emergencies.', features: ['Mass Casualty Incident (MCI) Management', 'Search & Rescue Integration', 'Triage & Surge Capacity', 'Interagency Coordination'] },
    { icon: <Shield size={28} />, title: 'Medical Evacuation & Repatriation', desc: 'Coordination of ground, air, and sea medical evacuations.', features: ['MEDEVAC & CASEVAC coordination', 'Fixed-wing & rotary aeromedical', 'Critical care during transport', 'Repatriation case management'] },
    { icon: <Activity size={28} />, title: 'Infection Control & Biosafety', desc: 'Comprehensive infection prevention and biosafety protocols.', features: ['Infection surveillance programs', 'Biosafety Level compliance', 'PPE supply chain management', 'Outbreak response planning'] },
  ];

  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="section-label">Always Ready</div>
          <h1 className="page-title">OPERATIONS & READINESS</h1>
          <p className="page-subtitle">24/7 global medical operations capability — rapid deployment, crisis response, and mission continuity anywhere in the world.</p>
          <div style={{ marginTop: '2rem' }}>
            <img src="/images/operations-readiness.jpg" alt="Operations and Readiness" style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', border: '1px solid rgba(201,168,76,0.3)' }} />
          </div>
        </div>
      </section>
      <div style={{ background: 'var(--navy-mid)', borderBottom: '2px solid rgba(201,168,76,0.2)', padding: '2rem 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '0', textAlign: 'center' }}>
          {[['< 2 HRS', 'Average Response'], ['100+', 'Countries Supported'], ['24/7', 'Operations Center'], ['500+', 'Medical Professionals'], ['100%', 'Mission Focused']].map(([v, l]) => (<div key={v} style={{ padding: '1rem', borderRight: '1px solid rgba(201,168,76,0.1)' }}><div style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: 'var(--gold)' }}>{v}</div><div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>{l}</div></div>))}
        </div>
      </div>
      <section style={{ background: 'var(--off-white)', padding: '5rem 0' }}>
        <div className="container"><div className="operations-grid">{ops.map((o, i) => (<div key={i} className="ops-card reveal"><div style={{ color: 'var(--gold)', marginBottom: '1rem', background: 'var(--navy)', width: 54, height: 54, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{o.icon}</div><h3>{o.title}</h3><p>{o.desc}</p><div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>{o.features.map(f => (<div key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-dark)' }}><CheckCircle size={13} style={{ color: 'var(--gold)' }} />{f}</div>))}</div></div>))}</div></div>
      </section>
      <section className="about-cta"><div className="container cta-content"><h2>READY TO ACTIVATE SUPPORT?</h2><p>Contact our 24/7 operations center to initiate medical support for your mission.</p><Link to="/contact" className="btn-primary">Call Operations Now <ArrowRight size={16} /></Link></div></section>
      <style>{`
        .operations-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        .ops-card { background: var(--white); border: 1px solid rgba(0,0,0,0.06); border-top: 3px solid var(--gold); padding: 2rem; }
        .ops-card h3 { font-family: var(--font-heading); font-size: 1.1rem; margin-bottom: 0.5rem; }
        @media (max-width: 900px) { .operations-grid { grid-template-columns: 1fr; } }
      `}</style>
    </main>
  );
}