import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Linkedin, Facebook, Twitter, Youtube, Shield, ChevronRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-top-inner">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <div className="footer-logo-icon">
                <svg viewBox="0 0 40 40" fill="none">
                  <path d="M20 2L36 10V20C36 29 20 38 20 38C20 38 4 29 4 20V10L20 2Z" fill="#1a3a5c" stroke="#c9a84c" strokeWidth="1.5" />
                  <path d="M17 13H23V17H27V23H23V27H17V23H13V17H17V13Z" fill="#c9a84c" />
                </svg>
              </div>
              <div>
                <div className="footer-logo-title">PATRIOT MEDICAL SUPPORT</div>
                <div className="footer-logo-tag">MISSION READY. ALWAYS.</div>
              </div>
            </Link>
            <p className="footer-desc">
              Delivering elite medical, surgical, dental, and expeditionary healthcare solutions to protect
              and support U.S. personnel, diplomatic missions, and partners worldwide.
            </p>
            <div className="footer-social">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link"><Linkedin size={16} /></a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link"><Facebook size={16} /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link"><Twitter size={16} /></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-link"><Youtube size={16} /></a>
            </div>
          </div>

          <div className="footer-links-group">
            <h4>Quick Links</h4>
            <ul>
              <li><ChevronRight size={12} /><Link to="/about">About Us</Link></li>
              <li><ChevronRight size={12} /><Link to="/services">Services</Link></li>
              <li><ChevronRight size={12} /><Link to="/operations">Operations & Readiness</Link></li>
              <li><ChevronRight size={12} /><Link to="/pharmacy">Pharmacy & Logistics</Link></li>
              <li><ChevronRight size={12} /><Link to="/careers">Careers</Link></li>
              <li><ChevronRight size={12} /><Link to="/news">News</Link></li>
              <li><ChevronRight size={12} /><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-links-group">
            <h4>Our Services</h4>
            <ul>
              <li><ChevronRight size={12} /><Link to="/services#emergency">Emergency Medical Support</Link></li>
              <li><ChevronRight size={12} /><Link to="/services#surgical">Surgical & Trauma Support</Link></li>
              <li><ChevronRight size={12} /><Link to="/services#dental">Dental & Oral Surgery</Link></li>
              <li><ChevronRight size={12} /><Link to="/services#expeditionary">Expeditionary Medicine</Link></li>
              <li><ChevronRight size={12} /><Link to="/services#diplomatic">Diplomatic Mission Support</Link></li>
              <li><ChevronRight size={12} /><Link to="/pharmacy">Medical Logistics & Pharmacy</Link></li>
              <li><ChevronRight size={12} /><Link to="/services#occupational">Occupational Health</Link></li>
              <li><ChevronRight size={12} /><Link to="/operations">Emergency Response Teams</Link></li>
            </ul>
          </div>

          <div className="footer-contact-group">
            <h4>Contact Information</h4>
            <div className="footer-contact-item"><MapPin size={15} /><span>210 East Trade Street, Suite 2300<br />Charlotte, NC 28202, USA</span></div>
            <div className="footer-contact-item"><Phone size={15} /><span>+1 (704) 390-7380<br /><small>24/7 Operations Center</small></span></div>
            <div className="footer-contact-item"><Mail size={15} /><span>operations@patriotmedsupport.com</span></div>
            <div className="footer-badges">
              <div className="badge"><Shield size={14} /><span>HIPAA Compliant</span></div>
              <div className="badge"><Shield size={14} /><span>OSHA Compliant</span></div>
              <div className="badge"><Shield size={14} /><span>DEA Compliant</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2025 Patriot Medical Support, LLC. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-use">Terms of Use</Link>
            <Link to="/sitemap">Site Map</Link>
            <Link to="/employees-portal">Employees Portal</Link>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--navy);
          color: rgba(255,255,255,0.7);
          font-family: var(--font-body);
          font-size: 0.875rem;
        }
        .footer-top {
          padding: 4rem 0 3rem;
          border-bottom: 1px solid rgba(201,168,76,0.15);
        }
        .footer-top-inner {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1.2fr 1.3fr;
          gap: 3rem;
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.2rem;
          text-decoration: none;
        }
        .footer-logo-icon svg { width: 42px; height: 42px; }
        .footer-logo-title {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          color: var(--white);
          letter-spacing: 0.08em;
        }
        .footer-logo-tag {
          font-family: var(--font-heading);
          font-size: 0.6rem;
          color: var(--gold);
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }
        .footer-desc {
          line-height: 1.7;
          color: rgba(255,255,255,0.55);
          margin-bottom: 1.5rem;
          font-size: 0.82rem;
        }
        .footer-social { display: flex; gap: 0.6rem; }
        .social-link {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(201,168,76,0.3);
          color: var(--gold);
          transition: all 0.2s;
          text-decoration: none;
        }
        .social-link:hover { background: var(--gold); color: var(--navy); border-color: var(--gold); }
        .footer-links-group h4, .footer-contact-group h4 {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 1.2rem;
          padding-bottom: 0.6rem;
          border-bottom: 1px solid rgba(201,168,76,0.2);
        }
        .footer-links-group ul { list-style: none; display: flex; flex-direction: column; gap: 0.5rem; }
        .footer-links-group li { display: flex; align-items: center; gap: 0.35rem; color: var(--gold); }
        .footer-links-group a { color: rgba(255,255,255,0.6); font-size: 0.8rem; transition: color 0.2s; text-decoration: none; }
        .footer-links-group a:hover { color: var(--gold); }
        .footer-contact-item { display: flex; align-items: flex-start; gap: 0.75rem; margin-bottom: 1rem; color: rgba(255,255,255,0.6); font-size: 0.8rem; line-height: 1.5; }
        .footer-contact-item svg { color: var(--gold); flex-shrink: 0; margin-top: 2px; }
        .footer-badges { display: flex; flex-direction: column; gap: 0.4rem; margin-top: 1.5rem; }
        .badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,168,76,0.08);
          border: 1px solid rgba(201,168,76,0.2);
          padding: 0.35rem 0.75rem;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: rgba(255,255,255,0.7);
        }
        .badge svg { color: var(--gold); }
        .footer-bottom { padding: 1.2rem 0; }
        .footer-bottom-inner { display: flex; align-items: center; justify-content: space-between; font-size: 0.75rem; color: rgba(255,255,255,0.35); flex-wrap: wrap; }
        .footer-bottom-links { display: flex; gap: 1.5rem; }
        .footer-bottom-links a { color: rgba(255,255,255,0.35); transition: color 0.2s; text-decoration: none; }
        .footer-bottom-links a:hover { color: var(--gold); }
        @media (max-width: 900px) {
          .footer-top-inner { grid-template-columns: 1fr 1fr; gap: 2rem; }
          .footer-brand { grid-column: 1 / -1; }
        }
        @media (max-width: 600px) {
          .footer-top-inner { grid-template-columns: 1fr; }
          .footer-bottom-inner { flex-direction: column; gap: 0.5rem; text-align: center; }
        }
      `}</style>
    </footer>
  );
}