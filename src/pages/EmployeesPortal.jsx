import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';

export default function EmployeesPortal() {
  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="section-label">Secure Access</div>
          <h1 className="page-title">EMPLOYEES PORTAL</h1>
          <p className="page-subtitle">Secure login for Patriot Medical Support employees.</p>
        </div>
      </section>
      <section style={{ padding: '4rem 0', background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
          <Lock size={48} style={{ color: 'var(--gold)', marginBottom: '1rem' }} />
          <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>Employee Login</h2>
          <p style={{ marginBottom: '2rem', color: 'var(--mid-gray)' }}>Please contact your supervisor or the HR department for access credentials.</p>
          <div style={{ background: 'var(--off-white)', padding: '2rem', borderRadius: '4px' }}>
            <p style={{ marginBottom: '1rem' }}>For assistance, email:</p>
            <a href="mailto:hr@patriotmedsupport.com" style={{ color: 'var(--gold)', fontSize: '1.2rem', textDecoration: 'none' }}>hr@patriotmedsupport.com</a>
          </div>
          <Link to="/" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-block' }}>Back to Home <ArrowRight size={14} /></Link>
        </div>
      </section>
    </main>
  );
}