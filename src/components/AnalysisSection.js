import React from 'react';
import './SectionStyles.css';
import './AnalysisSection.css';

const AnalysisSection = () => {
  return (
    <section id="analysis" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Analysis Section</h2>

        <div className="analysis-grid">
          <div className="analysis-card">
            <h3 className="card-title">🔬 Theoretical Analysis</h3>
            <div className="formula-container">
              <div className="formula-label">Centrifugal force is calculated using:</div>
              <div className="formula">
                F = mω²r
              </div>
              <p>Where:</p>
              <ul className="formula-vars">
                <li><strong>m</strong> = mass</li>
                <li><strong>ω</strong> = angular velocity</li>
                <li><strong>r</strong> = rotor radius</li>
              </ul>
            </div>
            <p>
              The Relative Centrifugal Force (RCF) depends on RPM and rotor radius, confirming that higher speeds produce stronger separation forces.
            </p>
          </div>

          <div className="analysis-card">
            <h3 className="card-title">🔬 Simulation vs Experimental Analysis</h3>
            <ul className="feature-list">
              <li>Simulation results closely match experimental data.</li>
              <li>Minor deviations are due to friction, air resistance, and motor losses.</li>
              <li>Assumptions include perfect balance and rigid rotor behavior.</li>
            </ul>
          </div>

          <div className="analysis-card">
            <h3 className="card-title">🔬 Performance Analysis</h3>
            <ul className="feature-list">
              <li>High separation efficiency achieved at moderate RPM.</li>
              <li>Low vibration ensures safe operation.</li>
              <li>Energy consumption remains minimal.</li>
            </ul>
          </div>

          <div className="analysis-card">
            <h3 className="card-title">🔬 Limitations</h3>
            <ul className="feature-list">
              <li>Limited sample volume.</li>
              <li>Maximum RPM constrained by material strength.</li>
              <li>Manual tube balancing required.</li>
            </ul>
          </div>

          <div className="analysis-card">
            <h3 className="card-title">🔬 Optimization Opportunities</h3>
            <ul className="feature-list">
              <li>Improved rotor geometry</li>
              <li>Enhanced motor control</li>
              <li>Active vibration damping</li>
              <li>Digital RPM feedback system</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnalysisSection;

