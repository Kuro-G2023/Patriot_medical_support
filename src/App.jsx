import { useState } from 'react'
import './index.css'

// ============================================
// SVG ICONS
// ============================================
const Icon = {
  Phone: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
    </svg>
  ),
  Email: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
    </svg>
  ),
  Lock: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM12 17c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
    </svg>
  ),
  Shield: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
    </svg>
  ),
  Globe: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
    </svg>
  ),
  Star: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
    </svg>
  ),
  People: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
    </svg>
  ),
  Clock: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
    </svg>
  ),
  Handshake: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11 6H9L7 4H3L1 6v2l2 2v8h4v-4h2v4h4v-8l2-2V6l-2-2h-2v2zm0 0V4h2l2 2v2l-2 2H9L7 8V6h4zM8 17H6v-6h2v6zm8 0h-2v-6h2v6z"/>
    </svg>
  ),
  Cross: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c.55 0 1 .45 1 1v3h3c.55 0 1 .45 1 1s-.45 1-1 1h-3v3c0 .55-.45 1-1 1s-1-.45-1-1v-3H8c-.55 0-1-.45-1-1s.45-1 1-1h3V7c0-.55.45-1 1-1z"/>
    </svg>
  ),
  Scalpel: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.8 4.2c-.4-.4-1-.4-1.4 0L8 14.6l-1.8-1.8 10.4-10.4c.4-.4.4-1 0-1.4-.4-.4-1-.4-1.4 0L4.8 11.4c-.4.4-.4 1 0 1.4L3 14.6c-.4.4-.4 1 0 1.4l5 5c.4.4 1 .4 1.4 0l1.8-1.8c.4.4 1 .4 1.4 0l7.2-7.2c.4-.4.4-1 0-1.4L19.8 4.2z"/>
    </svg>
  ),
  Tooth: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C9.33 2 7 3.5 5.5 5.5 4 7.5 4 10 4 12c0 2.5.5 5 1.5 7.5.25.75.75 2.5 2 2.5.75 0 1.25-.5 1.5-1C9.5 20 10 19 12 19s2.5 1 3 2c.25.5.75 1 1.5 1 1.25 0 1.75-1.75 2-2.5C19.5 17 20 14.5 20 12c0-2-.5-4.5-2-6.5C16.5 3.5 14.5 2 12 2z"/>
    </svg>
  ),
  Tent: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 3L2 21h20L12 3zm0 4l6.5 14H12V7zm-1 0v14H5.5L11 7z"/>
    </svg>
  ),
  Flag: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z"/>
    </svg>
  ),
  Truck: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
    </svg>
  ),
  Heart: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  ),
  Target: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.67-11.67L12 12l-3.67-3.67 1.41-1.41L12 9.17l2.26-2.26 1.41 1.42z"/>
    </svg>
  ),
  AlertShield: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 6h2v5h-2V7zm0 7h2v2h-2v-2z"/>
    </svg>
  ),
  Location: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>
  ),
  Arrow: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
    </svg>
  ),
  Download: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
    </svg>
  ),
  Check: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
    </svg>
  ),
  Menu: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
    </svg>
  ),
}

// ============================================
// LOGO SVG COMPONENT
// ============================================
function PatriotLogo({ size = 54 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" className="logo-icon">
      <defs>
        <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a3a6b"/>
          <stop offset="100%" stopColor="#0a1628"/>
        </linearGradient>
      </defs>
      {/* Shield */}
      <path d="M40 5 L72 18 L72 42 C72 58 57 70 40 75 C23 70 8 58 8 42 L8 18 Z"
        fill="url(#shieldGrad)" stroke="#c9a84c" strokeWidth="2"/>
      {/* Star outline */}
      <path d="M40 15 L43 25 L53 25 L45 31 L48 41 L40 35 L32 41 L35 31 L27 25 L37 25 Z"
        fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
      {/* Caduceus simplified */}
      <line x1="40" y1="42" x2="40" y2="62" stroke="#c9a84c" strokeWidth="2"/>
      <ellipse cx="40" cy="48" rx="6" ry="3" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
      <ellipse cx="40" cy="55" rx="6" ry="3" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
    </svg>
  )
}

