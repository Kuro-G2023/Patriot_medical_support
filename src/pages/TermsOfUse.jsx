import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function TermsOfUse() {
  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="section-label">Legal</div>
          <h1 className="page-title">TERMS OF USE</h1>
          <p className="page-subtitle">Last updated: May 15, 2026</p>
        </div>
      </section>
      <section style={{ padding: '4rem 0', background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p style={{ marginBottom: '1.5rem' }}>By accessing or using the Patriot Medical Support website, you agree to be bound by these Terms of Use.</p>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '1rem' }}>Use of Website</h2>
          <p>You may use our website for lawful purposes only. You may not use the site in any way that could damage, disable, or impair our services.</p>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '1rem' }}>Intellectual Property</h2>
          <p>All content, logos, images, and text on this site are the property of Patriot Medical Support and protected by copyright laws.</p>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '1rem' }}>Limitation of Liability</h2>
          <p>Patriot Medical Support shall not be liable for any damages arising from your use of this website or our services, to the fullest extent permitted by law.</p>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '1rem' }}>Changes to Terms</h2>
          <p>We may update these terms at any time. Continued use of the site constitutes acceptance of the revised terms.</p>
          <Link to="/" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-block' }}>Back to Home <ArrowRight size={14} /></Link>
        </div>
      </section>
    </main>
  );
}