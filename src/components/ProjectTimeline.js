import React from 'react';
import './SectionStyles.css';
import './ProjectTimeline.css';

const ProjectTimeline = () => {
  const phases = [
    {
      phase: 'Phase 1',
      title: 'Problem Definition',
      description: 'Need for a low-cost, safe, educational centrifuge.'
    },
    {
      phase: 'Phase 2',
      title: 'Research & Theory',
      description: 'Study of centrifugal force, angular velocity, and separation mechanics.'
    },
    {
      phase: 'Phase 3',
      title: 'Conceptual Design',
      description: 'Rotor geometry selection and motor specifications.'
    },
    {
      phase: 'Phase 4',
      title: 'Simulation & Modeling',
      description: 'Stress, motion, and vibration simulations.'
    },
    {
      phase: 'Phase 5',
      title: 'Prototype Development',
      description: 'Assembly using lightweight, durable materials.'
    },
    {
      phase: 'Phase 6',
      title: 'Testing & Calibration',
      description: 'Speed stability, vibration measurement, separation performance.'
    },
    {
      phase: 'Phase 7',
      title: 'Results & Optimization',
      description: 'Data analysis and performance improvement.'
    }
  ];

  return (
    <section id="timeline" className="section">
      <div className="container">
        <h2 className="section-title">🕒 Development Timeline</h2>
        <div className="timeline-container">
          {phases.map((item, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-phase">{item.phase}</div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectTimeline;