// ============================================
// TOP BAR
// ============================================
function TopBar() {
  return (
    <div className="top-bar">
      <div className="container">
        <div className="top-bar-inner">
          <div className="top-bar-left">
            <div className="top-bar-badge">
              <Icon.Shield />
              <div>
                <strong>Trusted by Diplomatic Missions</strong>
                <span>and Government Partners</span>
              </div>
            </div>
            <div className="top-bar-badge">
              <Icon.Phone />
              <div>
                <strong>24/7 Operations Center</strong>
                <span>+1 (704) 390-7380</span>
              </div>
            </div>
          </div>
          <div className="top-bar-right">
            <div className="top-bar-lock">
              <Icon.Lock />
              <span>Secure. Reliable. Always Ready.</span>
            </div>
            <button className="btn-request">Request Support</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ============================================
// NAVBAR
// ============================================
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-inner" style={{position:'relative'}}>
          <div className="navbar-logo">
            <PatriotLogo size={54} />
            <div className="logo-text-group">
              <span className="logo-patriot">PATRIOT</span>
              <span className="logo-medical">MEDICAL SUPPORT</span>
              <span className="logo-tagline">Mission Ready. People First.</span>
            </div>
          </div>

          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li><a href="#home" className="nav-link active">HOME</a></li>
            <li><a href="#about" className="nav-link">ABOUT US</a></li>
            <li><a href="#services" className="nav-link">SERVICES ▾</a></li>
            <li><a href="#operations" className="nav-link">OPERATIONS & READINESS</a></li>
            <li><a href="#pharmacy" className="nav-link">PHARMACY & LOGISTICS</a></li>
            <li><a href="#careers" className="nav-link">CAREERS</a></li>
            <li><a href="#news" className="nav-link">NEWS</a></li>
            <li><a href="#contact" className="nav-link nav-contact-btn">CONTACT US ✉</a></li>
          </ul>

          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  )
}

// ============================================
// HERO
// ============================================
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="hero-overlay-pattern" />
      <div className="container">
        <div className="hero-content">
          <div className="hero-eyebrow">Worldwide Medical Solutions For</div>
          <h1 className="hero-title">
            DIPLOMATIC MISSIONS<br />AND GLOBAL<br />OPERATIONS
          </h1>
          <div className="hero-subtitle">Mission Ready. People First.</div>
          <p className="hero-desc">
            Patriot Medical Support delivers integrated emergency medical, surgical, dental,
            and expeditionary healthcare services to protect lives and support mission
            success—anywhere in the world.
          </p>
          <div className="hero-btns">
            <button className="btn-primary">
              OUR SERVICES <Icon.Arrow />
            </button>
            <button className="btn-secondary">
              CAPABILITY STATEMENT <Icon.Download />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// TRUST BAR
// ============================================
function TrustBar() {
  const items = [
    { icon: <Icon.Globe />, title: 'Global Reach', desc: 'Supporting diplomatic missions and operations in challenging environments worldwide.' },
    { icon: <Icon.Star />, title: 'Mission Focused', desc: 'Our medical solutions are designed to ensure mission continuity and personnel safety.' },
    { icon: <Icon.People />, title: 'Expert Team', desc: 'Highly trained medical and support professionals with experience in diplomatic and austere settings.' },
    { icon: <Icon.Clock />, title: '24/7 Readiness', desc: 'Always ready, always there. Rapid response when and where it matters most.' },
    { icon: <Icon.Shield />, title: 'Trust & Compliance', desc: 'We operate to the highest standards of security, privacy, and regulatory compliance.' },
  ]

  return (
    <div className="trust-bar">
      <div className="container">
        <div className="trust-bar-inner">
          {items.map((item, i) => (
            <>
              <div className="trust-item" key={i}>
                <div className="trust-item-icon">{item.icon}</div>
                <div className="trust-item-text">
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </div>
              </div>
              {i < items.length - 1 && <div className="trust-divider" key={`d${i}`} />}
            </>
          ))}
        </div>
      </div>
    </div>
  )
}

