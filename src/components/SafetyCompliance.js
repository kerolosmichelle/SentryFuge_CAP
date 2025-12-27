import React from 'react';
import './SectionStyles.css';
import './SafetyCompliance.css';

const SafetyCompliance = () => {
  const safetyFeatures = [
    'Automatic lid-lock during operation',
    'Emergency stop feature',
    'Over-speed protection',
    'Designed according to laboratory safety guidelines',
    'Suitable for supervised educational use'
  ];

  return (
    <section id="safety" className="section">
      <div className="container">
        <h2 className="section-title">Safety & Compliance</h2>
        <div className="safety-grid">
          {safetyFeatures.map((feature, index) => (
            <div key={index} className="safety-card">
              <div className="safety-icon">🛡️</div>
              <p>{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SafetyCompliance;

