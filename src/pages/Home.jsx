import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Star, Users, Clock, Globe, CheckCircle, Phone, ArrowRight, Activity, Zap, Stethoscope, Tent, Flag, Truck, Heart, AlertTriangle, Download, Target, MapPin, Mail } from 'lucide-react';

const SERVICES = [
  { icon: <Activity size={20} />, title: 'Emergency Medical Support', desc: 'Rapid response, stabilization, and critical care.', path: '/services#emergency' },
  { icon: <Zap size={20} />, title: 'Surgical & Trauma Support', desc: 'Complete surgical capabilities in hospital or field settings.', path: '/services#surgical' },
  { icon: <Stethoscope size={20} />, title: 'Dental & Oral Surgery', desc: 'Emergency dental care and oral surgery services.', path: '/services#dental' },
  { icon: <Tent size={20} />, title: 'Expeditionary & Austere Medicine', desc: 'Mobile medical units and forward operating support.', path: '/services#expeditionary' },
  { icon: <Flag size={20} />, title: 'Diplomatic Mission Medical Support', desc: 'Comprehensive healthcare for embassy and consular staff.', path: '/services#diplomatic' },
  { icon: <Truck size={20} />, title: 'Medical Logistics & Pharmacy', desc: 'Supply chain, pharmacy, cold chain, and medical inventory.', path: '/pharmacy' },
  { icon: <Heart size={20} />, title: 'Occupational & Employee Health', desc: 'Preventive care, wellness, and fitness for duty.', path: '/services#occupational' },
  { icon: <AlertTriangle size={20} />, title: 'Emergency Response Teams', desc: 'ERTs for disasters, evacuations, and mass casualty incidents.', path: '/operations' },
];

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => e.isIntersecting && e.target.classList.add('active'));
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCapabilityDownload = () => {
    // Simulate download – replace with actual PDF URL
    alert('Capability Statement would download here. Upload a PDF to public/ and update link.');
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <div className="hero-text reveal">
            <div className="hero-eyebrow"><span className="eyebrow-dot"></span> Worldwide Medical Solutions For</div>
            <h1 className="hero-title">MISSION-READY<br />MEDICAL SUPPORT<br /><span className="title-accent">FOR DIPLOMATIC MISSIONS. FOR AMERICA.</span></h1>
            <p className="hero-desc">Patriot Medical Support delivers elite medical, surgical, dental, and expeditionary healthcare solutions to protect and support U.S. personnel, diplomatic missions, and partners worldwide.</p>
            <div className="hero-btns">
              <Link to="/services" className="btn-primary">OUR SERVICES <ArrowRight size={15} /></Link>
              <button onClick={handleCapabilityDownload} className="btn-secondary"><Download size={14} /> CAPABILITY STATEMENT</button>
            </div>
            <div className="hero-badges">
              <div className="hero-badge"><Clock size={14} /> 24/7/365 READINESS</div>
              <div className="hero-badge"><Shield size={14} /> AMERICAN OWNED & OPERATED</div>
              <div className="hero-badge"><Globe size={14} /> GLOBAL REACH</div>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="hero-card-stack">
              <div className="hero-img-main"><img src="/images/military-helicopter.jpg" alt="Military medical helicopter" /></div>
              <div className="hero-img-secondary"><img src="/images/military-medic.jpg" alt="Military medic" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar – unchanged, no interactive links needed */}
      <div className="trust-bar">
        <div className="container trust-inner">
          <div className="trust-item"><div className="trust-icon"><Globe size={24} /></div><div className="trust-text"><strong>GLOBAL REACH</strong><span>Supporting diplomatic missions in 100+ countries</span></div></div>
          <div className="trust-item"><div className="trust-icon"><Target size={24} /></div><div className="trust-text"><strong>MISSION FOCUSED</strong><span>Solutions designed for high-risk environments</span></div></div>
          <div className="trust-item"><div className="trust-icon"><Users size={24} /></div><div className="trust-text"><strong>EXPERT TEAM</strong><span>Highly trained professionals with real-world experience</span></div></div>
          <div className="trust-item"><div className="trust-icon"><Clock size={24} /></div><div className="trust-text"><strong>24/7 READINESS</strong><span>Always ready, always there</span></div></div>
          <div className="trust-item"><div className="trust-icon"><Shield size={24} /></div><div className="trust-text"><strong>TRUST & COMPLIANCE</strong><span>HIPAA, DEA, OSHA compliant</span></div></div>
          <div className="trust-item"><div className="trust-icon"><Star size={24} /></div><div className="trust-text"><strong>AMERICAN OWNED</strong><span>Veteran led & operated</span></div></div>
        </div>
      </div>

      {/* Core Services */}
      <section className="services-section">
        <div className="container">
          <div className="section-header reveal"><div className="section-eyebrow">What We Offer</div><h2 className="section-title">Our Core Services</h2><div className="section-rule"><span></span></div></div>
          <div className="services-grid">
            {SERVICES.map((svc, i) => (
              <Link to={svc.path} key={i} className="service-card">
                <div className="service-icon">{svc.icon}</div>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
                <span className="service-arrow">LEARN MORE <ArrowRight size={12} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities & Stats */}
      <section className="capabilities-section">
        <div className="container capabilities-inner">
          <div className="reveal">
            <div className="section-eyebrow" style={{ justifyContent: 'flex-start', color: 'var(--gold)' }}>Our Capabilities</div>
            <h2 className="capabilities-title">BUILT FOR THE MOST<br />DEMANDING ENVIRONMENTS</h2>
            <div className="capabilities-list">
              {['Rapid Deployment Worldwide', '24/7 Emergency Medical Operations', 'Trauma, Surgical & ICU Capabilities', 'Mobile Medical Units', 'Medical Evacuation & Repatriation', 'Pharmacy & Vaccine Management', 'Cold Chain & Medical Logistics', 'Infection Control & Biosafety', 'Mass Casualty & Disaster Response', 'Security Integrated Medical Support'].map(cap => <div key={cap} className="cap-item"><CheckCircle size={16} /> {cap}</div>)}
            </div>
            <Link to="/operations" className="btn-outline-gold">VIEW ALL CAPABILITIES <ArrowRight size={14} /></Link>
          </div>
          <div className="reveal">
            <div className="stats-grid">
              <div className="stat-card"><div className="stat-value">100+</div><div className="stat-label">Countries Supported</div></div>
              <div className="stat-card"><div className="stat-value">500+</div><div className="stat-label">Medical Professionals</div></div>
              <div className="stat-card"><div className="stat-value">24/7</div><div className="stat-label">Operations Center</div></div>
              <div className="stat-card"><div className="stat-value">20+</div><div className="stat-label">Years Combined Leadership</div></div>
              <div className="stat-card"><div className="stat-value">&lt;2 HRS</div><div className="stat-label">Average Response</div></div>
              <div className="stat-card"><div className="stat-value">100%</div><div className="stat-label">Mission Focused</div></div>
            </div>
            <div className="helicopter-visual"><img src="/images/emergency-helicopter.jpg" alt="Emergency response helicopter team" /></div>
          </div>
        </div>
      </section>

      {/* Mission + Certifications */}
      <div className="mission-wrapper">
        <div className="mission-section">
          <div className="mission-left reveal">
            <div className="mission-left-inner">
              <div className="mission-eyebrow">OUR MISSION</div>
              <h2 className="mission-title">TO PROTECT LIVES &<br />ENABLE SUCCESS</h2>
              <p className="mission-text">To deliver exceptional, compassionate, and mission-ready medical support to protect lives and enable operational success for our clients wherever the mission takes them.</p>
              <Link to="/about" className="btn-primary">ABOUT PATRIOT MEDICAL SUPPORT <ArrowRight size={14} /></Link>
            </div>
          </div>
          <div className="mission-center"><img src="/images/us-flag.jpg" alt="American flag" /></div>
          <div className="mission-right reveal">
            <div>
              <h3 className="cert-title">CERTIFICATIONS & COMPLIANCE</h3>
              <div className="cert-grid">
                {['HIPAA Compliant', 'DEA Compliant', 'OSHA Compliant', 'Joint Commission Standards'].map(c => (<div key={c} className="cert-item"><CheckCircle size={13} /> {c}</div>))}
              </div>
              <a href="#" className="cert-link">VIEW ALL CERTIFICATIONS <ArrowRight size={12} /></a>
            </div>
            <div className="patriot-commitment">
              <div className="commitment-icon"><svg viewBox="0 0 80 80" width={48} height={48} fill="none"><path d="M40 4L74 18L74 42C74 60 57 73 40 78C23 73 6 60 6 42L6 18Z" fill="#1a3a6b" stroke="#c9a84c" strokeWidth="2"/><path d="M40 16L43.5 26L54 26L45.5 32.5L48.5 43L40 36.5L31.5 43L34.5 32.5L26 26L36.5 26Z" fill="none" stroke="#c9a84c" strokeWidth="1.5"/></svg></div>
              <div className="commitment-text"><div>THE PATRIOT COMMITMENT</div><strong>HONOR. INTEGRITY. SERVICE. EXCELLENCE.</strong></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Strips with functional links */}
      <div className="bottom-sections">
        <div className="container bottom-grid">
          <div className="bottom-card reveal">
            <h3>OPERATIONS & READINESS</h3>
            <ul>
              {['Rapid Deployment Capability', '24/7 Operations Center', 'Mobile Medical Units', 'Medical Evacuation Support', 'Disaster Response', 'Infection Control & Safety'].map(i => <li key={i}><CheckCircle size={12} /> {i}</li>)}
            </ul>
            <Link to="/operations" className="view-all">LEARN MORE <ArrowRight size={12} /></Link>
          </div>
          <div className="bottom-card reveal">
            <h3>CAREERS</h3>
            <p>Join a team of dedicated professionals making an impact around the world. Patriot Medical Support is always seeking qualified medical and operational personnel.</p>
            <Link to="/careers" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-block', padding: '0.6rem 1.2rem', fontSize: '0.75rem' }}>VIEW OPEN POSITIONS <ArrowRight size={12} /></Link>
          </div>
          <div className="bottom-card reveal">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h3>NEWS & UPDATES</h3>
              <Link to="/news" className="view-all">VIEW ALL <ArrowRight size={12} /></Link>
            </div>
            <div className="news-list">
              <div className="news-item"><div className="news-meta"><span className="news-tag">OPERATIONS</span><span className="news-date">MAY 10, 2024</span></div><h4>Patriot Medical Support Conducts Mass Casualty Training Exercise</h4></div>
              <div className="news-item"><div className="news-meta"><span className="news-tag">COMPANY NEWS</span><span className="news-date">APR 25, 2024</span></div><h4>Expanding Our Global Reach to Better Serve Our Partners</h4></div>
              <div className="news-item"><div className="news-meta"><span className="news-tag">OPERATIONS</span><span className="news-date">APR 12, 2024</span></div><h4>New Mobile Medical Unit Deployed in Support of Embassy Operations</h4></div>
            </div>
          </div>
          <div className="bottom-card reveal">
            <h3>CONTACT US</h3>
            <div className="contact-list">
              <div><Phone size={14} /><a href="tel:+17043907380">+1 (704) 390-7380</a></div>
              <div><Mail size={14} /><a href="mailto:operations@patriotmedsupport.com">operations@patriotmedsupport.com</a></div>
              <div><MapPin size={14} /><span>210 East Trade Street, Suite 2300<br />Charlotte, NC 28202, USA</span></div>
            </div>
            <Link to="/contact" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-block', padding: '0.6rem 1.2rem', fontSize: '0.75rem' }}>GET IN TOUCH <ArrowRight size={12} /></Link>
          </div>
        </div>
      </div>

      <style>{`
        /* All previous styles remain exactly as in your working version */
        /* Ensure the media queries for responsiveness are kept */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          background: var(--navy);
          overflow: hidden;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(10,22,40,0.92) 0%, rgba(13,31,60,0.85) 100%), url('/images/us-flag.jpg') center/cover;
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(45deg, rgba(201,168,76,0.03) 0px, rgba(201,168,76,0.03) 2px, transparent 2px, transparent 8px);
        }
        .hero-content {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          padding: 5rem 0;
        }
        .hero-eyebrow {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-family: var(--font-heading);
          font-size: 0.85rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 1rem;
        }
        .eyebrow-dot {
          width: 8px;
          height: 8px;
          background: var(--gold);
          border-radius: 50%;
        }
        .hero-title {
          font-family: var(--font-heading);
          font-size: clamp(2.5rem, 5vw, 4.5rem);
          color: var(--white);
          letter-spacing: 0.04em;
          line-height: 1.1;
          margin-bottom: 1rem;
        }
        .title-accent { color: var(--gold); display: block; font-size: 1.8rem; margin-top: 0.5rem; }
        .hero-desc { color: rgba(255,255,255,0.7); font-size: 1rem; line-height: 1.7; max-width: 500px; margin-bottom: 2rem; }
        .hero-btns { display: flex; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
        .hero-badges { display: flex; gap: 1rem; flex-wrap: wrap; }
        .hero-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-heading);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
          border: 1px solid rgba(201,168,76,0.3);
          padding: 0.3rem 0.8rem;
        }
        .hero-visual { position: relative; }
        .hero-card-stack { position: relative; height: 450px; }
        .hero-img-main {
          position: absolute;
          width: 85%;
          height: 350px;
          top: 0;
          right: 0;
          overflow: hidden;
          border: 2px solid rgba(201,168,76,0.3);
          clip-path: polygon(0 0, 100% 0, 100% 100%, 15px 100%, 0 calc(100% - 15px));
        }
        .hero-img-main img, .hero-img-secondary img { width: 100%; height: 100%; object-fit: cover; }
        .hero-img-secondary {
          position: absolute;
          width: 45%;
          height: 200px;
          bottom: 0;
          left: 0;
          border: 2px solid rgba(201,168,76,0.5);
        }
        .trust-bar { background: var(--white); padding: 2rem 0; border-bottom: 1px solid var(--light-gray); }
        .trust-inner { display: grid; grid-template-columns: repeat(6, 1fr); gap: 1rem; }
        .trust-item { display: flex; align-items: center; gap: 1rem; }
        .trust-icon { width: 48px; height: 48px; background: var(--navy); display: flex; align-items: center; justify-content: center; color: var(--gold); border-radius: 50%; }
        .trust-text strong { display: block; font-family: var(--font-heading); font-size: 0.8rem; color: var(--text-dark); }
        .trust-text span { font-size: 0.7rem; color: var(--mid-gray); }
        .services-section { padding: 5rem 0; background: var(--off-white); }
        .services-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
        .service-card { background: var(--white); padding: 2rem 1.5rem; border: 1px solid rgba(0,0,0,0.06); transition: all 0.3s; text-decoration: none; display: block; }
        .service-card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,0.1); border-color: var(--gold); }
        .service-icon { color: var(--gold); margin-bottom: 1rem; }
        .service-card h3 { font-family: var(--font-heading); font-size: 1rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--navy); margin-bottom: 0.5rem; }
        .service-card p { font-size: 0.8rem; color: var(--mid-gray); margin-bottom: 1rem; }
        .service-arrow { font-family: var(--font-heading); font-size: 0.7rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--gold); display: inline-flex; align-items: center; gap: 0.3rem; }
        .capabilities-section { padding: 5rem 0; background: var(--navy); }
        .capabilities-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; }
        .capabilities-title { font-family: var(--font-heading); font-size: clamp(2rem, 3vw, 3rem); color: var(--white); letter-spacing: 0.06em; margin-bottom: 2rem; }
        .capabilities-list { display: flex; flex-direction: column; gap: 0.7rem; margin-bottom: 2rem; }
        .cap-item { display: flex; align-items: center; gap: 0.7rem; font-family: var(--font-heading); font-size: 0.85rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; color: rgba(255,255,255,0.75); }
        .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: rgba(201,168,76,0.15); margin-bottom: 2rem; }
        .stat-card { background: rgba(10,22,40,0.8); padding: 2rem 1rem; text-align: center; }
        .stat-value { font-family: var(--font-heading); font-size: 2.5rem; color: var(--gold); line-height: 1; margin-bottom: 0.3rem; }
        .stat-label { font-family: var(--font-heading); font-size: 0.7rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.5); }
        .helicopter-visual { overflow: hidden; border: 1px solid rgba(201,168,76,0.2); }
        .helicopter-visual img { width: 100%; height: 220px; object-fit: cover; }
        .mission-wrapper { background: var(--off-white); }
        .mission-section { display: grid; grid-template-columns: 1fr 1fr 1fr; min-height: 450px; }
        .mission-left { background: var(--navy-mid); padding: 3rem; display: flex; align-items: center; }
        .mission-eyebrow { font-family: var(--font-heading); font-size: 0.8rem; letter-spacing: 0.15em; color: var(--gold); margin-bottom: 1rem; }
        .mission-title { font-family: var(--font-heading); font-size: 2rem; color: var(--white); margin-bottom: 1rem; }
        .mission-text { color: rgba(255,255,255,0.7); line-height: 1.7; margin-bottom: 2rem; }
        .mission-center img { width: 100%; height: 100%; object-fit: cover; }
        .mission-right { background: var(--navy); padding: 3rem; display: flex; flex-direction: column; justify-content: space-between; }
        .cert-title { font-family: var(--font-heading); font-size: 0.85rem; letter-spacing: 0.15em; color: var(--gold); margin-bottom: 1rem; }
        .cert-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1.5rem; }
        .cert-item { display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem; color: rgba(255,255,255,0.7); }
        .cert-link { font-family: var(--font-heading); font-size: 0.7rem; letter-spacing: 0.1em; color: var(--gold); text-decoration: none; display: inline-flex; align-items: center; gap: 0.3rem; }
        .patriot-commitment { display: flex; align-items: center; gap: 1rem; background: rgba(201,168,76,0.05); border: 1px solid rgba(201,168,76,0.2); padding: 1.5rem; margin-top: 2rem; }
        .commitment-text div { font-size: 0.7rem; color: rgba(255,255,255,0.5); letter-spacing: 0.1em; }
        .commitment-text strong { display: block; font-size: 0.9rem; color: var(--gold); margin-top: 0.3rem; }
        .bottom-sections { padding: 4rem 0; background: var(--white); border-top: 1px solid var(--light-gray); }
        .bottom-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
        .bottom-card { background: var(--white); border: 1px solid var(--light-gray); padding: 2rem; border-top: 3px solid var(--gold); }
        .bottom-card h3 { font-family: var(--font-heading); font-size: 1rem; letter-spacing: 0.1em; margin-bottom: 1rem; }
        .bottom-card ul { list-style: none; }
        .bottom-card li { display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem; margin-bottom: 0.5rem; color: var(--text-dark); }
        .news-list { display: flex; flex-direction: column; gap: 1rem; }
        .news-item { border-bottom: 1px solid var(--light-gray); padding-bottom: 0.75rem; }
        .news-meta { display: flex; gap: 0.5rem; margin-bottom: 0.25rem; }
        .news-tag { font-size: 0.65rem; font-weight: 700; color: var(--navy); background: var(--gold); padding: 0.1rem 0.4rem; text-transform: uppercase; }
        .news-date { font-size: 0.7rem; color: var(--mid-gray); }
        .news-item h4 { font-size: 0.85rem; font-weight: 600; color: var(--navy); }
        .contact-list { display: flex; flex-direction: column; gap: 0.75rem; }
        .contact-list > div { display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem; }
        .contact-list a { color: var(--navy); text-decoration: none; }
        .view-all { font-size: 0.7rem; font-weight: 600; text-transform: uppercase; color: var(--gold); text-decoration: none; display: inline-flex; align-items: center; gap: 0.3rem; }
        @media (max-width: 1100px) {
          .hero-content { grid-template-columns: 1fr; }
          .hero-visual { display: none; }
          .services-grid { grid-template-columns: repeat(2, 1fr); }
          .trust-inner { grid-template-columns: repeat(3, 1fr); }
          .capabilities-inner { grid-template-columns: 1fr; }
          .mission-section { grid-template-columns: 1fr; }
          .mission-center { height: 300px; }
          .bottom-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 700px) {
          .services-grid { grid-template-columns: 1fr; }
          .trust-inner { grid-template-columns: repeat(2, 1fr); }
          .bottom-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}