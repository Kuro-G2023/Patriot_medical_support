import React, { useState, useEffect, useRef } from 'react';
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
      { label: 'Expeditionary Medicine', path: '/services#expeditionary' },
      { label: 'Diplomatic Mission Support', path: '/services#diplomatic' },
      { label: 'Emergency Response Teams', path: '/services#ert' },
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
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <Shield size={13} />
            <span>Trusted by Diplomatic Missions & Government Partners</span>
          </div>
          <div className="topbar-right">
            <a href="tel:+17043907380" className="topbar-link">
              <Phone size={13} />
              <strong>24/7 Operations: +1 (704) 390-7380</strong>
            </a>
            <span className="divider">|</span>
            <a href="mailto:operations@emedicalsupport.com" className="topbar-link">
              <Mail size={13} />
              operations@emedicalsupport.com
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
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
              <span className="logo-title">E-MEDICAL</span>
              <span className="logo-sub">SUPPORT</span>
              <span className="logo-tag">MISSION READY. ALWAYS.</span>
            </div>
          </Link>

          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.path} className="nav-item">
                {link.children ? (
                  <div ref={dropdownRef} style={{ position: 'relative' }}>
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

          <Link to="/contact" className="btn-primary nav-cta">
            Request Support
          </Link>

          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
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

      <style>{`
        .topbar {
          background: var(--navy);
          border-bottom: 1px solid rgba(201,168,76,0.2);
          padding: 0.45rem 0;
          font-family: var(--font-condensed);
          font-size: 0.78rem;
          color: rgba(255,255,255,0.7);
          letter-spacing: 0.05em;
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
        }
        .topbar-link:hover {
          color: var(--gold);
        }
        .divider {
          color: rgba(255,255,255,0.2);
        }
        .navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: var(--navy-mid);
          border-bottom: 2px solid rgba(201,168,76,0.15);
          transition: all 0.3s ease;
        }
        .navbar.scrolled {
          background: rgba(17,34,64,0.97);
          backdrop-filter: blur(20px);
          box-shadow: 0 4px 30px rgba(0,0,0,0.4);
          border-bottom-color: var(--gold-dark);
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
          flex-shrink: 0;
        }
        .logo-icon svg {
          width: 44px;
          height: 44px;
        }
        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }
        .logo-title {
          font-family: var(--font-display);
          font-size: 1.5rem;
          color: var(--white);
          letter-spacing: 0.08em;
        }
        .logo-sub {
          font-family: var(--font-condensed);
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
        .nav-links {
          display: flex;
          align-items: center;
          gap: 0;
          list-style: none;
          margin-left: auto;
        }
        .nav-item {
          position: relative;
        }
        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          font-family: var(--font-condensed);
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
          white-space: nowrap;
        }
        .nav-link:hover,
        .nav-link.active {
          color: var(--gold);
        }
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
          animation: fadeInUp 0.2s ease;
          z-index: 100;
        }
        .dropdown-link {
          display: block;
          font-family: var(--font-condensed);
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.75);
          padding: 0.7rem 1.2rem;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          transition: all 0.2s;
        }
        .dropdown-link:hover {
          color: var(--gold);
          background: rgba(201,168,76,0.06);
          padding-left: 1.6rem;
        }
        .nav-cta {
          margin-left: 1rem;
          font-size: 0.78rem;
          padding: 0.65rem 1.4rem;
          white-space: nowrap;
        }
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--white);
          cursor: pointer;
          margin-left: auto;
        }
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
          animation: fadeIn 0.25s ease;
          overflow-y: auto;
          padding: 2rem;
        }
        .mobile-link,
        .mobile-sub-link {
          font-family: var(--font-condensed);
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.8);
          padding: 0.6rem 2rem;
          transition: color 0.2s;
        }
        .mobile-sub-link {
          font-size: 1rem;
          padding: 0.3rem 2rem;
          color: var(--gold);
        }
        .mobile-link:hover,
        .mobile-sub-link:hover {
          color: var(--gold);
        }
        .mobile-cta {
          margin-top: 1.5rem;
          font-size: 1rem;
          padding: 1rem 2.5rem;
        }
        @media (max-width: 1100px) {
          .nav-links { display: none; }
          .nav-cta { display: none; }
          .mobile-toggle { display: block; }
          .topbar-left { display: none; }
        }
        @media (max-width: 600px) {
          .topbar-right { gap: 0.5rem; }
          .topbar-link strong { display: none; }
        }
      `}</style>
    </>
  );
}