import React from 'react';
import { Quote } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Alex Thompson',
    role: 'Creator, TechVenture YouTube Channel',
    quote: 'The high-retention edits doubled our average view duration. A complete game changer for our channel growth.'
  },
  {
    name: 'Jessica Lee',
    role: 'Marketing Director, Bloom Media',
    quote: 'Their strategic copywriting and hooks are on another level. Our conversion rates have skyrocketed since partnering with them.'
  },
  {
    name: 'David Kim',
    role: 'Head of Content, CloudBase Agency',
    quote: 'Flawless execution from script to final mastercut. The most reliable creative partners we have ever worked with.'
  }
];

export const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="section-header">
        <h2 className="section-title">Client Success</h2>
      </div>
      <div className="testimonials-grid">
        {testimonials.map((test, idx) => (
          <div key={idx} className="glass-panel testimonial-card">
            <Quote className="quote-icon" size={32} />
            <p className="testimonial-text">"{test.quote}"</p>
            <div className="testimonial-author">
              <h5 className="author-name">{test.name}</h5>
              <p className="author-role">{test.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
