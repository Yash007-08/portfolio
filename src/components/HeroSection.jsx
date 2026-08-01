import React from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-badge">
        Zorbit Media
      </div>
      <h1 className="hero-headline">
        We Craft <span className="accent-gradient-text">Viral Content</span><br />
        That Engages
      </h1>
      <p className="hero-subtext">
        Transform raw footage and design assets into high-performance media campaigns. We specialize in high-retention video editing and conversion-focused graphic design.
      </p>
      <div className="hero-ctas">
        <a href="#contact" className="btn btn-solid">
          Work With Us <ArrowRight style={{ marginLeft: '8px' }} size={18} />
        </a>
        <a href="#portfolio" className="btn btn-outline glass-panel" style={{ borderRadius: '8px' }}>
          <PlayCircle style={{ marginRight: '8px' }} size={18} /> View Portfolio
        </a>
      </div>
    </section>
  );
};
