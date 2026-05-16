import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, Heart, Stethoscope, Pill, Users, Globe, Clock, ChevronRight,
  Phone, ArrowRight, Activity, Zap, Star, CheckCircle, Ambulance, AlertTriangle
} from 'lucide-react';

const coreServices = [
  { icon: <Activity size={28} />, title: 'Emergency Medical Support', desc: 'Rapid response, stabilization, and critical care in austere environments.', color: '#c0392b', link: '/services#emergency' },
  { icon: <Zap size={28} />, title: 'Surgical & Trauma Support', desc: 'Complete surgical capabilities in hospital or field settings with ICU-level care.', color: '#c9a84c', link: '/services#surgical' },
  { icon: <Stethoscope size={28} />, title: 'Dental & Oral Surgery', desc: 'Emergency dental care and oral surgery services in deployable medical environments.', color: '#2980b9', link: '/services#dental' },
  { icon: <Globe size={28} />, title: 'Expeditionary Medicine', desc: 'Mobile medical units and forward operating support for remote missions.', color: '#27ae60', link: '/services#expeditionary' },
  { icon: <Shield size={28} />, title: 'Diplomatic Mission Support', desc: 'Comprehensive healthcare for embassies, consulates, and U.S. government operations.', color: '#8e44ad', link: '/services#diplomatic' },
  { icon: <Pill size={28} />, title: 'Medical Logistics & Pharmacy', desc: 'Supply chain, cold chain management, and medical inventory systems.', color: '#16a085', link: '/pharmacy' },
  { icon: <Heart size={28} />, title: 'Occupational & Employee Health', desc: 'Preventive care, wellness, and fitness-for-duty evaluations.', color: '#e67e22', link: '/services#occupational' },
  { icon: <Users size={28} />, title: 'Emergency Response Teams', desc: 'ERTs for disasters, evacuations, and mass casualty incidents worldwide.', color: '#c0392b', link: '/operations' },
];

const stats = [
  { value: '100+', label: 'Countries Supported' },
  { value: '500+', label: 'Medical Professionals' },
  { value: '24/7', label: 'Operations Center' },
  { value: '20+', label: 'Years Leadership Experience' },
  { value: '<2hr', label: 'Avg. Response Time' },
  { value: '100%', label: 'Mission Focused' },
];

const trustBadges = [
  { icon: <Shield size={22} />, label: 'American Owned & Operated' },
  { icon: <Clock size={22} />, label: '24/7/365 Readiness' },
  { icon: <Star size={22} />, label: 'Mission Focused' },
  { icon: <Users size={22} />, label: 'Expert Team' },
  { icon: <Globe size={22} />, label: 'Global Reach' },
  { icon: <CheckCircle size={22} />, label: 'Trusted Partner' },
];

const capabilities = [
  'Rapid Deployment Worldwide', '24/7 Emergency Medical Operations', 'Trauma, Surgical & ICU Capabilities',
  'Mobile Medical Units', 'Medical Evacuation & Repatriation', 'Pharmacy & Vaccine Management',
  'Cold Chain & Medical Logistics', 'Infection Control & Biosafety', 'Mass Casualty & Disaster Response',
  'Security Integrated Medical Support',
];

