import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Shield, ArrowRight, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    phone: '',
    service: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setTimeout(() => {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    }, 500);
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => e.isIntersecting && e.target.classList.add('active'));
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="section-label">Reach Us</div>
          <h1 className="page-title">CONTACT US</h1>
          <p className="page-subtitle">Our operations team is standing by 24/7 to support your medical readiness needs.</p>
          <div style={{ marginTop: '2rem' }}>
            <img src="/images/contact-us.jpg" alt="Contact Patriot Medical Support" style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', border: '1px solid rgba(201,168,76,0.3)' }} />
          </div>
        </div>
      </section>

      <section className="contact-page">
        <div className="container contact-grid">
          <div className="contact-info reveal">
            <h2>GET IN TOUCH</h2>
            <p style={{ marginBottom: '2rem', color: 'var(--mid-gray)' }}>Whether you need emergency medical support, want to discuss a contract, or are exploring career opportunities — our team is ready to help.</p>
            <div className="contact-info-item"><Phone size={20} /><div><h4>24/7 Operations Center</h4><p><a href="tel:+17043907380">+1 (704) 390-7380</a><br />Always available. Always ready.</p></div></div>
            <div className="contact-info-item"><Mail size={20} /><div><h4>Email Operations</h4><p><a href="mailto:operations@patriotmedsupport.com">operations@patriotmedsupport.com</a><br />Response within 2 hours</p></div></div>
            <div className="contact-info-item"><MapPin size={20} /><div><h4>Headquarters</h4><p>210 East Trade Street, Suite 2300<br />Charlotte, NC 28202, USA</p></div></div>
            <div className="contact-info-item"><Clock size={20} /><div><h4>Hours of Operation</h4><p>Operations Center: 24/7/365<br />Administrative: Mon–Fri, 8am–6pm EST</p></div></div>
            <div style={{ marginTop: '2rem', background: 'var(--navy)', padding: '2rem', borderLeft: '3px solid var(--gold)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}><Shield size={20} style={{ color: 'var(--gold)' }} /><span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--gold)' }}>Certifications & Compliance</span></div>
              {['HIPAA Compliant', 'DEA Compliant', 'OSHA Compliant', 'Joint Commission Standards'].map(c => (<div key={c} style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)', padding: '0.3rem 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>✓ {c}</div>))}
            </div>
          </div>

          <div className="contact-form reveal">
            {submitted ? (
              <div className="success-message">
                <CheckCircle size={48} style={{ color: 'var(--gold)', marginBottom: '1rem' }} />
                <h2>MESSAGE RECEIVED</h2>
                <p>Thank you for contacting Patriot Medical Support. Our operations team will respond within 2 hours. For urgent matters, call <a href="tel:+17043907380">+1 (704) 390-7380</a>.</p>
              </div>
            ) : (
              <>
                <h2>REQUEST SUPPORT</h2>
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input name="name" value={formData.name} onChange={handleChange} placeholder="John Smith" />
                      {errors.name && <span className="error">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@agency.gov" />
                      {errors.email && <span className="error">{errors.email}</span>}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Organization / Agency</label>
                      <input name="organization" value={formData.organization} onChange={handleChange} placeholder="U.S. Department of State" />
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (000) 000-0000" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Service Required</label>
                    <select name="service" value={formData.service} onChange={handleChange}>
                      <option value="">— Select a Service —</option>
                      <option>Emergency Medical Support</option>
                      <option>Surgical & Trauma Support</option>
                      <option>Dental & Oral Surgery</option>
                      <option>Expeditionary & Austere Medicine</option>
                      <option>Diplomatic Mission Medical Support</option>
                      <option>Medical Logistics & Pharmacy</option>
                      <option>Occupational & Employee Health</option>
                      <option>Emergency Response Teams</option>
                      <option>Career / Employment Inquiry</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Message / Mission Details *</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} rows={4} placeholder="Describe your medical support needs, location, timeline, and any operational details..." />
                    {errors.message && <span className="error">{errors.message}</span>}
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Submit Request <ArrowRight size={16} /></button>
                  <p style={{ fontSize: '0.72rem', color: 'var(--mid-gray)', textAlign: 'center', marginTop: '1rem' }}>All submissions are handled with strict confidentiality. HIPAA compliant.</p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <style>{`
        .contact-page { padding: 5rem 0; background: var(--off-white); }
        .contact-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 4rem; }
        .contact-info h2 { font-family: var(--font-heading); font-size: 2rem; color: var(--navy); margin-bottom: 1.5rem; }
        .contact-info-item { display: flex; gap: 1rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid rgba(0,0,0,0.06); }
        .contact-info-item svg { color: var(--gold); }
        .contact-info-item h4 { font-family: var(--font-heading); font-size: 0.8rem; letter-spacing: 0.12em; color: var(--navy); margin-bottom: 0.25rem; }
        .contact-info-item p { font-size: 0.85rem; color: var(--text-dark); }
        .contact-info-item a { color: var(--navy-light); text-decoration: none; }
        .contact-form { background: var(--white); border: 1px solid rgba(0,0,0,0.06); border-top: 3px solid var(--gold); padding: 3rem; }
        .contact-form h2 { font-family: var(--font-heading); font-size: 1.3rem; letter-spacing: 0.1em; margin-bottom: 2rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin-bottom: 1.25rem; }
        .form-group { display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1.25rem; }
        .form-group label { font-family: var(--font-heading); font-size: 0.75rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--navy); }
        .form-group input, .form-group select, .form-group textarea { background: var(--off-white); border: 1px solid rgba(0,0,0,0.1); padding: 0.85rem 1rem; font-family: var(--font-body); font-size: 0.9rem; width: 100%; outline: none; transition: border-color 0.2s; }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: var(--gold); }
        .error { color: #c0392b; font-size: 0.7rem; margin-top: 0.2rem; }
        .success-message { text-align: center; padding: 2rem; }
        .success-message h2 { font-family: var(--font-heading); color: var(--navy); margin-bottom: 1rem; }
        .success-message p { color: var(--mid-gray); }
        .success-message a { color: var(--gold); text-decoration: none; }
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr; }
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}