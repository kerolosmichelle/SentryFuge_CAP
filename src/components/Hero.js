import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">🧪</span>
            <span>Mini Scientific Centrifuge</span>
          </div>
          <h1 className="hero-title">
            Mini Scientific Centrifuge for Educational & Laboratory Applications
          </h1>
          <p className="hero-subtitle">
            A compact, high-speed centrifuge designed for safe, efficient sample separation using centrifugal force principles.
          </p>
          <p className="hero-description">
            This mini centrifuge combines physics-based design, mechanical stability, and energy efficiency, making it ideal for educational laboratories, research demonstrations, and small-scale experimental analysis.
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => scrollToSection('specs')}
            >
              View Specifications
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => scrollToSection('simulation')}
            >
              Explore Simulations
            </button>
            <button 
              className="btn btn-outline"
              onClick={() => scrollToSection('results')}
            >
              See Results
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="centrifuge-visualization">
            <div className="rotor">
              <div className="tube"></div>
              <div className="tube"></div>
              <div className="tube"></div>
              <div className="tube"></div>
              <div className="tube"></div>
              <div className="tube"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