function StatCard({ value, label }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const target = parseInt(value.replace(/\D/g, ''));
    if (isNaN(target)) { setCount(value); return; }
    let start = 0;
    const step = target / 30;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(start) + (value.includes('+') ? '+' : value.includes('%') ? '%' : ''));
    }, 30);
    return () => clearInterval(timer);
  }, [visible, value]);
  return (
    <div className="stat-card" ref={ref}>
      <div className="stat-value">{visible ? count : '—'}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-bg"><div className="hero-overlay" /><div className="hero-grid" /></div>
        <div className="container hero-content">
          <div className="hero-text reveal">
            <div className="hero-eyebrow"><span className="eyebrow-dot" />Worldwide Medical Solutions for</div>
            <h1 className="hero-title">MISSION-READY<br /><span className="title-accent">MEDICAL SUPPORT</span></h1>
            <p className="hero-tagline">ANYWHERE. ANYTIME. ALWAYS.</p>
            <p className="hero-desc">E-Medical Support delivers elite emergency medical, surgical, dental, and expeditionary healthcare solutions to protect and support U.S. personnel, diplomatic missions, and partners worldwide.</p>
            <div className="hero-actions">
              <Link to="/services" className="btn-primary">Our Services <ArrowRight size={16} /></Link>
              <a href="#" className="btn-outline">Capability Statement ↓</a>
            </div>
            <div className="hero-quick-contact">
              <Phone size={16} /><span>24/7 Operations Center:</span><a href="tel:+17043907380"><strong>+1 (704) 390-7380</strong></a>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="hero-card-stack">
              <div className="hero-img-card hero-img-main">
                <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80" alt="Medical team" />
                <div className="hero-card-label"><Activity size={14} /> Active Operations</div>
              </div>
              <div className="hero-img-card hero-img-secondary">
                <img src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=300&q=80" alt="Surgical support" />
              </div>
              <div className="hero-readiness-badge"><div className="readiness-pulse" /><span>LIVE</span> 24/7 Ready</div>
            </div>
          </div>
        </div>
        <div className="hero-scroll-hint"><div className="scroll-line" /></div>
      </section>

      {/* TRUST BAR */}
      <section className="trust-bar">
        <div className="container trust-inner">
          {trustBadges.map((b, i) => (
            <div key={i} className="trust-item"><div className="trust-icon">{b.icon}</div><span>{b.label}</span></div>
          ))}
        </div>
      </section>

      {/* CORE SERVICES */}
      <section className="services-section" id="services">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-label">What We Do</div>
            <h2 className="section-title">OUR CORE SERVICES</h2>
            <div className="section-rule"><span /></div>
          </div>
          <div className="services-grid">
            {coreServices.map((s, i) => (
              <Link to={s.link} key={i} className="service-card" style={{ '--accent': s.color }}>
                <div className="service-card-inner">
                  <div className="service-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <div className="service-arrow">Learn More <ChevronRight size={14} /></div>
                </div>
                <div className="service-card-bg" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES + STATS */}
      <section className="capabilities-section">
        <div className="capabilities-bg" />
        <div className="container capabilities-inner">
          <div className="capabilities-left reveal">
            <div className="section-label" style={{ color: 'var(--gold)' }}>What We Deliver</div>
            <h2 className="capabilities-title">OUR CAPABILITIES</h2>
            <ul className="capabilities-list">{capabilities.map((c, i) => (<li key={i}><CheckCircle size={15} />{c}</li>))}</ul>
            <Link to="/operations" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-flex' }}>View All Capabilities <ArrowRight size={16} /></Link>
          </div>
          <div className="capabilities-right reveal">
            <div className="stats-grid">{stats.map((s, i) => (<StatCard key={i} value={s.value} label={s.label} />))}</div>
            <div className="helicopter-visual"><img src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80" alt="Medical helicopter" /></div>
          </div>
        </div>
      </section>

      {/* MISSION + CERTIFICATIONS */}
      <section className="mission-section">
        <div className="mission-left reveal">
          <div className="container" style={{ maxWidth: '600px', marginLeft: 'auto' }}>
            <div className="section-label">Our Purpose</div>
            <h2 className="mission-title">OUR MISSION</h2>
            <p className="mission-text">To deliver mission-ready medical support that protects lives, preserves readiness, and strengthens the success of every mission — anywhere in the world.</p>
            <Link to="/about" className="btn-primary">Learn More About Us <ArrowRight size={16} /></Link>
          </div>
        </div>
        <div className="mission-center"><img src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&q=80" alt="American flag mission" /></div>
        <div className="mission-right reveal">
          <div>
            <h3 className="cert-title">CERTIFICATIONS & COMPLIANCE</h3>
            <div className="cert-grid">
              {['HIPAA Compliant', 'DEA Compliant', 'OSHA Compliant', 'Joint Commission Standards'].map(c => (<div key={c} className="cert-item"><CheckCircle size={16} />{c}</div>))}
            </div>
            <Link to="/contact" className="cert-link">View All Certifications <ChevronRight size={14} /></Link>
          </div>
          <div className="patriot-commitment">
            <div className="commitment-icon"><svg viewBox="0 0 50 50" fill="none"><path d="M25 3L45 13V25C45 36.5 25 47 25 47C25 47 5 36.5 5 25V13L25 3Z" fill="#1a3a5c" stroke="#c9a84c" strokeWidth="2"/><path d="M22 17H28V21H32V29H28V33H22V29H18V21H22V17Z" fill="#c9a84c"/></svg></div>
            <div className="commitment-text">THE PATRIOT COMMITMENT<strong>HONOR. INTEGRITY.<br />SERVICE. EXCELLENCE.</strong></div>
          </div>
        </div>
      </section>

      {/* BOTTOM SECTIONS */}
      <section className="bottom-sections">
        <div className="container bottom-grid">
          <div className="bottom-card reveal">
            <h3>OPERATIONS & READINESS</h3>
            <ul>{['Rapid Deployment Capability', '24/7 Operations Center', 'Mobile Medical Units', 'Medical Evacuation Support', 'Disaster Response', 'Infection Control & Safety'].map(i => (<li key={i}><CheckCircle size={13} />{i}</li>))}</ul>
            <Link to="/operations" className="btn-primary" style={{ marginTop: '1.5rem', fontSize: '0.78rem', padding: '0.65rem 1.5rem' }}>Learn More <ArrowRight size={14} /></Link>
            <div className="bottom-card-img"><img src="https://images.unsplash.com/photo-1608701317368-2cf00e1e6a83?w=400&q=80" alt="Operations" /></div>
          </div>
          <div className="bottom-card careers-card reveal">
            <h3>JOIN OUR TEAM</h3>
            <p>Are you ready to make an impact? Join a team of dedicated professionals committed to excellence in mission-driven healthcare around the world.</p>
            <Link to="/careers" className="btn-primary" style={{ marginTop: '1.5rem', fontSize: '0.78rem', padding: '0.65rem 1.5rem' }}>View Open Positions <ArrowRight size={14} /></Link>
            <div className="bottom-card-img"><img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80" alt="Medical team" /></div>
          </div>
          <div className="bottom-card news-card reveal">
            <div className="news-header"><h3>LATEST NEWS & UPDATES</h3><Link to="/" className="view-all">View All News <ChevronRight size={13} /></Link></div>
            <div className="news-list">
              <div className="news-item"><div className="news-meta"><span className="news-tag">OPERATIONS</span><span className="news-date">May 10, 2024</span></div><h4>E-Medical Support Conducts Mass Casualty Training Exercise</h4></div>
              <div className="news-item"><div className="news-meta"><span className="news-tag">COMPANY NEWS</span><span className="news-date">Apr 25, 2024</span></div><h4>Expanding Our Global Reach to Better Serve Partners</h4></div>
              <div className="news-item"><div className="news-meta"><span className="news-tag">OPERATIONS</span><span className="news-date">Apr 12, 2024</span></div><h4>New Mobile Medical Unit Deployed for Embassy Operations</h4></div>
            </div>
          </div>
          <div className="bottom-card contact-card reveal">
            <h3>CONTACT US</h3>
            <p>We are here to support your mission.</p>
            <div className="contact-list">
              <div><Phone size={14} /><a href="tel:+17043907380">+1 (704) 390-7380</a></div>
              <div><span>✉</span><a href="mailto:operations@emedicalsupport.com">operations@emedicalsupport.com</a></div>
              <div><span>📍</span><span>210 East Trade Street, Suite 2300<br />Charlotte, NC 28202, USA</span></div>
            </div>
            <Link to="/contact" className="btn-primary" style={{ marginTop: '1.5rem', fontSize: '0.78rem', padding: '0.65rem 1.5rem' }}>Get In Touch <ArrowRight size={14} /></Link>
            <div className="bottom-card-img"><img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80" alt="Headquarters" /></div>
          </div>
        </div>
      </section>

      <style>{`
        .hero { position: relative; min-height: 100vh; display: flex; align-items: center; overflow: hidden; background: var(--navy); }
        .hero-bg { position: absolute; inset: 0; z-index: 0; background: radial-gradient(circle at 70% 30%, rgba(201,168,76,0.08) 0%, transparent 70%); }
        .hero-overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(10,22,40,0.97) 0%, rgba(17,34,64,0.85) 50%, rgba(10,22,40,0.7) 100%); z-index: 1; }
        .hero-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(201,168,76,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.06) 1px, transparent 1px); background-size: 60px 60px; z-index: 2; }
        .hero-content { position: relative; z-index: 3; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; padding: 5rem 0; }
        .hero-eyebrow { display: flex; align-items: center; gap: 0.75rem; font-family: var(--font-condensed); font-size: 0.85rem; font-weight: 600; letter-spacing: 0.15em; text-transform: uppercase; color: var(--gold); margin-bottom: 1rem; }
        .eyebrow-dot { width: 8px; height: 8px; background: var(--gold); border-radius: 50%; animation: pulse-gold 2s infinite; }
        .hero-title { font-family: var(--font-display); font-size: clamp(3rem, 6vw, 5.5rem); color: var(--white); letter-spacing: 0.04em; line-height: 0.95; margin-bottom: 0.5rem; }
        .title-accent { color: var(--gold); display: block; }
        .hero-tagline { font-family: var(--font-condensed); font-size: 1.1rem; font-weight: 600; letter-spacing: 0.25em; color: rgba(255,255,255,0.5); margin-bottom: 1.5rem; text-transform: uppercase; }
        .hero-desc { color: rgba(255,255,255,0.7); font-size: 1rem; line-height: 1.7; max-width: 500px; margin-bottom: 2.5rem; }
        .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 2rem; }
        .hero-quick-contact { display: flex; align-items: center; gap: 0.6rem; font-size: 0.83rem; color: rgba(255,255,255,0.5); }
        .hero-quick-contact svg { color: var(--gold); }
        .hero-quick-contact a { color: var(--gold); font-size: 0.9rem; }
        .hero-visual { position: relative; }
        .hero-card-stack { position: relative; height: 500px; }
        .hero-img-card { position: absolute; overflow: hidden; border: 2px solid rgba(201,168,76,0.3); }
        .hero-img-card img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
        .hero-img-card:hover img { transform: scale(1.05); }
        .hero-img-main { width: 88%; height: 380px; top: 0; right: 0; clip-path: polygon(0 0, 100% 0, 100% 100%, 15px 100%, 0 calc(100% - 15px)); }
        .hero-img-secondary { width: 45%; height: 200px; bottom: 0; left: 0; border-color: rgba(201,168,76,0.5); }
        .hero-card-label { position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(0deg, rgba(10,22,40,0.9) 0%, transparent 100%); color: var(--gold); font-family: var(--font-condensed); font-size: 0.8rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; padding: 1rem; display: flex; align-items: center; gap: 0.4rem; }
        .hero-readiness-badge { position: absolute; top: 20px; left: 0; background: var(--navy); border: 1px solid var(--gold); color: var(--white); font-family: var(--font-condensed); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; padding: 0.5rem 0.9rem; display: flex; align-items: center; gap: 0.5rem; }
        .readiness-pulse { width: 8px; height: 8px; background: #2ecc71; border-radius: 50%; animation: pulse-gold 1.5s infinite; }
        .hero-scroll-hint { position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%); z-index: 3; }
        .scroll-line { width: 1px; height: 50px; background: linear-gradient(to bottom, transparent, var(--gold), transparent); margin: 0 auto; }
        .trust-bar { background: var(--navy-mid); border-top: 2px solid rgba(201,168,76,0.2); border-bottom: 2px solid rgba(201,168,76,0.2); padding: 1.2rem 0; }
        .trust-inner { display: grid; grid-template-columns: repeat(6, 1fr); gap: 0; }
        .trust-item { display: flex; flex-direction: column; align-items: center; gap: 0.4rem; padding: 0.75rem 1rem; border-right: 1px solid rgba(201,168,76,0.1); font-family: var(--font-condensed); font-size: 0.72rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.6); transition: color 0.2s; }
        .trust-item:last-child { border-right: none; }
        .trust-icon { color: var(--gold); background: rgba(201,168,76,0.08); border: 1px solid rgba(201,168,76,0.2); width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; }
        .services-section { padding: 6rem 0; background: var(--off-white); }
        .section-header { text-align: center; margin-bottom: 3.5rem; }
        .section-title { font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3.5rem); color: var(--navy); letter-spacing: 0.06em; margin-bottom: 0.75rem; }
        .section-rule { display: flex; justify-content: center; margin-top: 1rem; }
        .section-rule span { display: block; width: 60px; height: 3px; background: var(--gold); position: relative; }
        .section-rule span::before { content: '✦'; position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); color: var(--gold); font-size: 10px; background: var(--off-white); padding: 0 6px; }
        .services-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5px; }
        .service-card { position: relative; overflow: hidden; background: var(--white); border: 1px solid rgba(0,0,0,0.06); transition: all 0.35s ease; display: block; }
        .service-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(0,0,0,0.15); z-index: 1; border-color: var(--accent, var(--gold)); }
        .service-card-bg { position: absolute; inset: 0; background: var(--accent, var(--gold)); opacity: 0; transition: opacity 0.35s; z-index: 0; }
        .service-card:hover .service-card-bg { opacity: 0.04; }
        .service-card-inner { padding: 2rem 1.75rem; position: relative; z-index: 1; }
        .service-icon { color: var(--accent, var(--gold)); margin-bottom: 1.2rem; width: 52px; height: 52px; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.04); border-left: 3px solid var(--accent, var(--gold)); transition: background 0.3s; }
        .service-card:hover .service-icon { background: var(--accent, var(--gold)); color: var(--white); }
        .service-card h3 { font-family: var(--font-condensed); font-size: 1rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--navy); margin-bottom: 0.75rem; }
        .service-card p { font-size: 0.82rem; color: var(--gray); line-height: 1.6; margin-bottom: 1.2rem; }
        .service-arrow { display: flex; align-items: center; gap: 0.3rem; font-family: var(--font-condensed); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent, var(--gold)); border-top: 1px solid rgba(0,0,0,0.06); padding-top: 0.85rem; }
        .capabilities-section { position: relative; padding: 6rem 0; background: var(--navy); overflow: hidden; }
        .capabilities-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 30% 50%, rgba(201,168,76,0.06) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(26,58,92,0.8) 0%, transparent 60%); }
        .capabilities-inner { position: relative; z-index: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: start; }
        .capabilities-title { font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3rem); color: var(--white); letter-spacing: 0.06em; margin-bottom: 2rem; }
        .capabilities-list { list-style: none; display: flex; flex-direction: column; gap: 0.7rem; }
        .capabilities-list li { display: flex; align-items: center; gap: 0.75rem; font-family: var(--font-condensed); font-size: 0.88rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; color: rgba(255,255,255,0.75); transition: color 0.2s; }
        .capabilities-list li:hover { color: var(--gold); }
        .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: rgba(201,168,76,0.15); border: 1px solid rgba(201,168,76,0.15); margin-bottom: 2rem; }
        .stat-card { background: rgba(10,22,40,0.8); padding: 1.75rem 1rem; text-align: center; }
        .stat-value { font-family: var(--font-display); font-size: 2.5rem; color: var(--gold); letter-spacing: 0.04em; line-height: 1; margin-bottom: 0.3rem; }
        .stat-label { font-family: var(--font-condensed); font-size: 0.7rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.5); }
        .helicopter-visual { overflow: hidden; border: 1px solid rgba(201,168,76,0.2); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%); }
        .helicopter-visual img { width: 100%; height: 220px; object-fit: cover; filter: grayscale(30%); transition: filter 0.3s; }
        .mission-section { display: grid; grid-template-columns: 1fr 1fr 1fr; min-height: 420px; }
        .mission-left { background: var(--navy-mid); display: flex; align-items: center; padding: 4rem 3rem 4rem 2rem; border-right: 1px solid rgba(201,168,76,0.1); }
        .mission-title { font-family: var(--font-display); font-size: 2.5rem; color: var(--white); letter-spacing: 0.06em; margin-bottom: 1.25rem; }
        .mission-text { color: rgba(255,255,255,0.65); line-height: 1.8; margin-bottom: 2rem; font-size: 0.95rem; }
        .mission-center img { width: 100%; height: 100%; object-fit: cover; }
        .mission-right { background: var(--navy); padding: 3rem 2.5rem; display: flex; flex-direction: column; justify-content: space-between; border-left: 1px solid rgba(201,168,76,0.1); }
        .cert-title { font-family: var(--font-condensed); font-size: 0.85rem; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: var(--gold); margin-bottom: 1.2rem; }
        .cert-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; margin-bottom: 1rem; }
        .cert-item { display: flex; align-items: center; gap: 0.5rem; font-family: var(--font-condensed); font-size: 0.78rem; font-weight: 600; letter-spacing: 0.05em; color: rgba(255,255,255,0.7); }
        .cert-link { display: flex; align-items: center; gap: 0.3rem; font-family: var(--font-condensed); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold); transition: gap 0.2s; margin-top: 0.75rem; }
        .patriot-commitment { display: flex; align-items: center; gap: 1rem; background: rgba(201,168,76,0.05); border: 1px solid rgba(201,168,76,0.2); padding: 1.25rem; border-left: 3px solid var(--gold); margin-top: 2rem; }
        .commitment-text { font-family: var(--font-condensed); font-size: 0.7rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.5); }
        .commitment-text strong { display: block; font-size: 0.9rem; color: var(--gold); margin-top: 0.3rem; }
        .bottom-sections { background: var(--off-white); padding: 4rem 0; border-top: 1px solid rgba(0,0,0,0.06); }
        .bottom-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
        .bottom-card { background: var(--white); border: 1px solid rgba(0,0,0,0.06); padding: 2rem; position: relative; overflow: hidden; border-top: 3px solid var(--gold); }
        .bottom-card h3 { font-family: var(--font-condensed); font-size: 1rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--navy); margin-bottom: 1.25rem; }
        .bottom-card ul { list-style: none; display: flex; flex-direction: column; gap: 0.5rem; }
        .bottom-card li { display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem; color: var(--text-body); }
        .bottom-card-img { margin-top: 1.5rem; overflow: hidden; border: 1px solid rgba(0,0,0,0.06); }
        .bottom-card-img img { width: 100%; height: 130px; object-fit: cover; transition: transform 0.4s; }
        .careers-card { background: var(--navy); border-top-color: var(--gold); }
        .careers-card h3 { color: var(--white); }
        .careers-card p { color: rgba(255,255,255,0.6); }
        .news-header { display: flex; justify-content: space-between; margin-bottom: 1.25rem; }
        .view-all { font-family: var(--font-condensed); font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold); }
        .news-list { display: flex; flex-direction: column; gap: 1rem; }
        .news-item { padding-bottom: 1rem; border-bottom: 1px solid rgba(0,0,0,0.06); }
        .news-meta { display: flex; gap: 0.6rem; margin-bottom: 0.35rem; }
        .news-tag { font-family: var(--font-condensed); font-size: 0.65rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--white); background: var(--gold); padding: 0.15rem 0.5rem; }
        .news-date { font-size: 0.7rem; color: var(--gray); }
        .news-item h4 { font-family: var(--font-condensed); font-size: 0.85rem; font-weight: 600; color: var(--navy); }
        .contact-list { display: flex; flex-direction: column; gap: 0.75rem; margin-top: 0.5rem; }
        .contact-list > div { display: flex; align-items: flex-start; gap: 0.6rem; font-size: 0.8rem; color: var(--text-body); }
        .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.8s ease, transform 0.8s ease; }
        .reveal.active { opacity: 1; transform: translateY(0); }
        @media (max-width: 1100px) { .hero-content { grid-template-columns: 1fr; } .hero-visual { display: none; } .services-grid { grid-template-columns: repeat(2, 1fr); } .trust-inner { grid-template-columns: repeat(3, 1fr); } .bottom-grid { grid-template-columns: repeat(2, 1fr); } .capabilities-inner { grid-template-columns: 1fr; gap: 3rem; } .mission-section { grid-template-columns: 1fr; } .mission-center { height: 300px; } }
        @media (max-width: 700px) { .services-grid { grid-template-columns: 1fr; } .trust-inner { grid-template-columns: repeat(2, 1fr); } .bottom-grid { grid-template-columns: 1fr; } .stats-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </main>
  );
}