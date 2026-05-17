import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';

export default function News() {
  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="section-label">Latest Updates</div>
          <h1 className="page-title">NEWS & UPDATES</h1>
          <p className="page-subtitle">Stay informed about Patriot Medical Support's latest operations, partnerships, and capabilities.</p>
        </div>
      </section>

      <section style={{ background: 'var(--off-white)', padding: '5rem 0' }}>
        <div className="container">
          <div className="news-grid">
            {[
              { date: 'MAY 10, 2024', category: 'OPERATIONS', title: 'Patriot Medical Support Conducts Mass Casualty Training Exercise', excerpt: 'The two-day exercise tested rapid deployment, triage, and evacuation procedures in a simulated embassy attack scenario.', fullLink: '#' },
              { date: 'APR 25, 2024', category: 'COMPANY NEWS', title: 'Expanding Our Global Reach to Better Serve Our Partners', excerpt: 'Patriot Medical Support announces new regional hubs in Europe and the Middle East, reducing response times by 40%.', fullLink: '#' },
              { date: 'APR 12, 2024', category: 'OPERATIONS', title: 'New Mobile Medical Unit Deployed in Support of Embassy Operations', excerpt: 'A fully self‑contained MMU has been stationed at a U.S. embassy in North Africa, providing on‑site emergency and primary care.', fullLink: '#' },
              { date: 'MAR 5, 2024', category: 'CERTIFICATIONS', title: 'Patriot Medical Support Achieves Joint Commission Accreditation', excerpt: 'This accreditation underscores our commitment to the highest standards of patient safety and quality of care.', fullLink: '#' },
              { date: 'FEB 18, 2024', category: 'PARTNERSHIPS', title: 'Strategic Logistics Agreement Signed with Global Medical Supply Chain Leader', excerpt: 'The partnership ensures priority access to critical pharmaceuticals and PPE across all operational theaters.', fullLink: '#' },
            ].map((item, idx) => (
              <div key={idx} className="news-card">
                <div className="news-card-meta">
                  <span className="news-category">{item.category}</span>
                  <span className="news-date"><Calendar size={12} /> {item.date}</span>
                </div>
                <h2>{item.title}</h2>
                <p>{item.excerpt}</p>
                <a href={item.fullLink} className="read-more">READ FULL STORY <ArrowRight size={14} /></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .news-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
        }
        .news-card {
          background: var(--white);
          border: 1px solid var(--light-gray);
          padding: 2rem;
          border-top: 3px solid var(--gold);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .news-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(0,0,0,0.1);
        }
        .news-card-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }
        .news-category {
          font-family: var(--font-heading);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--gold);
          background: rgba(201,168,76,0.1);
          padding: 0.2rem 0.6rem;
        }
        .news-date {
          font-size: 0.75rem;
          color: var(--mid-gray);
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }
        .news-card h2 {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          color: var(--navy);
          margin-bottom: 0.75rem;
        }
        .news-card p {
          color: var(--text-dark);
          line-height: 1.6;
          margin-bottom: 1.25rem;
        }
        .read-more {
          font-family: var(--font-heading);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--gold);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          transition: gap 0.2s;
        }
        .read-more:hover { gap: 0.7rem; }
        @media (max-width: 768px) {
          .news-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}