// ============================================
// SERVICES SECTION
// ============================================
const SERVICES = [
  {
    img: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=400&q=75',
    icon: <Icon.Cross />,
    title: 'Emergency Medical Support',
    desc: 'Rapid response, stabilization, and critical care.',
  },
  {
    img: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&q=75',
    icon: <Icon.Scalpel />,
    title: 'Surgical & Trauma Support',
    desc: 'Complete surgical capabilities in hospital or field settings.',
  },
  {
    img: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=400&q=75',
    icon: <Icon.Tooth />,
    title: 'Dental & Oral Surgery Support',
    desc: 'Emergency dental care and oral surgery services.',
  },
  {
    img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=75',
    icon: <Icon.Tent />,
    title: 'Expeditionary & Austere Medicine',
    desc: 'Mobile medical units and forward operating support.',
  },
  {
    img: 'https://images.unsplash.com/photo-1543269664-56d93c1b41a6?w=400&q=75',
    icon: <Icon.Flag />,
    title: 'Diplomatic Mission Medical Support',
    desc: 'Comprehensive healthcare for embassy and consular staff.',
  },
  {
    img: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=75',
    icon: <Icon.Truck />,
    title: 'Medical Logistics & Pharmacy',
    desc: 'Supply chain, pharmacy, cold chain, and medical inventory.',
  },
  {
    img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&q=75',
    icon: <Icon.Heart />,
    title: 'Occupational & Employee Health',
    desc: 'Preventive care, wellness, and fitness for duty.',
  },
  {
    img: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=400&q=75',
    icon: <Icon.AlertShield />,
    title: 'Emergency Response Teams',
    desc: 'ERTs for disasters, evacuations, and mass casualty incidents.',
  },
]

