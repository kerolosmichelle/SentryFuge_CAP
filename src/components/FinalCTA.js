import React from 'react';
import './SectionStyles.css';
import './FinalCTA.css';

const FinalCTA = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="contact" className="section section-alt final-cta">
      <div className="container">
        <h2 className="section-title">Get Started</h2>
        <p className="section-subtitle">
          Explore our comprehensive resources and documentation
        </p>
        <div className="cta-buttons">
          <button 
            className="btn btn-primary"
            onClick={() => alert('Download Full Datasheet - Coming Soon!')}
          >
            Download Full Datasheet
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => scrollToSection('simulation')}
          >
            View Simulation Models
          </button>
          <button 
            className="btn btn-outline"
            onClick={() => scrollToSection('results')}
          >
            Explore Experimental Results
          </button>
          <button 
            className="btn btn-outline"
            onClick={() => alert('Contact for Academic or Educational Use - Coming Soon!')}
          >
            Contact for Academic Use
          </button>
        </div>
        <div className="footer-note">
          <p>🧪 Mini Scientific Centrifuge - Compact, Educational & Laboratory-Grade Separation System</p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;

