import React from 'react';
import './SectionStyles.css';
import './SimulationSection.css';

const SimulationSection = () => {
  const simulations = [
    'Rotational motion simulation',
    'Centrifugal force distribution',
    'Stress & deformation analysis (FEA)',
    'Vibration and balance analysis',
    'Thermal motor behavior (optional)'
  ];

  const tools = [
    'SolidWorks Simulation',
    'MATLAB / Python Modeling',
    'Physics-based analytical calculations'
  ];

  const outcomes = [
    'Uniform stress distribution below material limits',
    'Stable rotation at maximum RPM',
    'Minimal vibration under balanced conditions'
  ];

  return (
    <section id="simulation" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Simulation Section</h2>
        <p className="section-content">
          To validate the design before fabrication, multiple simulations were performed.
        </p>

        <div className="simulation-grid">
          <div className="simulation-card">
            <h3 className="card-title">Simulations Conducted:</h3>
            <ul className="feature-list">
              {simulations.map((sim, index) => (
                <li key={index}>{sim}</li>
              ))}
            </ul>
          </div>

          <div className="simulation-card">
            <h3 className="card-title">Tools Used:</h3>
            <ul className="feature-list">
              {tools.map((tool, index) => (
                <li key={index}>{tool}</li>
              ))}
            </ul>
          </div>

          <div className="simulation-card">
            <h3 className="card-title">Simulation Outcomes:</h3>
            <ul className="feature-list">
              {outcomes.map((outcome, index) => (
                <li key={index}>{outcome}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimulationSection;

