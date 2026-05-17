import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="section-label">Legal</div>
          <h1 className="page-title">PRIVACY POLICY</h1>
          <p className="page-subtitle">Last updated: May 15, 2026</p>
        </div>
      </section>
      <section style={{ padding: '4rem 0', background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p style={{ marginBottom: '1.5rem' }}>Patriot Medical Support ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.</p>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '1rem' }}>Information We Collect</h2>
          <p>We may collect personal information such as your name, email address, phone number, organization, and any other details you provide through our contact forms or service requests.</p>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '1rem' }}>How We Use Your Information</h2>
          <p>We use your information to respond to inquiries, provide medical support services, improve our website, and comply with legal obligations. We do not sell your personal data to third parties.</p>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '1rem' }}>Data Security</h2>
          <p>We implement industry-standard security measures to protect your information. However, no method of transmission over the internet is 100% secure.</p>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '1rem' }}>Contact Us</h2>
          <p>If you have questions about this Privacy Policy, please contact us at <a href="mailto:privacy@patriotmedsupport.com">privacy@patriotmedsupport.com</a> or call +1 (704) 390-7380.</p>
          <Link to="/" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-block' }}>Back to Home <ArrowRight size={14} /></Link>
        </div>
      </section>
    </main>
  );
}