import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Operations from './pages/Operations';
import Pharmacy from './pages/Pharmacy';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import News from './pages/News';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import SiteMap from './pages/SiteMap';
import EmployeesPortal from './pages/EmployeesPortal';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/operations" element={<Operations />} />
        <Route path="/pharmacy" element={<Pharmacy />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/news" element={<News />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-use" element={<TermsOfUse />} />
        <Route path="/sitemap" element={<SiteMap />} />
        <Route path="/employees-portal" element={<EmployeesPortal />} />
      </Routes>
      <Footer />
    </>
  );
}