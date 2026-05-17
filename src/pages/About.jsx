import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Star, Users, Globe, Quote, CheckCircle, ArrowRight } from 'lucide-react';

export default function About() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => e.isIntersecting && e.target.classList.add('active'));
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const disciplines = [
    'Emergency Medicine', 'Trauma & Surgical Support', 'Emergency & Surgical Dentistry',
    'Critical Care & ICU Operations', 'Nursing & Advanced Clinical Support', 'Paramedicine & Emergency Response',
    'Medical Logistics & Supply Chain', 'Pharmacy & Vaccine Management', 'Radiology & Diagnostic Support',
    'Occupational & Employee Health', 'Deployment Operations & Coordination', 'Security & Emergency Response Integration'
  ];

  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="section-label">Who We Are</div>
          <h1 className="page-title">ABOUT PATRIOT MEDICAL SUPPORT</h1>
          <p className="page-subtitle">Mission-ready healthcare built on trust, expertise, and the unwavering commitment to protect those who serve in high-risk environments worldwide.</p>
        </div>
      </section>

      {/* Founder Section – exact bio from client */}
      <section className="about-founder">
        <div className="container">
          <div className="founder-grid">
            <div className="founder-img reveal">
              {/* Replace with actual Dr. Shujairi photo if available */}
              <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&q=80" alt="Dr. Ahmed K. Shujairi" />
              <div className="founder-credentials">
                <div className="cred-item"><span className="cred-label">Degree</span> Doctor of Dental Surgery, DDS</div>
                <div className="cred-item"><span className="cred-label">Training</span> Oral & Maxillofacial Surgery, Europe</div>
                <div className="cred-item"><span className="cred-label">Experience</span> Baghdad, Iraq — U.S. Diplomatic Missions</div>
                <div className="cred-item"><span className="cred-label">Education</span> UNC Adams School of Dentistry</div>
              </div>
            </div>
            <div className="reveal">
              <div className="section-eyebrow" style={{ justifyContent: 'flex-start' }}>Executive Leadership</div>
              <h2 className="founder-name">DR. AHMED K. SHUJAIRI, DDS</h2>
              <div className="founder-role">Founder & Chief Medical Officer</div>
              <div className="founder-bio">
                <p>Dr. Ahmed K. Shujairi is the Founder and Chief Medical Officer of Patriot Medical Support, a mission-focused healthcare organization established to provide emergency medical support, operational healthcare services, emergency dentistry, surgical support, medical logistics, and deployment-ready healthcare solutions for diplomatic missions, government operations, and high-risk environments worldwide.</p>
                <p>With a professional background that combines emergency and surgical dentistry, operational healthcare support, austere environment medicine, and leadership experience in complex international settings, Dr. Shujairi created Patriot Medical Support with the vision of building a highly professional medical organization capable of supporting personnel in environments where rapid response, clinical excellence, operational readiness, and trust are essential.</p>
                <p>Dr. Shujairi earned his Doctor of Dental Surgery degree from UNC Adams School of Dentistry and completed advanced training and education in Oral & Maxillofacial Surgery in Europe. Throughout his career, he has worked in private clinical practice, surgical education, emergency patient care, and operational healthcare environments supporting multinational personnel and mission-critical operations.</p>
                <p><strong>How Patriot Medical Support Was Founded</strong><br />The inspiration behind Patriot Medical Support was developed through firsthand operational experience working in demanding healthcare environments where access to reliable emergency healthcare, rapid surgical support, organized logistics, and mission-ready medical infrastructure directly impacted operational continuity and personnel safety.</p>
                <p>During operational support environments associated with United States diplomatic missions in Baghdad, Iraq, Dr. Shujairi observed the increasing need for highly adaptable healthcare teams capable of operating efficiently in austere and high-demand environments while maintaining professional medical standards comparable to major United States healthcare systems.</p>
                <p>Patriot Medical Support was founded on the principle that operational success begins with protecting people. The company was designed to operate with professionalism, integrity, rapid response capability, clinical excellence, and mission-focused healthcare delivery at every level of operations.</p>
              </div>
              <div className="founder-quote">
                <Quote size={28} className="quote-icon" />
                <blockquote>"Patriot Medical Support was founded on the belief that mission success begins with protecting people. Our responsibility is to provide reliable, professional, and mission-ready healthcare support wherever it is needed."</blockquote>
                <cite>— Dr. Ahmed K. Shujairi, DDS, Founder & Chief Medical Officer</cite>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Philosophy – using team.jpg */}
      <section className="team-philosophy">
        <div className="container">
          <div className="team-grid">
            <div className="reveal">
              <div className="section-eyebrow" style={{ justifyContent: 'flex-start' }}>Our People</div>
              <h2 className="section-title" style={{ textAlign: 'left' }}>MULTIDISCIPLINARY TEAM PHILOSOPHY</h2>
              <p style={{ marginBottom: '1.5rem', lineHeight: 1.8 }}>At the center of Patriot Medical Support is its multidisciplinary team philosophy. Dr. Shujairi believes that operational healthcare success is built not only on individual clinical expertise, but on the professionalism, coordination, and dedication of the entire medical and operational team.</p>
              <p style={{ marginBottom: '1.5rem', lineHeight: 1.8 }}>Patriot Medical Support was intentionally developed to bring together highly trained medical professionals, logistics specialists, operational personnel, emergency responders, and support staff capable of functioning efficiently in complex operational environments.</p>
              <div className="disciplines-grid">
                {disciplines.map(d => <div key={d} className="discipline-tag"><CheckCircle size={12} /> {d}</div>)}
              </div>
            </div>
            <div className="reveal team-img">
              <img src="/images/team.jpg" alt="Patriot Medical Support Team" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">What We Stand For</div>
            <h2 className="section-title">THE PATRIOT COMMITMENT</h2>
          </div>
          <div className="values-grid">
            {[
              { icon: <Shield size={28} />, title: 'Honor', desc: 'We uphold the highest standards of integrity in every action we take.' },
              { icon: <Star size={28} />, title: 'Excellence', desc: 'Clinical and operational excellence is our baseline, not our ceiling.' },
              { icon: <Users size={28} />, title: 'Service', desc: 'We exist to serve — our patients, our partners, and our mission.' },
              { icon: <Globe size={28} />, title: 'Integrity', desc: 'Trust is earned through consistent, transparent, ethical conduct.' }
            ].map((v, i) => (
              <div key={i} className="value-card reveal">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container cta-content">
          <h2>READY TO WORK WITH US?</h2>
          <p>Contact our operations team to discuss your medical support needs.</p>
          <div className="cta-btns">
            <Link to="/contact" className="btn-primary">GET IN TOUCH <ArrowRight size={15} /></Link>
            <Link to="/services" className="btn-outline-white">OUR SERVICES <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <style>{`
        .page-hero { background: var(--navy); padding: 5rem 0; text-align: center; }
        .page-hero-content .section-label { color: var(--gold); font-family: var(--font-heading); font-size: 0.8rem; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 1rem; }
        .page-title { font-family: var(--font-heading); font-size: clamp(2.5rem, 5vw, 4rem); color: var(--white); letter-spacing: 0.06em; }
        .page-subtitle { color: rgba(255,255,255,0.7); max-width: 700px; margin: 1rem auto 0; }
        .about-founder { padding: 5rem 0; background: var(--white); }
        .founder-grid { display: grid; grid-template-columns: 1fr 1.6fr; gap: 4rem; align-items: start; }
        .founder-img img { width: 100%; border-radius: 4px; }
        .founder-credentials { margin-top: 1.5rem; background: var(--off-white); padding: 1.5rem; }
        .cred-item { font-size: 0.85rem; padding: 0.4rem 0; border-bottom: 1px solid rgba(0,0,0,0.05); }
        .cred-label { font-weight: 700; color: var(--gold); display: inline-block; width: 80px; }
        .founder-name { font-family: var(--font-heading); font-size: 2rem; color: var(--navy); margin-top: 0.5rem; }
        .founder-role { font-family: var(--font-heading); color: var(--gold); margin-bottom: 1rem; font-size: 1rem; }
        .founder-bio p { margin-bottom: 1rem; line-height: 1.7; color: var(--text-dark); }
        .founder-quote { background: var(--navy); padding: 2rem; margin-top: 2rem; border-left: 3px solid var(--gold); }
        .quote-icon { color: var(--gold); margin-bottom: 0.5rem; }
        .founder-quote blockquote { color: rgba(255,255,255,0.8); font-style: italic; margin-bottom: 0.5rem; }
        .founder-quote cite { color: var(--gold); font-size: 0.85rem; }
        .team-philosophy { padding: 5rem 0; background: var(--off-white); }
        .team-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: center; }
        .disciplines-grid { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; }
        .discipline-tag { display: flex; align-items: center; gap: 0.4rem; background: var(--white); border: 1px solid rgba(201,168,76,0.2); padding: 0.4rem 0.8rem; font-family: var(--font-heading); font-size: 0.7rem; font-weight: 600; text-transform: uppercase; color: var(--navy); }
        .team-img img { width: 100%; border-radius: 4px; }
        .values-section { background: var(--white); padding: 5rem 0; }
        .values-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
        .value-card { background: var(--off-white); padding: 2rem; text-align: center; border-top: 3px solid var(--gold); }
        .value-icon { color: var(--gold); margin-bottom: 1rem; }
        .value-card h3 { font-family: var(--font-heading); margin-bottom: 0.5rem; }
        .about-cta { background: var(--navy-mid); padding: 4rem 0; text-align: center; }
        .cta-content h2 { font-family: var(--font-heading); color: var(--white); margin-bottom: 1rem; }
        .cta-content p { color: rgba(255,255,255,0.7); margin-bottom: 2rem; }
        .btn-outline-white { background: transparent; border: 1px solid var(--white); color: var(--white); padding: 0.8rem 1.8rem; font-family: var(--font-heading); font-size: 0.8rem; font-weight: 600; text-transform: uppercase; text-decoration: none; display: inline-flex; align-items: center; gap: 0.5rem; transition: all 0.2s; }
        .btn-outline-white:hover { background: var(--white); color: var(--navy); }
        .cta-btns { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
        @media (max-width: 900px) {
          .founder-grid { grid-template-columns: 1fr; }
          .team-grid { grid-template-columns: 1fr; }
          .values-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .values-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}