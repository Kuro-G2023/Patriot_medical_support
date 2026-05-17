import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, ChevronDown, Menu, X, Shield } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'Services',
    path: '/services',
    children: [
      { label: 'Emergency Medical Support', path: '/services#emergency' },
      { label: 'Surgical & Trauma Support', path: '/services#surgical' },
      { label: 'Dental & Oral Surgery', path: '/services#dental' },
      { label: 'Expeditionary & Austere Medicine', path: '/services#expeditionary' },
      { label: 'Diplomatic Mission Support', path: '/services#diplomatic' },
      { label: 'Medical Logistics & Pharmacy', path: '/pharmacy' },
      { label: 'Occupational Health', path: '/services#occupational' },
      { label: 'Emergency Response Teams', path: '/operations' },
    ],
  },
  { label: 'Operations & Readiness', path: '/operations' },
  { label: 'Pharmacy & Logistics', path: '/pharmacy' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile menu and services dropdown on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  return (
    <>
      {/* ---------- TOP BAR ---------- */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <Shield size={14} />
            <span>Trusted by Diplomatic Missions & Government Partners</span>
          </div>
          <div className="topbar-right">
            <a href="tel:+17043907380" className="topbar-link">
              <Phone size={13} />
              <strong>24/7 Operations: +1 (704) 390-7380</strong>
            </a>
            <span className="divider">|</span>
            <a href="mailto:operations@patriotmedsupport.com" className="topbar-link">
              <Mail size={13} />
              operations@patriotmedsupport.com
            </a>
            <Link to="/contact" className="btn-request-top">Request Support</Link>
          </div>
        </div>
      </div>

      {/* ---------- MAIN NAVBAR ---------- */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <Link to="/" className="logo">
            <div className="logo-icon">
              <svg viewBox="0 0 40 40" fill="none">
                <path d="M20 2L36 10V20C36 29 20 38 20 38C20 38 4 29 4 20V10L20 2Z" fill="#112240" stroke="#c9a84c" strokeWidth="1.5" />
                <path d="M17 13H23V17H27V23H23V27H17V23H13V17H17V13Z" fill="#c9a84c" />
              </svg>
            </div>
            <div className="logo-text">
              <span className="logo-title">PATRIOT</span>
              <span className="logo-sub">MEDICAL SUPPORT</span>
              <span className="logo-tag">MISSION READY. ALWAYS.</span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.path} className="nav-item">
                {link.children ? (
                  <div className="dropdown-wrapper">
                    <button
                      className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`}
                      onClick={() => setServicesOpen(!servicesOpen)}
                    >
                      {link.label} <ChevronDown size={13} />
                    </button>
                    {servicesOpen && (
                      <ul className="dropdown">
                        {link.children.map((child) => (
                          <li key={child.path}>
                            <Link to={child.path} className="dropdown-link">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Hamburger button (mobile) */}
          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ---------- MOBILE MENU (full screen) ---------- */}
      {mobileOpen && (
        <div className="mobile-menu">
          {navLinks.map((link) =>
            link.children ? (
              <React.Fragment key={link.path}>
                <span className="mobile-link" style={{ cursor: 'default' }}>Services</span>
                {link.children.map((child) => (
                  <Link key={child.path} to={child.path} className="mobile-sub-link">
                    {child.label}
                  </Link>
                ))}
              </React.Fragment>
            ) : (
              <Link key={link.path} to={link.path} className="mobile-link">
                {link.label}
              </Link>
            )
          )}
          <Link to="/contact" className="btn-primary mobile-cta">Request Support</Link>
        </div>
      )}

      {/* ---------- ALL STYLES (INCLUDING MOBILE) ---------- */}
      <style>{`
        /* ----- Top Bar ----- */
        .topbar {
          background: var(--navy);
          border-bottom: 1px solid rgba(201,168,76,0.2);
          padding: 0.45rem 0;
          font-family: var(--font-heading);
          font-size: 0.78rem;
          color: rgba(255,255,255,0.7);
        }
        .topbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
        }
        .topbar-left {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--gold);
        }
        .topbar-right {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .topbar-link {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          color: rgba(255,255,255,0.8);
          transition: color 0.2s;
          text-decoration: none;
        }
        .topbar-link:hover { color: var(--gold); }
        .divider { color: rgba(255,255,255,0.2); }
        .btn-request-top {
          background: var(--gold);
          color: var(--navy);
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          padding: 0.35rem 0.9rem;
          text-decoration: none;
          transition: background 0.2s;
        }
        .btn-request-top:hover { background: var(--gold-light); }

        /* ----- Main Navbar ----- */
        .navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: var(--navy-mid);
          border-bottom: 2px solid rgba(201,168,76,0.15);
          transition: all 0.3s ease;
        }
        .navbar.scrolled {
          background: rgba(13,31,60,0.97);
          backdrop-filter: blur(20px);
          box-shadow: 0 4px 30px rgba(0,0,0,0.4);
        }
        .navbar-inner {
          display: flex;
          align-items: center;
          gap: 2rem;
          padding-top: 0.75rem;
          padding-bottom: 0.75rem;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          flex-shrink: 0;
        }
        .logo-icon svg { width: 44px; height: 44px; }
        .logo-text { display: flex; flex-direction: column; line-height: 1; }
        .logo-title {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: var(--white);
          letter-spacing: 0.08em;
        }
        .logo-sub {
          font-family: var(--font-heading);
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--gold);
          letter-spacing: 0.25em;
          margin-top: -2px;
        }
        .logo-tag {
          font-family: var(--font-body);
          font-size: 0.58rem;
          color: rgba(255,255,255,0.45);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-top: 3px;
        }

        /* Desktop navigation links */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 0;
          list-style: none;
          margin-left: auto;
        }
        .nav-item { position: relative; }
        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          font-family: var(--font-heading);
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.8);
          padding: 0.5rem 0.85rem;
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.2s;
          text-decoration: none;
        }
        .nav-link:hover, .nav-link.active { color: var(--gold); }
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -3px;
          left: 0.85rem;
          right: 0.85rem;
          height: 2px;
          background: var(--gold);
        }
        .dropdown {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          background: var(--navy);
          border: 1px solid rgba(201,168,76,0.2);
          border-top: 2px solid var(--gold);
          list-style: none;
          min-width: 240px;
          z-index: 100;
        }
        .dropdown-link {
          display: block;
          font-family: var(--font-heading);
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.75);
          padding: 0.7rem 1.2rem;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          transition: all 0.2s;
          text-decoration: none;
        }
        .dropdown-link:hover {
          color: var(--gold);
          background: rgba(201,168,76,0.06);
          padding-left: 1.6rem;
        }

        /* Hamburger button (hidden on desktop) */
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--white);
          cursor: pointer;
          margin-left: auto;
        }

        /* Full‑screen mobile menu */
        .mobile-menu {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--navy);
          z-index: 999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          overflow-y: auto;
          padding: 2rem 1rem;
        }
        .mobile-link, .mobile-sub-link {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.8);
          padding: 0.6rem 2rem;
          text-decoration: none;
          text-align: center;
        }
        .mobile-sub-link {
          font-size: 1rem;
          color: var(--gold);
        }
        .mobile-cta {
          margin-top: 1.5rem;
          font-size: 1rem;
          padding: 1rem 2.5rem;
          text-decoration: none;
          display: inline-block;
        }

        /* ----- RESPONSIVE BREAKPOINTS ----- */
        @media (max-width: 1100px) {
          .nav-links { display: none; }
          .mobile-toggle { display: block; }
          .topbar-left { display: none; }
        }
        @media (max-width: 600px) {
          .topbar-right { gap: 0.5rem; }
          .topbar-link strong { display: none; }
          .mobile-link { font-size: 1.2rem; padding: 0.4rem 1rem; }
          .mobile-sub-link { font-size: 0.9rem; }
        }
      `}</style>
    </>
  );
}