import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Shield, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', org: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => { e.preventDefault(); setSubmitted(true); };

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
          <div className="section-label">Reach Us</div>
          <h1 className="page-title">CONTACT US</h1>
          <p className="page-subtitle">Our operations team is standing by 24/7 to support your medical readiness needs.</p>
        </div>
      </section>

      <section className="contact-page">
        <div className="container contact-grid">
          <div className="contact-info reveal">
            <h2>GET IN TOUCH</h2>
            <p style={{ color: 'var(--gray)', marginBottom: '2rem', fontSize: '0.9rem', lineHeight: 1.7 }}>Whether you need emergency medical support, want to discuss a contract, or are exploring career opportunities — our team is ready to help.</p>
            <div className="contact-info-item"><Phone size={20} /><div><h4>24/7 Operations Center</h4><p><a href="tel:+17043907380" style={{ color: 'var(--navy-light)' }}>+1 (704) 390-7380</a><br />Always available. Always ready.</p></div></div>
            <div className="contact-info-item"><Mail size={20} /><div><h4>Email Operations</h4><p><a href="mailto:operations@emedicalsupport.com" style={{ color: 'var(--navy-light)' }}>operations@emedicalsupport.com</a><br />Response within 2 hours</p></div></div>
            <div className="contact-info-item"><MapPin size={20} /><div><h4>Headquarters</h4><p>210 East Trade Street, Suite 2300<br />Charlotte, NC 28202, USA</p></div></div>
            <div className="contact-info-item"><Clock size={20} /><div><h4>Hours of Operation</h4><p>Operations Center: 24/7/365<br />Administrative: Mon–Fri, 8am–6pm EST</p></div></div>
            <div style={{ marginTop: '2rem', background: 'var(--navy)', padding: '2rem', borderLeft: '3px solid var(--gold)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}><Shield size={20} style={{ color: 'var(--gold)' }} /><span style={{ fontFamily: 'var(--font-condensed)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>Certifications & Compliance</span></div>
              {['HIPAA Compliant', 'DEA Compliant', 'OSHA Compliant', 'Joint Commission Standards'].map(c => (<div key={c} style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)', padding: '0.3rem 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>✓ {c}</div>))}
            </div>
          </div>

          <div className="contact-form reveal">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <div style={{ width: 64, height: 64, background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '2rem', borderRadius: '50%' }}>✓</div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--navy)', letterSpacing: '0.06em', marginBottom: '1rem' }}>MESSAGE RECEIVED</h2>
                <p style={{ color: 'var(--gray)', lineHeight: 1.7 }}>Thank you for contacting E-Medical Support. Our operations team will respond within 2 hours. For urgent matters, please call our 24/7 Operations Center at +1 (704) 390-7380.</p>
              </div>
            ) : (
              <>
                <h2>REQUEST SUPPORT</h2>
                <form onSubmit={handleSubmit}>
                  <div className="form-row"><div className="form-group"><label>Full Name *</label><input name="name" value={form.name} onChange={handleChange} placeholder="Dr. John Smith" required /></div><div className="form-group"><label>Email Address *</label><input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@organization.gov" required /></div></div>
                  <div className="form-row"><div className="form-group"><label>Organization</label><input name="org" value={form.org} onChange={handleChange} placeholder="Department / Agency / Company" /></div><div className="form-group"><label>Phone Number</label><input name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (000) 000-0000" /></div></div>
                  <div className="form-group"><label>Service Required</label><select name="service" value={form.service} onChange={handleChange}><option value="">— Select a Service —</option><option>Emergency Medical Support</option><option>Surgical & Trauma Support</option><option>Dental & Oral Surgery</option><option>Expeditionary & Austere Medicine</option><option>Diplomatic Mission Medical Support</option><option>Medical Logistics & Pharmacy</option><option>Occupational & Employee Health</option><option>Emergency Response Teams</option><option>Career / Employment Inquiry</option><option>General Inquiry</option></select></div>
                  <div className="form-group"><label>Message / Mission Details *</label><textarea name="message" value={form.message} onChange={handleChange} placeholder="Please describe your medical support needs, location, timeline, and any operational details..." required /></div>
                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.9rem', padding: '1rem' }}>Submit Request <ArrowRight size={16} /></button>
                  <p style={{ fontSize: '0.72rem', color: 'var(--gray)', textAlign: 'center', marginTop: '1rem' }}>All submissions are handled with strict confidentiality. HIPAA compliant.</p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <style>{`
        .page-hero { position: relative; padding: 6rem 0 4rem; background: var(--navy); overflow: hidden; }
        .page-hero-bg { position: absolute; inset: 0; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%), repeating-linear-gradient(45deg, rgba(201,168,76,0.03) 0, rgba(201,168,76,0.03) 1px, transparent 0, transparent 50%); background-size: auto, 20px 20px; }
        .page-title { font-family: var(--font-display); font-size: clamp(2.5rem, 5vw, 4.5rem); color: var(--white); letter-spacing: 0.06em; margin-bottom: 1rem; }
        .contact-page { padding: 5rem 0; background: var(--off-white); }
        .contact-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 4rem; }
        .contact-info h2 { font-family: var(--font-display); font-size: 2rem; color: var(--navy); letter-spacing: 0.06em; margin-bottom: 1.5rem; }
        .contact-info-item { display: flex; align-items: flex-start; gap: 1rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid rgba(0,0,0,0.06); }
        .contact-info-item svg { color: var(--gold); flex-shrink: 0; margin-top: 2px; }
        .contact-info-item h4 { font-family: var(--font-condensed); font-size: 0.8rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--navy); margin-bottom: 0.25rem; }
        .contact-form { background: var(--white); border: 1px solid rgba(0,0,0,0.06); border-top: 3px solid var(--gold); padding: 3rem; }
        .contact-form h2 { font-family: var(--font-condensed); font-size: 1.3rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--navy); margin-bottom: 2rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin-bottom: 1.25rem; }
        .form-group { display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1.25rem; }
        .form-group label { font-family: var(--font-condensed); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--navy); }
        .form-group input, .form-group select, .form-group textarea { background: var(--off-white); border: 1px solid rgba(0,0,0,0.1); padding: 0.85rem 1rem; font-family: var(--font-body); font-size: 0.9rem; color: var(--text-dark); outline: none; transition: border-color 0.2s; width: 100%; }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: var(--gold); }
        .form-group textarea { resize: vertical; min-height: 130px; }
        .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.8s ease, transform 0.8s ease; }
        .reveal.active { opacity: 1; transform: translateY(0); }
        @media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr; } .form-row { grid-template-columns: 1fr; } }
      `}</style>
    </main>
  );
}