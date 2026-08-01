import React from 'react';
import { ArrowRight, Globe, ExternalLink, Mail } from 'lucide-react';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-cta glass-panel">
        <h2 className="cta-headline">Ready to Scale Your <span className="accent-gradient-text">Audience?</span></h2>
        <p className="cta-subheadline">Partner with the elite creative team behind the most viral content on the internet.</p>
        <a href="#contact" className="btn btn-solid cta-btn">
          Schedule a Strategy Session <ArrowRight size={20} className="cta-icon" />
        </a>
      </div>

      <div className="footer-grid">
        <div className="footer-brand">
          <h3 className="brand-name">Zorbit<span className="accent-gradient-text"> Media</span></h3>
          <p className="brand-desc">Next-gen social media production, high-retention editing & conversion-focused design.</p>
          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Globe size={20} /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><ExternalLink size={20} /></a>
            <a href="mailto:hello@zorbitmedia.com" aria-label="Email"><Mail size={20} /></a>
          </div>
        </div>
        
        <div className="footer-nav">
          <h4 className="nav-title">Services</h4>
          <ul className="nav-list">
            <li><a href="#services">Video Editing</a></li>
            <li><a href="#services">Graphic Designing</a></li>
            <li><a href="#services">Copywriting</a></li>
            <li><a href="#services">Video Shoot</a></li>
            <li><a href="#services">Social Media Management</a></li>
            <li><a href="#services">Website Development</a></li>
          </ul>
        </div>

        <div className="footer-nav">
          <h4 className="nav-title">Company</h4>
          <ul className="nav-list">
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#testimonials">Client Success</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-nav">
          <h4 className="nav-title">Direct Contact</h4>
          <ul className="nav-list">
            <li><a href="tel:6263608074">+91 62636 08074</a></li>
            <li><a href="tel:9691445829">+91 96914 45829</a></li>
            <li><a href="tel:9340028741">+91 93400 28741</a></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Zorbit Media. All rights reserved.</p>
      </div>
    </footer>
  );
};
