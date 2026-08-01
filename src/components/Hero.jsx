import React from 'react';
import './Hero.css';

export const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="pill-badge">
          Next-Gen Social Media Agency
        </div>
        <h1 className="main-title">
          We Craft <span className="accent-gradient-text">Viral Content</span><br /> That Engages
        </h1>
        <p className="hero-subtitle">
          Elite creative production, strategy, and execution tailored for exponential growth.
        </p>
        <div className="cta-group">
          <a href="#contact" className="btn btn-solid">
            Work With Us
          </a>
          <a href="#portfolio" className="btn btn-outline">
            View Case Studies
          </a>
        </div>
      </div>
    </section>
  );
};
