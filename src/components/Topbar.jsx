import React from 'react';
import { Phone, Mail, Shield, Lock, User, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <div className="topbar-left">
          <div className="topbar-badge">
            <Shield size={14} />
            <div>
              <strong>Trusted by Diplomatic Missions</strong>
              <span>and Government Partners</span>
            </div>
          </div>
          <div className="topbar-badge">
            <Phone size={14} />
            <div>
              <strong>24/7 Operations Center</strong>
              <span>+1 (704) 390-7380</span>
            </div>
          </div>
        </div>
        <div className="topbar-right">
          <div className="topbar-lock">
            <Lock size={12} />
            <span>Secure. Reliable. Always Ready.</span>
          </div>
          <div className="topbar-portals">
            <a href="#" className="topbar-portal-link">
              <Briefcase size={12} />
              Careers Portal
            </a>
            <a href="#" className="topbar-portal-link">
              <User size={12} />
              Employee Portal
            </a>
          </div>
          <Link to="/contact" className="btn-request-top">
            <Mail size={12} />
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}