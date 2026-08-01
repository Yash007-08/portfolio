import React from 'react';
import { Phone, Calendar } from 'lucide-react';

export const CTASection = () => {
  return (
    <section className="cta-section" id="contact" style={{ padding: '4rem 1rem', maxWidth: '1000px', margin: '4rem auto', position: 'relative', zIndex: 10 }}>
      <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', borderRadius: '24px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#fff' }}>
          Ready to Go <span className="accent-gradient-text">Viral?</span>
        </h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
          Book our services today and let's craft high-retention media that converts. Call us directly to get started.
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
          <a href="tel:6263608074" className="btn btn-solid" style={{ width: '100%', maxWidth: '380px', fontSize: '1.1rem', padding: '16px' }}>
            <Phone style={{ marginRight: '10px' }} size={20} />
            +91 62636 08074
          </a>
          <a href="tel:9691445829" className="btn btn-outline" style={{ width: '100%', maxWidth: '380px', fontSize: '1.1rem', padding: '16px', background: 'var(--color-surface)' }}>
            <Phone style={{ marginRight: '10px' }} size={20} />
            +91 96914 45829
          </a>
          <a href="tel:9340028741" className="btn btn-outline" style={{ width: '100%', maxWidth: '380px', fontSize: '1.1rem', padding: '16px', background: 'var(--color-surface)' }}>
            <Phone style={{ marginRight: '10px' }} size={20} />
            +91 93400 28741
          </a>
        </div>
      </div>
    </section>
  );
};
