import React from 'react';
import './App.css';
import { Background3D } from './components/Background3D';
import { HeroSection } from './components/HeroSection';
import { ServicesGrid } from './components/ServicesGrid';
import { PortfolioCluster } from './components/PortfolioCluster';
import { TestimonialsCluster } from './components/TestimonialsCluster';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Background3D />
      
      <main className="main-content">
        <HeroSection />
        <ServicesGrid />
        <PortfolioCluster />
        <TestimonialsCluster />
        <CTASection />
        <Footer />
      </main>
    </div>
  );
}

export default App;
