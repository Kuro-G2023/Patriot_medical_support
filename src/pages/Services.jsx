import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Zap, Stethoscope, Globe, Shield, Heart, CheckCircle, ArrowRight } from 'lucide-react';

const services = [
  { id: 'emergency', icon: <Activity size={32} />, title: 'Emergency Medical Support', desc: 'Rapid-response emergency medical care for high-risk operational environments.', features: ['Advanced Cardiac Life Support (ACLS)', 'Trauma Stabilization & TCCC', 'Mass Casualty Incident Management', 'Critical Care Transport', 'Emergency Triage & Field Medicine', 'Rapid Deployment Response Teams'], img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80' },
  { id: 'surgical', icon: <Zap size={32} />, title: 'Surgical & Trauma Support', desc: 'Complete operative capabilities from forward operating bases to established facilities.', features: ['Damage Control Surgery', 'General & Orthopedic Surgery', 'Vascular & Thoracic Capabilities', 'ICU & Post-Operative Care', 'Anesthesia Services', 'Surgical Team Deployment'], img: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&q=80' },
  { id: 'dental', icon: <Stethoscope size={32} />, title: 'Dental & Oral Surgery', desc: 'Founded by a Doctor of Dental Surgery, we excel in emergency dental care and oral surgery.', features: ['Emergency Extraction & Pain Management', 'Oral & Maxillofacial Surgery', 'Dental Trauma Care', 'Infection Management', 'Dental Radiology & Diagnostics', 'Deployable Dental Clinics'], img: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80' },
  { id: 'expeditionary', icon: <Globe size={32} />, title: 'Expeditionary & Austere Medicine', desc: 'Mobile medical units, forward operating support, and austere environment medicine.', features: ['Mobile Medical Units (MMU)', 'Forward Operating Base Medical Support', 'Environmental Medicine', 'Point-of-Care Diagnostics', 'Telemedicine Integration', 'Austere Surgical Capability'], img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80' },
  { id: 'diplomatic', icon: <Shield size={32} />, title: 'Diplomatic Mission Medical Support', desc: 'Comprehensive healthcare for embassies, consulates, and U.S. government personnel.', features: ['Embassy & Consulate Medical Support', 'Government Personnel Healthcare', 'Medical Evacuation Planning', 'Health Surveillance Programs', 'Discretion & Confidentiality Protocols', 'Rapid Response for Mission Personnel'], img: 'https://images.unsplash.com/photo-1524813686514-a57563d77965?w=600&q=80' },
  { id: 'occupational', icon: <Heart size={32} />, title: 'Occupational & Employee Health', desc: 'Keeping your workforce healthy, fit, and mission-ready.', features: ['Fitness-for-Duty Evaluations', 'Preventive Care Programs', 'Immunization & Vaccine Management', 'Occupational Injury Management', 'Mental Health & Wellness Support', 'Pre-Deployment Health Screening'], img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80' },
];

export default function Services() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => e.isIntersecting && e.target.classList.add('active'));
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <section className="page-hero"><div className="container page-hero-content"><div className="section-label">What We Do</div><h1 className="page-title">OUR SERVICES</h1><p className="page-subtitle">Comprehensive, integrated healthcare solutions for every operational environment.</p></div></section>
      <section style={{ background: 'var(--off-white)', padding: '5rem 0' }}>
        <div className="container">
          {services.map((s, i) => (
            <div key={s.id} id={s.id} className="service-detail-card reveal">
              <div><div className="service-detail-icon">{s.icon}</div><h2>{s.title}</h2><p>{s.desc}</p><Link to="/contact" className="btn-primary" style={{ fontSize: '0.78rem', padding: '0.65rem 1.5rem' }}>Request This Service <ArrowRight size={14} /></Link></div>
              <div><div style={{ overflow: 'hidden', marginBottom: '1.5rem', border: '1px solid rgba(201,168,76,0.2)' }}><img src={s.img} alt={s.title} style={{ width: '100%', height: '220px', objectFit: 'cover' }} /></div><div className="service-features">{s.features.map(f => (<div key={f} className="service-feature"><CheckCircle size={14} /> {f}</div>))}</div></div>
            </div>
          ))}
        </div>
      </section>
      <section className="about-cta"><div className="container cta-content"><h2>NEED A CUSTOM MEDICAL SOLUTION?</h2><p>Contact our operations team to discuss tailored healthcare support for your specific mission.</p><Link to="/contact" className="btn-primary">Contact Operations <ArrowRight size={16} /></Link></div></section>
      <style>{`
        .page-hero { background: var(--navy); padding: 5rem 0; text-align: center; }
        .service-detail-card { background: var(--white); border: 1px solid rgba(0,0,0,0.06); border-left: 4px solid var(--gold); padding: 3rem; margin-bottom: 2rem; display: grid; grid-template-columns: 1fr 1.5fr; gap: 3rem; align-items: start; }
        .service-detail-icon { width: 70px; height: 70px; background: var(--navy); color: var(--gold); display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; }
        .service-detail-card h2 { font-family: var(--font-heading); font-size: 2rem; color: var(--navy); letter-spacing: 0.06em; margin-bottom: 1rem; }
        .service-features { display: flex; flex-direction: column; gap: 0.5rem; }
        .service-feature { display: flex; align-items: center; gap: 0.6rem; font-family: var(--font-heading); font-size: 0.82rem; font-weight: 600; letter-spacing: 0.05em; color: var(--text-dark); }
        .about-cta { background: var(--navy-mid); padding: 4rem 0; text-align: center; }
        @media (max-width: 900px) { .service-detail-card { grid-template-columns: 1fr; } }
      `}</style>
    </main>
  );
}