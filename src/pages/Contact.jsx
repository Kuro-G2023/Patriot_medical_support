import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Shield, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', org: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => { e.preventDefault(); setSubmitted(true); };
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => e.isIntersecting && e.target.classList.add('active'));
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <section className="page-hero"><div className="container page-hero-content"><div className="section-label">Reach Us</div><h1 className="page-title">CONTACT US</h1><p className="page-subtitle">Our operations team is standing by 24/7 to support your medical readiness needs.</p></div></section>
      <section className="contact-page"><div className="container contact-grid"><div className="contact-info reveal"><h2>GET IN TOUCH</h2><p style={{ marginBottom: '2rem', color: 'var(--mid-gray)' }}>Whether you need emergency medical support, want to discuss a contract, or are exploring career opportunities — our team is ready to help.</p><div className="contact-info-item"><Phone size={20} /><div><h4>24/7 Operations Center</h4><p><a href="tel:+17043907380">+1 (704) 390-7380</a><br />Always available. Always ready.</p></div></div><div className="contact-info-item"><Mail size={20} /><div><h4>Email Operations</h4><p><a href="mailto:operations@patriotmedsupport.com">operations@patriotmedsupport.com</a><br />Response within 2 hours</p></div></div><div className="contact-info-item"><MapPin size={20} /><div><h4>Headquarters</h4><p>210 East Trade Street, Suite 2300<br />Charlotte, NC 28202, USA</p></div></div><div className="contact-info-item"><Clock size={20} /><div><h4>Hours of Operation</h4><p>Operations Center: 24/7/365<br />Administrative: Mon–Fri, 8am–6pm EST</p></div></div><div style={{ marginTop: '2rem', background: 'var(--navy)', padding: '2rem', borderLeft: '3px solid var(--gold)' }}><div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}><Shield size={20} style={{ color: 'var(--gold)' }} /><span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--gold)' }}>Certifications & Compliance</span></div>{['HIPAA Compliant', 'DEA Compliant', 'OSHA Compliant', 'Joint Commission Standards'].map(c => (<div key={c} style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)', padding: '0.3rem 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>✓ {c}</div>))}</div></div>
        <div className="contact-form reveal">{submitted ? (<div style={{ textAlign: 'center', padding: '4rem 2rem' }}><div style={{ width: 64, height: 64, background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '2rem', borderRadius: '50%' }}>✓</div><h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: 'var(--navy)' }}>MESSAGE RECEIVED</h2><p>Thank you for contacting Patriot Medical Support. Our operations team will respond within 2 hours. For urgent matters, call +1 (704) 390-7380.</p></div>) : (<><h2>REQUEST SUPPORT</h2><form onSubmit={handleSubmit}><div className="form-row"><div className="form-group"><label>Full Name *</label><input name="name" value={form.name} onChange={handleChange} required /></div><div className="form-group"><label>Email Address *</label><input name="email" type="email" value={form.email} onChange={handleChange} required /></div></div><div className="form-row"><div className="form-group"><label>Organization</label><input name="org" value={form.org} onChange={handleChange} /></div><div className="form-group"><label>Phone Number</label><input name="phone" value={form.phone} onChange={handleChange} /></div></div><div className="form-group"><label>Service Required</label><select name="service" value={form.service} onChange={handleChange}><option value="">— Select a Service —</option><option>Emergency Medical Support</option><option>Surgical & Trauma Support</option><option>Dental & Oral Surgery</option><option>Expeditionary & Austere Medicine</option><option>Diplomatic Mission Medical Support</option><option>Medical Logistics & Pharmacy</option><option>Occupational & Employee Health</option><option>Emergency Response Teams</option><option>Career / Employment Inquiry</option></select></div><div className="form-group"><label>Message / Mission Details *</label><textarea name="message" value={form.message} onChange={handleChange} rows={4} required /></div><button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Submit Request <ArrowRight size={16} /></button><p style={{ fontSize: '0.72rem', color: 'var(--mid-gray)', textAlign: 'center', marginTop: '1rem' }}>All submissions are handled with strict confidentiality. HIPAA compliant.</p></form></>)}</div></div></section>
      <style>{`
        .contact-page { padding: 5rem 0; background: var(--off-white); }
        .contact-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 4rem; }
        .contact-info h2 { font-family: var(--font-heading); font-size: 2rem; color: var(--navy); margin-bottom: 1.5rem; }
        .contact-info-item { display: flex; gap: 1rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid rgba(0,0,0,0.06); }
        .contact-info-item svg { color: var(--gold); }
        .contact-info-item h4 { font-family: var(--font-heading); font-size: 0.8rem; letter-spacing: 0.12em; color: var(--navy); margin-bottom: 0.25rem; }
        .contact-form { background: var(--white); border: 1px solid rgba(0,0,0,0.06); border-top: 3px solid var(--gold); padding: 3rem; }
        .contact-form h2 { font-family: var(--font-heading); font-size: 1.3rem; letter-spacing: 0.1em; margin-bottom: 2rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin-bottom: 1.25rem; }
        .form-group { display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1.25rem; }
        .form-group label { font-family: var(--font-heading); font-size: 0.75rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--navy); }
        .form-group input, .form-group select, .form-group textarea { background: var(--off-white); border: 1px solid rgba(0,0,0,0.1); padding: 0.85rem 1rem; font-family: var(--font-body); font-size: 0.9rem; width: 100%; }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: var(--gold); outline: none; }
        @media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr; } .form-row { grid-template-columns: 1fr; } }
      `}</style>
    </main>
  );
}