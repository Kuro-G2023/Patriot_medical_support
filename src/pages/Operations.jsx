import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, ArrowRight, Clock, Globe, Shield, Zap, AlertTriangle, Activity } from 'lucide-react'
import './PageCommon.css'

const ops = [
  {
    icon: <Clock size={28} />,
    title: '24/7 Operations Center',
    desc: 'Our round-the-clock operations center coordinates medical responses globally. Staffed by experienced operators, the center manages deployment, logistics, and medical coordination in real time.',
    features: ['Real-time medical coordination', 'Global communications network', 'Incident command integration', 'Multi-lingual operator support']
  },
  {
    icon: <Zap size={28} />,
    title: 'Rapid Deployment Capability',
    desc: 'E-Medical Support teams can deploy within hours — fully equipped and mission-ready. Our pre-positioned assets and streamlined logistics ensure rapid response when time is critical.',
    features: ['Under 2-hour response initiation', 'Pre-positioned medical kits', 'Air-mobile medical teams', 'Forward staging logistics']
  },
  {
    icon: <Globe size={28} />,
    title: 'Global Medical Reach',
    desc: 'Supporting operations in 100+ countries, E-Medical delivers consistent clinical standards regardless of geography. Our global network ensures seamless medical support everywhere.',
    features: ['100+ countries supported', 'Regional medical coordinators', 'Partner hospital network', 'International evacuation routes']
  },
  {
    icon: <AlertTriangle size={28} />,
    title: 'Disaster & Mass Casualty Response',
    desc: 'Trained and equipped for large-scale medical emergencies, our Emergency Response Teams manage mass casualty incidents, natural disasters, and complex humanitarian crises.',
    features: ['Mass Casualty Incident (MCI) Management', 'Search & Rescue Integration', 'Triage & Surge Capacity', 'Interagency Coordination']
  },
  {
    icon: <Shield size={28} />,
    title: 'Medical Evacuation & Repatriation',
    desc: 'When evacuation is necessary, E-Medical coordinates ground, air, and sea medical evacuations to ensure safe transfer of patients to definitive care facilities.',
    features: ['MEDEVAC & CASEVAC coordination', 'Fixed-wing & rotary aeromedical', 'Critical care during transport', 'Repatriation case management']
  },
  {
    icon: <Activity size={28} />,
    title: 'Infection Control & Biosafety',
    desc: 'Comprehensive infection prevention and biosafety protocols protect personnel and maintain operational continuity in environments with biological health threats.',
    features: ['Infection surveillance programs', 'Biosafety Level compliance', 'PPE supply chain management', 'Outbreak response planning']
  },
]

export default function Operations() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-bg" />
        <div className="container page-hero-content">
          <div className="section-label">Always Ready</div>
          <h1 className="page-title">OPERATIONS & READINESS</h1>
          <p className="page-subtitle">24/7 global medical operations capability — rapid deployment, crisis response, and mission continuity anywhere in the world.</p>
        </div>
      </section>

      {/* Stats banner */}
      <div style={{ background: 'var(--navy-mid)', borderBottom: '2px solid rgba(201,168,76,0.2)', padding: '2rem 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '0', textAlign: 'center' }}>
          {[
            ['< 2 HRS', 'Average Response Initiation'],
            ['100+', 'Countries Supported'],
            ['24/7', 'Operations Center'],
            ['500+', 'Medical Professionals'],
            ['100%', 'Mission Focused'],
          ].map(([v, l]) => (
            <div key={v} style={{ padding: '1rem', borderRight: '1px solid rgba(201,168,76,0.1)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--gold)', letterSpacing: '0.06em' }}>{v}</div>
              <div style={{ fontFamily: 'var(--font-condensed)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginTop: '0.25rem' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <section style={{ background: 'var(--off-white)', padding: '5rem 0' }}>
        <div className="container">
          <div className="operations-grid">
            {ops.map((o, i) => (
              <div key={i} className="ops-card">
                <div style={{ color: 'var(--gold)', marginBottom: '1rem', background: 'var(--navy)', width: 54, height: 54, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {o.icon}
                </div>
                <h3>{o.title}</h3>
                <p>{o.desc}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {o.features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-body)' }}>
                      <CheckCircle size={13} style={{ color: 'var(--gold)', flexShrink: 0 }} />{f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container cta-content">
          <h2>READY TO ACTIVATE SUPPORT?</h2>
          <p>Contact our 24/7 operations center to initiate medical support for your mission.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:+17043907380" className="btn-primary"><Clock size={16} /> Call Operations Now</a>
            <Link to="/contact" className="btn-outline">Submit Request <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </main>
  )
}