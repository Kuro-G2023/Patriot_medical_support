import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';

export default function SiteMap() {
  const pages = [
    { title: 'Home', path: '/' },
    { title: 'About Us', path: '/about' },
    { title: 'Services', path: '/services' },
    { title: 'Operations & Readiness', path: '/operations' },
    { title: 'Pharmacy & Logistics', path: '/pharmacy' },
    { title: 'Careers', path: '/careers' },
    { title: 'News', path: '/news' },
    { title: 'Contact', path: '/contact' },
    { title: 'Privacy Policy', path: '/privacy-policy' },
    { title: 'Terms of Use', path: '/terms-of-use' },
    { title: 'Employees Portal', path: '/employees-portal' },
  ];

  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="section-label">Navigation</div>
          <h1 className="page-title">SITE MAP</h1>
          <p className="page-subtitle">Find everything you need on our website.</p>
        </div>
      </section>
      <section style={{ padding: '4rem 0', background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
            {pages.map(page => (
              <Link key={page.path} to={page.path} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', textDecoration: 'none', color: 'var(--navy)', borderBottom: '1px solid var(--light-gray)' }}>
                <ChevronRight size={14} style={{ color: 'var(--gold)' }} /> {page.title}
              </Link>
            ))}
          </div>
          <Link to="/" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-block' }}>Back to Home <ArrowRight size={14} /></Link>
        </div>
      </section>
    </main>
  );
}