function ServicesSection() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">What We Offer</div>
          <h2 className="section-title">Our Core Services</h2>
        </div>
        <div className="services-grid">
          {SERVICES.map((svc, i) => (
            <div className="service-card" key={i}>
              <div className="service-card-img">
                <img src={svc.img} alt={svc.title} loading="lazy" />
                <div className="service-card-icon-overlay">
                  <div className="service-icon-badge">{svc.icon}</div>
                </div>
              </div>
              <div className="service-card-body">
                <div className="service-card-title">{svc.title}</div>
                <div className="service-card-desc">{svc.desc}</div>
                <span className="service-learn-more">LEARN MORE <Icon.Arrow /></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================
// CAPABILITIES SECTION
// ============================================
const CAPABILITIES = [
  'Rapid Deployment Worldwide',
  '24/7 Emergency Medical Operations',
  'Trauma, Surgical & ICU Capabilities',
  'Mobile Medical Units',
  'Medical Evacuation & Repatriation',
  'Pharmacy & Vaccine Management',
  'Cold Chain & Medical Logistics',
  'Infection Control & Biosafety',
  'Mass Casualty & Disaster Response',
  'Security Integrated Medical Support',
]

const STATS = [
  { icon: <Icon.Globe />, number: '100+', label: 'Countries Supported' },
  { icon: <Icon.People />, number: '500+', label: 'Medical Professionals Worldwide' },
  { icon: <Icon.Clock />, number: '24/7', label: 'Operations Center' },
  { icon: <Icon.Star />, number: '20+', label: 'Years Combined Leadership Experience' },
  { icon: <Icon.Clock />, number: '< 2 HRS', label: 'Average Response Initiation' },
  { icon: <Icon.Target />, number: '100%', label: 'Mission Focused. Patient Centered.' },
]

function CapabilitiesSection() {
  return (
    <section className="capabilities-section" id="operations">
      <div className="container">
        <div className="capabilities-inner">
          <div className="capabilities-left">
            <div className="section-eyebrow" style={{justifyContent:'flex-start', color:'var(--gold)'}}>
              <span style={{width:'30px',height:'1px',background:'var(--gold)',display:'block'}}></span>
              Our Capabilities
            </div>
            <h2 style={{fontFamily:'var(--font-heading)',fontSize:'36px',fontWeight:'700',color:'#fff',textTransform:'uppercase',letterSpacing:'1px',margin:'12px 0 24px'}}>
              BUILT FOR THE MOST<br />DEMANDING ENVIRONMENTS
            </h2>
            <div className="cap-list">
              {CAPABILITIES.map((cap, i) => (
                <div className="cap-item" key={i}>{cap}</div>
              ))}
            </div>
            <button className="btn-outline-gold">VIEW ALL CAPABILITIES <Icon.Arrow /></button>
          </div>
          <div>
            <div className="stats-grid">
              {STATS.map((stat, i) => (
                <div className="stat-box" key={i}>
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// MISSION SECTION
// ============================================
function MissionSection() {
  return (
    <section className="mission-section" id="about">
      <div className="container">
        <div className="mission-grid">
          <div className="mission-main">
            <h2>OUR MISSION</h2>
            <p>
              To deliver exceptional, compassionate, and mission-ready medical support to protect
              lives and enable operational success for our clients wherever the mission takes them.
            </p>
            <button className="btn-primary">ABOUT PATRIOT MEDICAL SUPPORT <Icon.Arrow /></button>
          </div>
          <div className="mission-values">
            <div className="value-block">
              <div className="value-icon"><Icon.Heart /></div>
              <div className="value-title">COMPASSION</div>
              <div className="value-desc">We care for people with dignity, respect and excellence in every interaction.</div>
            </div>
            <div className="value-block">
              <div className="value-icon"><Icon.Shield /></div>
              <div className="value-title">INTEGRITY</div>
              <div className="value-desc">We operate with honesty, transparency and the highest ethical standards.</div>
            </div>
            <div className="value-block">
              <div className="value-icon"><Icon.Target /></div>
              <div className="value-title">MISSION FOCUS</div>
              <div className="value-desc">We are committed to the success of every mission we support.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// CERTIFICATIONS SECTION
// ============================================
function CertificationsSection() {
  const certs = [
    'HIPAA Compliant',
    'DEA Compliant',
    'OSHA Compliant',
    'Joint Commission Standards',
  ]

  return (
    <section className="certifications-section">
      <div className="container">
        <div className="certifications-inner">
          <div className="cert-left">
            <h3>CERTIFICATIONS & COMPLIANCE</h3>
            <div className="cert-grid">
              {certs.map((cert, i) => (
                <div className="cert-item" key={i}>
                  <div className="cert-check"><Icon.Check /></div>
                  {cert}
                </div>
              ))}
            </div>
            <button className="btn-outline-gold">VIEW ALL CERTIFICATIONS <Icon.Arrow /></button>
          </div>
          <div className="cert-right">
            <div className="cert-right-title">THE PATRIOT COMMITMENT</div>
            <div className="cert-commitment">
              HONOR.<br />
              INTEGRITY.<br />
              <span>SERVICE.</span><br />
              EXCELLENCE.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// INFO STRIPS
// ============================================
function InfoStrips() {
  return (
    <div className="info-strips">
      {/* Operations */}
      <div className="info-strip" id="operations-strip">
        <div className="info-strip-label">OPERATIONS & READINESS</div>
        <ul className="ops-list">
          <li>Rapid Deployment Capability</li>
          <li>24/7 Operations Center</li>
          <li>Mobile Medical Units</li>
          <li>Medical Evacuation Support</li>
          <li>Disaster Response</li>
          <li>Infection Control & Safety</li>
        </ul>
        <button className="btn-strip">LEARN MORE <Icon.Arrow /></button>
      </div>

      {/* Careers */}
      <div className="info-strip" id="careers">
        <div className="info-strip-label">CAREERS</div>
        <p className="info-strip-desc">
          Join a team of dedicated professionals making an impact around the world.
          Patriot Medical Support is always seeking qualified medical and operational personnel.
        </p>
        <button className="btn-strip gold-btn">VIEW OPEN POSITIONS <Icon.Arrow /></button>
      </div>

      {/* News */}
      <div className="info-strip" id="news">
        <div className="info-strip-label">NEWS & UPDATES</div>
        <div className="news-item">
          <div className="news-date">MAY 10, 2024</div>
          <div className="news-title">Patriot Medical Support Conducts Mass Casualty Training Exercise</div>
        </div>
        <div className="news-item">
          <div className="news-date">APR 25, 2024</div>
          <div className="news-title">Expanding Our Global Reach to Better Serve Our Partners</div>
        </div>
        <div className="news-item">
          <div className="news-date">APR 12, 2024</div>
          <div className="news-title">New Mobile Medical Unit Deployed in Support of Embassy Operations</div>
        </div>
        <button className="btn-strip">VIEW ALL NEWS <Icon.Arrow /></button>
      </div>

      {/* Contact */}
      <div className="info-strip" id="contact">
        <div className="info-strip-label">CONTACT US</div>
        <p className="info-strip-desc">We are here to support your mission.</p>
        <div className="contact-info-item">
          <Icon.Phone />
          <span>+1 (704) 390-7380</span>
        </div>
        <div className="contact-info-item">
          <Icon.Email />
          <span>operations@patriotmedsupport.com</span>
        </div>
        <div className="contact-info-item">
          <Icon.Location />
          <span>210 East Trade Street, Suite 2300<br />Charlotte, NC 28202, USA</span>
        </div>
        <button className="btn-strip gold-btn">GET IN TOUCH <Icon.Arrow /></button>
      </div>
    </div>
  )
}

// ============================================
// FOOTER
// ============================================
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          {/* Brand */}
          <div className="footer-brand">
            <div style={{display:'flex',alignItems:'center',gap:'10px',marginBottom:'8px'}}>
              <PatriotLogo size={46} />
              <div>
                <div className="logo-patriot">PATRIOT</div>
                <div className="logo-medical">MEDICAL SUPPORT</div>
              </div>
            </div>
            <div className="footer-tagline">Mission Ready. Always.</div>
            <p className="footer-brand-desc">
              Providing world-class emergency medical, surgical, dental, and expeditionary
              healthcare solutions for diplomatic, defense, and government operations worldwide.
            </p>
            <div className="social-links">
              <a href="#" className="social-btn" title="LinkedIn">in</a>
              <a href="#" className="social-btn" title="Facebook">f</a>
              <a href="#" className="social-btn" title="Twitter">𝕏</a>
              <a href="#" className="social-btn" title="YouTube">▶</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="footer-col-title">QUICK LINKS</div>
            <ul className="footer-links">
              {['Home','About Us','Services','Operations & Readiness','Pharmacy & Logistics','Careers','News','Contact'].map(l => (
                <li key={l}><a href="#"><Icon.Arrow /> {l}</a></li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <div className="footer-col-title">RESOURCES</div>
            <ul className="footer-links">
              {['Capability Statement','Careers','News','Compliance & Accreditation','Contact Us','Privacy Policy','Terms of Use','Site Map'].map(l => (
                <li key={l}><a href="#"><Icon.Arrow /> {l}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <div className="footer-col-title">CONTACT INFORMATION</div>
            <div className="footer-contact-item">
              <Icon.Location />
              <span>210 East Trade Street, Suite 2300<br />Charlotte, NC 28202, USA</span>
            </div>
            <div className="footer-contact-item">
              <Icon.Phone />
              <span>+1 (704) 390-7380</span>
            </div>
            <div className="footer-contact-item">
              <Icon.Email />
              <span>operations@patriotmedsupport.com</span>
            </div>
            <div className="footer-contact-item">
              <Icon.Clock />
              <span>24/7 Operations Center</span>
            </div>
            <div style={{marginTop:'20px',padding:'12px 16px',background:'rgba(201,168,76,0.08)',border:'1px solid rgba(201,168,76,0.2)',display:'inline-block'}}>
              <div style={{fontSize:'11px',fontWeight:'700',letterSpacing:'2px',textTransform:'uppercase',color:'var(--gold)',marginBottom:'4px'}}>VETERAN OWNED</div>
              <div style={{fontSize:'11px',fontWeight:'600',color:'rgba(255,255,255,0.6)'}}>AND OPERATED</div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-text">
            © 2024 Patriot Medical Support, LLC. All Rights Reserved.
          </div>
          <div className="footer-accreditations">
            <div className="accred-badge">SBA</div>
            <div className="accred-badge">VOSB</div>
            <div className="accred-badge">HIPAA</div>
          </div>
          <div className="footer-legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ============================================
// MAIN APP
// ============================================
export default function App() {
  return (
    <>
      <TopBar />
      <Navbar />
      <Hero />
      <TrustBar />
      <ServicesSection />
      <CapabilitiesSection />
      <MissionSection />
      <CertificationsSection />
      <InfoStrips />
      <Footer />
    </>
  )
}