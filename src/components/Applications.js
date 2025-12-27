import React from 'react';
import './SectionStyles.css';

const Applications = () => {
  const applications = [
    'Biology & chemistry labs',
    'Medical and clinical training',
    'Physics and engineering education',
    'Density separation experiments',
    'Demonstration of centrifugal force',
    'STEM competitions and projects'
  ];

  return (
    <section id="applications" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Applications</h2>
        <div className="applications-grid">
          {applications.map((app, index) => (
            <div key={index} className="application-card">
              <div className="app-icon">🔬</div>
              <p>{app}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Applications;

