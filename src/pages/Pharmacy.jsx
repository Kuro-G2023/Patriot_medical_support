import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Pill, Truck, Shield, Thermometer, Package, CheckCircle, ArrowRight, Globe } from 'lucide-react';

const pharmacyServices = [
  { icon: <Pill size={26} />, title: 'Pharmacy Operations', desc: 'Full-service pharmacy management including dispensing, formulary management, and DEA-compliant controlled substance handling.' },
  { icon: <Thermometer size={26} />, title: 'Cold Chain Management', desc: 'Temperature-controlled logistics ensuring vaccines and biologics maintain efficacy from origin to point of care.' },
  { icon: <Package size={26} />, title: 'Medical Inventory Systems', desc: 'Real-time inventory tracking, automated reorder systems, and expiration management across all operational sites.' },
  { icon: <Truck size={26} />, title: 'Medical Logistics & Supply Chain', desc: 'End-to-end supply chain management for medical consumables, equipment, and pharmaceuticals.' },
  { icon: <Shield size={26} />, title: 'Controlled Substance Management', desc: 'DEA-compliant procurement, storage, tracking, and disposal of controlled substances with full audit trail.' },
  { icon: <Globe size={26} />, title: 'Global Procurement Network', desc: 'Access to trusted suppliers worldwide, enabling procurement even during supply disruptions.' },
];

export default function Pharmacy() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('active'));
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-bg" />
        <div className="container page-hero-content">
          <div className="section-label">Supply & Operations</div>
          <h1 className="page-title">PHARMACY & LOGISTICS</h1>
          <p className="page-subtitle">Mission-critical medical supply chain solutions — from pharmaceutical management to global medical logistics — ensuring readiness never fails.</p>
        </div>
      </section>

      <section style={{ background: 'var(--navy)', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ color: 'var(--gold)' }}>Our Pharmacy & Supply Capabilities</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4vw,3rem)', color: 'var(--white)', letterSpacing: '0.06em' }}>INTEGRATED MEDICAL LOGISTICS</h2>
          </div>
          <div className="pharmacy-features">
            {pharmacyServices.map((s, i) => (
              <div key={i} className="pharm-card reveal">
                <div style={{ color: 'var(--gold)', marginBottom: '1rem' }}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--off-white)', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
            <div>
              <div className="section-label">Regulatory Compliance</div>
              <h2 className="section-heading">FULLY COMPLIANT OPERATIONS</h2>
              <p style={{ color: 'var(--gray)', lineHeight: 1.8, marginBottom: '2rem' }}>E-Medical Support maintains strict compliance with all applicable regulations governing pharmaceutical distribution, controlled substances, cold chain management, and medical device handling across domestic and international operations.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {['DEA Compliant — Controlled Substance Management', 'HIPAA Compliant — Patient Data Protection', 'OSHA Compliant — Workplace Safety Standards', 'Joint Commission Standards — Quality of Care', 'FDA Regulations — Pharmaceutical Handling', 'WHO Guidelines — International Operations'].map(c => (
                  <div key={c} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem', color: 'var(--text-body)' }}><CheckCircle size={15} style={{ color: 'var(--gold)', flexShrink: 0 }} />{c}</div>
                ))}
              </div>
            </div>
            <div style={{ overflow: 'hidden', border: '2px solid rgba(201,168,76,0.2)' }}>
              <img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80" alt="Pharmacy operations" style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container cta-content">
          <h2>NEED MEDICAL LOGISTICS SUPPORT?</h2>
          <p>Our pharmacy and logistics team is ready to support your operational requirements.</p>
          <Link to="/contact" className="btn-primary">Contact Our Team <ArrowRight size={16} /></Link>
        </div>
      </section>

      <style>{`
        .page-hero { position: relative; padding: 6rem 0 4rem; background: var(--navy); overflow: hidden; }
        .page-hero-bg { position: absolute; inset: 0; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%), repeating-linear-gradient(45deg, rgba(201,168,76,0.03) 0, rgba(201,168,76,0.03) 1px, transparent 0, transparent 50%); background-size: auto, 20px 20px; }
        .page-title { font-family: var(--font-display); font-size: clamp(2.5rem, 5vw, 4.5rem); color: var(--white); letter-spacing: 0.06em; margin-bottom: 1rem; }
        .pharmacy-features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .pharm-card { background: var(--navy-mid); padding: 2rem; border-left: 3px solid var(--gold); color: rgba(255,255,255,0.7); transition: transform 0.3s; }
        .pharm-card:hover { transform: translateY(-5px); background: var(--navy-light); }
        .pharm-card h3 { font-family: var(--font-condensed); font-size: 0.95rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold); margin-bottom: 0.75rem; }
        .section-heading { font-family: var(--font-display); font-size: clamp(1.8rem, 3vw, 2.5rem); color: var(--navy); letter-spacing: 0.06em; margin-bottom: 1.5rem; }
        .about-cta { background: var(--navy-mid); padding: 5rem 0; text-align: center; border-top: 2px solid rgba(201,168,76,0.2); }
        .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.8s ease, transform 0.8s ease; }
        .reveal.active { opacity: 1; transform: translateY(0); }
        @media (max-width: 900px) { .pharmacy-features { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) { .pharmacy-features { grid-template-columns: 1fr; } }
      `}</style>
    </main>
  );
}