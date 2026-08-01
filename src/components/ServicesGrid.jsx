import React from 'react';
import { Video, PenTool, FileText, Camera, TrendingUp, Monitor, Lightbulb } from 'lucide-react';

const services = [
  {
    title: 'Video Editing',
    description: 'High-retention, dynamic editing to maximize viewer engagement.',
    icon: <Video size={32} />
  },
  {
    title: 'Graphic Designing',
    description: 'Eye-catching thumbnails and brand assets that drive clicks.',
    icon: <PenTool size={32} />
  },
  {
    title: 'Copywriting',
    description: 'Compelling narratives and hooks crafted to stop the scroll.',
    icon: <FileText size={32} />
  },
  {
    title: 'Video Shoot',
    description: 'Professional raw media capture for a premium brand look.',
    icon: <Camera size={32} />
  },
  {
    title: 'Social Media Management',
    description: 'Strategic management to grow your audience and organic reach.',
    icon: <TrendingUp size={32} />
  },
  {
    title: 'Website Development',
    description: 'High-performance, visually stunning web experiences.',
    icon: <Monitor size={32} />
  },
  {
    title: 'Content Strategist',
    description: 'Data-backed content planning tailored for major platforms.',
    icon: <Lightbulb size={32} />
  }
];

export const ServicesGrid = () => {
  return (
    <section className="services-section" id="services">
      <h2 className="section-title">
        Our <span className="accent-gradient-text">Services</span>
      </h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card glass-panel">
            <div className="service-icon">
              {service.icon}
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#fff' }}>{service.title}</h3>
            <p style={{ margin: 0, fontSize: '0.95rem' }}>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
