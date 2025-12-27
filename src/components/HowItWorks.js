import React from 'react';
import './SectionStyles.css';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      title: "Sample Placement",
      description: "Samples are placed symmetrically inside the rotor tubes."
    },
    {
      number: 2,
      title: "Rotation",
      description: "The motor rotates the rotor at high speed (RPM)."
    },
    {
      number: 3,
      title: "Centrifugal Force",
      description: "Centrifugal force acts on the samples."
    },
    {
      number: 4,
      title: "Separation",
      description: "Denser particles move outward while lighter components remain closer to the center."
    },
    {
      number: 5,
      title: "Deceleration",
      description: "The system safely decelerates and stops after the set time."
    }
  ];

  return (
    <section id="how-it-works" className="section section-alt">
      <div className="container">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-container">
          {steps.map((step) => (
            <div key={step.number} className="step-card">
              <div className="step-number">{step.number}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
        <div className="section-content">
          <p>
            This process enables effective separation based on <strong>mass and density differences</strong>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

