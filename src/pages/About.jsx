import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Star, Users, Globe, ArrowRight, CheckCircle, Quote } from 'lucide-react';

const values = [
  { icon: <Shield size={24} />, title: 'Honor', desc: 'We uphold the highest standards of integrity in every action.' },
  { icon: <Star size={24} />, title: 'Excellence', desc: 'Clinical and operational excellence is our baseline, not our ceiling.' },
  { icon: <Users size={24} />, title: 'Service', desc: 'We exist to serve — our patients, our partners, our mission.' },
  { icon: <Globe size={24} />, title: 'Integrity', desc: 'Trust is earned through consistent, transparent, ethical conduct.' },
];

const timeline = [
  { year: '2015', event: 'Founded with a vision to bridge military-grade medical readiness with civilian operations.' },
  { year: '2017', event: 'First diplomatic mission medical contract awarded — supporting U.S. Embassy personnel.' },
  { year: '2019', event: 'Expanded to 50+ countries; established 24/7 Operations Center.' },
  { year: '2021', event: 'Launched Emergency Response Team (ERT) division for mass casualty incidents.' },
  { year: '2023', event: 'Reached 500+ medical professionals and 100+ countries supported.' },
  { year: '2024', event: 'Launched advanced pharmacy logistics and cold-chain medical management systems.' },
];

