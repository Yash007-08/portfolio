import React from 'react';

const testimonialsData = [
  {
    id: 1,
    name: 'Nucleon Aamir Rizvi Classes',
    text: "Zorbit Media absolutely transformed our digital presence. Their hook sequences brought us unprecedented engagement and our student engagement on social platforms went through the roof after we partnered with them.",
    role: "Educational Institute"
  },
  {
    id: 2,
    name: 'Neeraj Shukla Classes',
    text: "Professional, prompt, and incredibly creative. They understand what works in today's fast-paced digital landscape and deliver every single time.",
    role: "Educational Institute"
  },
  {
    id: 3,
    name: 'Arthashastra Classes',
    text: "The video editing and content design from Zorbit Media have been phenomenal for our institute. Their high-retention reels helped us reach thousands of prospective students!",
    role: "Educational Institute"
  },
  {
    id: 4,
    name: 'Arthashastra Finance',
    text: "Zorbit Media created exceptional financial content and branding graphics for our institute. Their attention to detail and high-conversion design quality exceeded our expectations!",
    role: "Financial & Educational Institute"
  },
  {
    id: 5,
    name: 'Market Magnets',
    text: "A true next-gen agency! From viral promos to stunning graphic assets, Zorbit Media handles it all with unparalleled aesthetic precision.",
    role: "Marketing Firm"
  }
];

export const TestimonialsCluster = () => {
  return (
    <section className="testimonials-section" id="testimonials" style={{ padding: '6rem 1rem', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
      <h2 className="section-title" style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>
        What Our <span className="accent-gradient-text">Clients Say</span>
      </h2>
      
      <div className="testimonials-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2rem'
      }}>
        {testimonialsData.map((t) => (
          <div key={t.id} className="testimonial-card glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <p className="testimonial-text" style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '1.5rem', color: 'var(--color-text-strong)' }}>
              "{t.text}"
            </p>
            <div className="testimonial-author">
              <h4 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--color-gradient-end)' }}>{t.name}</h4>
              <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{t.role}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
