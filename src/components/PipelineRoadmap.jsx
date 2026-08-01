import React from 'react';
import { Clock, Eye, Headphones } from 'lucide-react';
import './PipelineRoadmap.css';

const steps = [
  { id: '01', title: 'Strategy & Scripting', desc: 'Data-backed hooks and narrative outlines.' },
  { id: '02', title: 'Asset Capture & Shooting', desc: 'Studio-grade production and raw capture.' },
  { id: '03', title: 'Post-Production Mastercut', desc: 'High-retention editing and visual effects.' },
  { id: '04', title: 'Optimization & Release', desc: 'Platform-specific formatting and distribution.' }
];

export const PipelineRoadmap = () => {
  return (
    <section className="pipeline-section">
      <div className="section-header">
        <h2 className="section-title">The Pipeline</h2>
      </div>
      <div className="roadmap-container">
        {steps.map((step, idx) => (
          <div key={idx} className="roadmap-step">
            <div className="step-number">{step.id}</div>
            <div className="step-content">
              <h4 className="step-title">{step.title}</h4>
              <p className="step-desc">{step.desc}</p>
            </div>
            {idx < steps.length - 1 && <div className="step-connector"></div>}
          </div>
        ))}
      </div>
      
      <div className="pipeline-metrics">
        <div className="metric-item glass-panel">
          <Clock className="metric-icon" size={24} />
          <div>
            <h5 className="metric-title">24-48 Hours</h5>
            <p className="metric-desc">Fast turnaround</p>
          </div>
        </div>
        <div className="metric-item glass-panel">
          <Eye className="metric-icon" size={24} />
          <div>
            <h5 className="metric-title">Real-Time Review</h5>
            <p className="metric-desc">Frame-by-frame approval</p>
          </div>
        </div>
        <div className="metric-item glass-panel">
          <Headphones className="metric-icon" size={24} />
          <div>
            <h5 className="metric-title">Dedicated Support</h5>
            <p className="metric-desc">Full brand scaling</p>
          </div>
        </div>
      </div>
    </section>
  );
};