export default function About() {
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
          <div className="section-label">Who We Are</div>
          <h1 className="page-title">ABOUT E-MEDICAL SUPPORT</h1>
          <p className="page-subtitle">Mission-ready healthcare built on trust, expertise, and the unwavering commitment to protect those who serve.</p>
        </div>
      </section>

      <section className="about-founder">
        <div className="container founder-grid">
          <div className="founder-img-wrap reveal">
            <div className="founder-img">
              <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&q=80" alt="Dr. Ahmed K. Shujairi" />
              <div className="founder-img-border" />
            </div>
            <div className="founder-credentials">
              <div className="credential-item"><span className="cred-label">Degree</span><span>Doctor of Dental Surgery, DDS</span></div>
              <div className="credential-item"><span className="cred-label">Training</span><span>Oral & Maxillofacial Surgery, Europe</span></div>
              <div className="credential-item"><span className="cred-label">Experience</span><span>Baghdad, Iraq — U.S. Diplomatic Missions</span></div>
            </div>
          </div>
          <div className="founder-text reveal">
            <div className="section-label">Leadership</div>
            <h2 className="section-heading">DR. AHMED K. SHUJAIRI, DDS</h2>
            <p className="founder-role">Founder & Chief Medical Officer</p>
            <p>Dr. Ahmed K. Shujairi is the Founder and Chief Medical Officer of E-Medical Support, a mission-focused healthcare organization providing emergency medical support, operational healthcare, emergency dentistry, surgical support, medical logistics, and deployment-ready healthcare solutions for diplomatic missions, government operations, and high-risk environments worldwide.</p>
            <br />
            <p>With a professional background combining emergency and surgical dentistry, operational healthcare support, austere environment medicine, and leadership in complex international settings, Dr. Shujairi created E-Medical Support with the vision of building a highly professional medical organization capable of supporting personnel where rapid response, clinical excellence, and operational readiness are essential.</p>
            <br />
            <p>Dr. Shujairi earned his Doctor of Dental Surgery degree from UNC Adams School of Dentistry and completed advanced training in Oral & Maxillofacial Surgery in Europe. His firsthand experience supporting United States diplomatic missions in Baghdad, Iraq, revealed the critical need for adaptable, professional healthcare teams in austere environments.</p>
            <div className="founder-quote">
              <Quote size={32} className="quote-icon" />
              <blockquote>"E-Medical Support was founded on the belief that mission success begins with protecting people. Our responsibility is to provide reliable, professional, and mission-ready healthcare support wherever it is needed."</blockquote>
              <cite>— Dr. Ahmed K. Shujairi, DDS, Founder & CMO</cite>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <div className="section-label" style={{ textAlign: 'center', color: 'var(--gold)' }}>What We Stand For</div>
          <h2 className="section-title-dark center">THE PATRIOT COMMITMENT</h2>
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-card reveal">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="timeline-section">
        <div className="container">
          <div className="section-label" style={{ color: 'var(--gold)' }}>Our Journey</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--white)', letterSpacing: '0.06em', marginBottom: '3rem' }}>COMPANY HISTORY</h2>
          <div className="timeline">
            {timeline.map((t, i) => (
              <div key={i} className="timeline-item reveal">
                <div className="timeline-year">{t.year}</div>
                <div className="timeline-line"><div className="timeline-dot" /></div>
                <div className="timeline-event">{t.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="container team-grid">
          <div className="team-img reveal">
            <img src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=700&q=80" alt="Medical team" />
          </div>
          <div className="team-text reveal">
            <div className="section-label">Our People</div>
            <h2 className="section-heading">MULTIDISCIPLINARY TEAM PHILOSOPHY</h2>
            <p>Operational healthcare success is built not only on individual clinical expertise, but on the professionalism, coordination, and dedication of the entire team. E-Medical Support brings together highly trained professionals capable of functioning efficiently in complex operational environments.</p>
            <br />
            <div className="team-disciplines">
              {['Emergency Medicine', 'Trauma & Surgical Support', 'Emergency & Surgical Dentistry', 'Critical Care & ICU Operations', 'Nursing & Advanced Clinical Support', 'Paramedicine & Emergency Response', 'Medical Logistics & Supply Chain', 'Pharmacy & Vaccine Management', 'Radiology & Diagnostic Support', 'Occupational & Employee Health', 'Deployment Operations & Coordination', 'Security & Emergency Response Integration'].map(d => (
                <div key={d} className="discipline-tag"><CheckCircle size={13} />{d}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container cta-content">
          <h2>READY TO WORK WITH US?</h2>
          <p>Contact our operations team to discuss your medical support needs.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary">Get In Touch <ArrowRight size={16} /></Link>
            <Link to="/services" className="btn-outline">Our Services <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <style>{`
        .page-hero { position: relative; padding: 6rem 0 4rem; background: var(--navy); overflow: hidden; }
        .page-hero-bg { position: absolute; inset: 0; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%), repeating-linear-gradient(45deg, rgba(201,168,76,0.03) 0, rgba(201,168,76,0.03) 1px, transparent 0, transparent 50%); background-size: auto, 20px 20px; }
        .page-hero::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, transparent, var(--gold), transparent); }
        .page-hero-content { position: relative; z-index: 1; }
        .page-title { font-family: var(--font-display); font-size: clamp(2.5rem, 5vw, 4.5rem); color: var(--white); letter-spacing: 0.06em; margin-bottom: 1rem; }
        .page-subtitle { color: rgba(255,255,255,0.6); font-size: 1rem; max-width: 600px; line-height: 1.7; }
        .section-heading { font-family: var(--font-display); font-size: clamp(1.8rem, 3vw, 2.5rem); color: var(--navy); letter-spacing: 0.06em; margin-bottom: 1.5rem; }
        .section-title-dark { font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3rem); color: var(--navy); letter-spacing: 0.06em; margin-bottom: 3rem; text-align: center; }
        .center { text-align: center; }
        .about-founder { padding: 6rem 0; background: var(--white); }
        .founder-grid { display: grid; grid-template-columns: 1fr 1.6fr; gap: 5rem; align-items: start; }
        .founder-img-wrap { position: sticky; top: 100px; }
        .founder-img { position: relative; margin-bottom: 2rem; }
        .founder-img img { width: 100%; aspect-ratio: 3/4; object-fit: cover; filter: grayscale(15%); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%); }
        .founder-img-border { position: absolute; inset: -8px; border: 2px solid var(--gold); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%); pointer-events: none; opacity: 0.4; top: 8px; left: 8px; }
        .founder-credentials { display: flex; flex-direction: column; gap: 0.75rem; }
        .credential-item { display: flex; flex-direction: column; gap: 0.15rem; padding: 0.75rem 1rem; background: var(--off-white); border-left: 3px solid var(--gold); font-size: 0.82rem; }
        .cred-label { font-family: var(--font-condensed); font-size: 0.68rem; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: var(--gold); }
        .founder-role { font-family: var(--font-condensed); font-size: 0.9rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold); margin-bottom: 1.5rem; }
        .founder-text p { font-size: 0.95rem; line-height: 1.8; color: var(--text-body); }
        .founder-quote { margin-top: 2.5rem; padding: 2rem; background: var(--navy); position: relative; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%); }
        .quote-icon { color: var(--gold); margin-bottom: 1rem; }
        .founder-quote blockquote { font-style: italic; color: rgba(255,255,255,0.8); line-height: 1.7; font-size: 0.95rem; margin-bottom: 1rem; }
        .founder-quote cite { font-family: var(--font-condensed); font-size: 0.78rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold); }
        .values-section { padding: 5rem 0; background: var(--off-white); }
        .values-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
        .value-card { background: var(--white); border: 1px solid rgba(0,0,0,0.06); border-top: 3px solid var(--gold); padding: 2.5rem 2rem; text-align: center; transition: transform 0.3s, box-shadow 0.3s; }
        .value-card:hover { transform: translateY(-5px); box-shadow: 0 15px 40px rgba(0,0,0,0.1); }
        .value-icon { width: 60px; height: 60px; background: var(--navy); color: var(--gold); display: flex; align-items: center; justify-content: center; margin: 0 auto 1.25rem; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%); }
        .value-card h3 { font-family: var(--font-display); font-size: 1.5rem; color: var(--navy); letter-spacing: 0.06em; margin-bottom: 0.75rem; }
        .value-card p { font-size: 0.85rem; color: var(--gray); line-height: 1.6; }
        .timeline-section { padding: 5rem 0; background: var(--navy); }
        .timeline { display: flex; flex-direction: column; gap: 0; }
        .timeline-item { display: grid; grid-template-columns: 100px 40px 1fr; gap: 1.5rem; align-items: start; padding-bottom: 2.5rem; }
        .timeline-year { font-family: var(--font-display); font-size: 1.8rem; color: var(--gold); letter-spacing: 0.06em; text-align: right; padding-top: 2px; }
        .timeline-line { display: flex; flex-direction: column; align-items: center; position: relative; }
        .timeline-dot { width: 14px; height: 14px; background: var(--gold); border: 3px solid var(--navy); box-shadow: 0 0 0 2px var(--gold); flex-shrink: 0; margin-top: 6px; }
        .timeline-line::after { content: ''; position: absolute; top: 20px; bottom: -2.5rem; width: 1px; background: rgba(201,168,76,0.2); }
        .timeline-item:last-child .timeline-line::after { display: none; }
        .timeline-event { font-size: 0.95rem; color: rgba(255,255,255,0.7); line-height: 1.7; padding-top: 4px; }
        .team-section { padding: 6rem 0; background: var(--white); }
        .team-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 5rem; align-items: center; }
        .team-img { overflow: hidden; border: 2px solid rgba(201,168,76,0.2); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%); }
        .team-img img { width: 100%; height: 500px; object-fit: cover; transition: transform 0.5s; }
        .team-img:hover img { transform: scale(1.04); }
        .team-disciplines { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .discipline-tag { display: flex; align-items: center; gap: 0.4rem; background: var(--off-white); border: 1px solid rgba(201,168,76,0.2); font-family: var(--font-condensed); font-size: 0.72rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--navy); padding: 0.35rem 0.7rem; }
        .discipline-tag svg { color: var(--gold); }
        .about-cta { background: var(--navy-mid); padding: 5rem 0; text-align: center; border-top: 2px solid rgba(201,168,76,0.2); }
        .cta-content h2 { font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3rem); color: var(--white); letter-spacing: 0.06em; margin-bottom: 1rem; }
        .cta-content p { color: rgba(255,255,255,0.6); margin-bottom: 2.5rem; font-size: 1rem; }
        .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.8s ease, transform 0.8s ease; }
        .reveal.active { opacity: 1; transform: translateY(0); }
        @media (max-width: 900px) { .founder-grid, .team-grid { grid-template-columns: 1fr; } .values-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px) { .values-grid { grid-template-columns: 1fr; } }
      `}</style>
    </main>
  );
}