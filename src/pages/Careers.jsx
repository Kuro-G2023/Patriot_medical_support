import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, ArrowRight, Star, Shield, Users, Heart } from 'lucide-react';

const jobs = [
  { tag: 'Clinical', title: 'Emergency Medicine Physician', location: 'Baghdad, Iraq', type: 'Full-time / Deployment', desc: 'Lead emergency medical operations at diplomatic facilities. Requires board certification and austere environment experience.' },
  { tag: 'Clinical', title: 'General Surgeon', location: 'Multiple Locations', type: 'Deployment / Contract', desc: 'Provide surgical support in forward operating environments. 5+ years surgical experience required; military medicine preferred.' },
  { tag: 'Dental', title: 'Emergency Dentist / Oral Surgeon', location: 'Global Operations', type: 'Deployment / Contract', desc: 'Deliver emergency dental and oral surgery services in operational settings. DDS/DMD required with surgical experience.' },
  { tag: 'Logistics', title: 'Medical Logistics Coordinator', location: 'Charlotte, NC / Remote', type: 'Full-time', desc: 'Manage supply chain operations, medical inventory, and pharmaceutical logistics for global deployments.' },
  { tag: 'Operations', title: 'Paramedic — Emergency Response Team', location: 'Multiple Locations', type: 'Full-time / Deployment', desc: 'Join our ERT division responding to mass casualty incidents and emergency medical situations worldwide.' },
  { tag: 'Nursing', title: 'Critical Care Nurse (ICU)', location: 'Global / Deployment', type: 'Deployment / Contract', desc: 'Provide ICU-level nursing care in austere and operational environments. ICU experience and travel required.' },
  { tag: 'Pharmacy', title: 'Clinical Pharmacist', location: 'Global Operations', type: 'Full-time / Deployment', desc: 'Manage pharmacy operations, formulary, and controlled substance compliance at operational medical facilities.' },
  { tag: 'Administrative', title: 'Healthcare Operations Manager', location: 'Charlotte, NC', type: 'Full-time', desc: 'Oversee day-to-day operational healthcare management, staff coordination, and mission planning.' },
];

const benefits = [
  { icon: <Shield size={22} />, title: 'Mission-Driven Work', desc: 'Support those who protect America and allies worldwide.' },
  { icon: <Star size={22} />, title: 'Competitive Compensation', desc: 'Industry-leading pay with deployment bonuses and incentives.' },
  { icon: <Heart size={22} />, title: 'Comprehensive Benefits', desc: 'Medical, dental, vision, and 401(k) for full-time employees.' },
  { icon: <Users size={22} />, title: 'Elite Team', desc: 'Work alongside the best medical and operational professionals.' },
];

export default function Careers() {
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
          <div className="section-label">Join the Team</div>
          <h1 className="page-title">CAREERS</h1>
          <p className="page-subtitle">Make a difference where it matters most. Join a team of elite medical professionals committed to mission-driven healthcare worldwide.</p>
        </div>
      </section>

      <section style={{ background: 'var(--navy)', padding: '4rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div className="section-label" style={{ color: 'var(--gold)' }}>Why E-Medical Support</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,3.5vw,2.5rem)', color: 'var(--white)', letterSpacing: '0.06em' }}>THE PATRIOT ADVANTAGE</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.5rem' }}>
            {benefits.map((b, i) => (
              <div key={i} className="benefit-card reveal">
                <div style={{ color: 'var(--gold)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--off-white)', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ marginBottom: '2.5rem' }}><div className="section-label">Open Positions</div><h2 className="section-heading">CURRENT OPPORTUNITIES</h2></div>
          <div className="careers-grid">
            {jobs.map((j, i) => (
              <div key={i} className="job-card reveal">
                <span className="job-tag">{j.tag}</span>
                <h3>{j.title}</h3>
                <div className="job-meta"><span><MapPin size={12} />{j.location}</span><span><Clock size={12} />{j.type}</span></div>
                <p>{j.desc}</p>
                <Link to="/contact" className="btn-primary" style={{ marginTop: '1.25rem', fontSize: '0.75rem', padding: '0.55rem 1.25rem', display: 'inline-flex' }}>Apply Now <ArrowRight size={13} /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container cta-content">
          <h2>DON'T SEE YOUR ROLE?</h2>
          <p>We're always looking for talented medical professionals. Send us your resume and we'll be in touch.</p>
          <Link to="/contact" className="btn-primary">Submit Your Resume <ArrowRight size={16} /></Link>
        </div>
      </section>

      <style>{`
        .page-hero { position: relative; padding: 6rem 0 4rem; background: var(--navy); overflow: hidden; }
        .page-hero-bg { position: absolute; inset: 0; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%), repeating-linear-gradient(45deg, rgba(201,168,76,0.03) 0, rgba(201,168,76,0.03) 1px, transparent 0, transparent 50%); background-size: auto, 20px 20px; }
        .page-title { font-family: var(--font-display); font-size: clamp(2.5rem, 5vw, 4.5rem); color: var(--white); letter-spacing: 0.06em; margin-bottom: 1rem; }
        .benefit-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(201,168,76,0.15); padding: 2rem; text-align: center; border-top: 3px solid var(--gold); transition: transform 0.3s; }
        .benefit-card:hover { transform: translateY(-5px); background: rgba(255,255,255,0.08); }
        .benefit-card h3 { font-family: var(--font-condensed); font-size: 0.95rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--white); margin-bottom: 0.5rem; }
        .benefit-card p { font-size: 0.82rem; color: rgba(255,255,255,0.55); line-height: 1.6; }
        .careers-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        .job-card { background: var(--white); border: 1px solid rgba(0,0,0,0.08); padding: 2rem; transition: all 0.3s; }
        .job-card:hover { border-color: var(--gold); box-shadow: 0 8px 30px rgba(0,0,0,0.1); transform: translateY(-3px); }
        .job-tag { display: inline-block; background: var(--gold); color: var(--navy); font-family: var(--font-condensed); font-size: 0.65rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; padding: 0.2rem 0.6rem; margin-bottom: 0.75rem; }
        .job-card h3 { font-family: var(--font-condensed); font-size: 1.1rem; font-weight: 700; color: var(--navy); margin-bottom: 0.5rem; }
        .job-meta { display: flex; gap: 1rem; font-size: 0.78rem; color: var(--gray); margin-bottom: 1rem; }
        .about-cta { background: var(--navy-mid); padding: 5rem 0; text-align: center; border-top: 2px solid rgba(201,168,76,0.2); }
        .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.8s ease, transform 0.8s ease; }
        .reveal.active { opacity: 1; transform: translateY(0); }
        @media (max-width: 900px) { .careers-grid { grid-template-columns: 1fr; } }
      `}</style>
    </main>
  );
}