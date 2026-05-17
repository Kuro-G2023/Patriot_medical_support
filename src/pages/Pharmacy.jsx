import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Pill, Truck, Shield, Thermometer, Package, Globe, CheckCircle, ArrowRight } from 'lucide-react';

export default function Pharmacy() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => e.isIntersecting && e.target.classList.add('active'));
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const services = [
    { icon: <Pill size={26} />, title: 'Pharmacy Operations', desc: 'Full-service pharmacy management including dispensing, formulary management, and DEA-compliant controlled substance handling.' },
    { icon: <Thermometer size={26} />, title: 'Cold Chain Management', desc: 'Temperature-controlled logistics ensuring vaccines and biologics maintain efficacy.' },
    { icon: <Package size={26} />, title: 'Medical Inventory Systems', desc: 'Real-time inventory tracking, automated reorder systems, and expiration management.' },
    { icon: <Truck size={26} />, title: 'Medical Logistics & Supply Chain', desc: 'End-to-end supply chain management for medical consumables, equipment, and pharmaceuticals.' },
    { icon: <Shield size={26} />, title: 'Controlled Substance Management', desc: 'DEA-compliant procurement, storage, tracking, and disposal with full audit trail.' },
    { icon: <Globe size={26} />, title: 'Global Procurement Network', desc: 'Access to trusted suppliers worldwide, enabling procurement even during supply disruptions.' },
  ];

  return (
    <main>
      <section className="page-hero"><div className="container page-hero-content"><div className="section-label">Supply & Operations</div><h1 className="page-title">PHARMACY & LOGISTICS</h1><p className="page-subtitle">Mission-critical medical supply chain solutions — from pharmaceutical management to global medical logistics.</p></div></section>
      <section style={{ background: 'var(--navy)', padding: '5rem 0' }}><div className="container"><div style={{ textAlign: 'center', marginBottom: '3rem' }}><div className="section-label" style={{ color: 'var(--gold)' }}>Our Pharmacy & Supply Capabilities</div><h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem,4vw,3rem)', color: 'var(--white)' }}>INTEGRATED MEDICAL LOGISTICS</h2></div><div className="pharmacy-grid">{services.map((s, i) => (<div key={i} className="pharm-card reveal"><div style={{ color: 'var(--gold)', marginBottom: '1rem' }}>{s.icon}</div><h3>{s.title}</h3><p>{s.desc}</p></div>))}</div></div></section>
      <section style={{ background: 'var(--off-white)', padding: '5rem 0' }}><div className="container"><div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}><div><div className="section-label">Regulatory Compliance</div><h2 className="section-heading">FULLY COMPLIANT OPERATIONS</h2><p style={{ color: 'var(--gray)', marginBottom: '2rem' }}>Patriot Medical Support maintains strict compliance with all applicable regulations.</p><div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>{['DEA Compliant — Controlled Substance Management', 'HIPAA Compliant — Patient Data Protection', 'OSHA Compliant — Workplace Safety Standards', 'Joint Commission Standards — Quality of Care', 'FDA Regulations — Pharmaceutical Handling', 'WHO Guidelines — International Operations'].map(c => (<div key={c} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem' }}><CheckCircle size={15} style={{ color: 'var(--gold)' }} />{c}</div>))}</div></div><div><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80" alt="Pharmacy operations" style={{ width: '100%', borderRadius: '4px' }} /></div></div></div></section>
      <section className="about-cta"><div className="container cta-content"><h2>NEED MEDICAL LOGISTICS SUPPORT?</h2><p>Our pharmacy and logistics team is ready to support your operational requirements.</p><Link to="/contact" className="btn-primary">Contact Our Team <ArrowRight size={16} /></Link></div></section>
      <style>{`
        .pharmacy-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .pharm-card { background: var(--navy-mid); padding: 2rem; border-left: 3px solid var(--gold); color: rgba(255,255,255,0.7); }
        .pharm-card h3 { font-family: var(--font-heading); font-size: 0.95rem; color: var(--gold); margin-bottom: 0.75rem; }
        .section-heading { font-family: var(--font-heading); font-size: clamp(1.8rem, 3vw, 2.5rem); color: var(--navy); margin-bottom: 1.5rem; }
        @media (max-width: 900px) { .pharmacy-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) { .pharmacy-grid { grid-template-columns: 1fr; } }
      `}</style>
    </main>
  );
}