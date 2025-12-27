import React from 'react';
import './SectionStyles.css';
import './TechnicalSpecs.css';

const TechnicalSpecs = () => {
  const specs = [
    { parameter: 'Maximum Speed', value: '6,000 – 12,000 RPM' },
    { parameter: 'Maximum RCF', value: 'Up to 7,000 g' },
    { parameter: 'Tube Capacity', value: '6 × 1.5 mL / 2 mL' },
    { parameter: 'Rotor Type', value: 'Fixed-angle rotor' },
    { parameter: 'Power Supply', value: 'DC Motor, Low Voltage' },
    { parameter: 'Noise Level', value: '< 55 dB' },
    { parameter: 'Materials', value: 'ABS Housing, Aluminum Rotor' },
    { parameter: 'Safety', value: 'Lid-lock, imbalance protection' },
    { parameter: 'Dimensions', value: 'Compact desktop size' }
  ];

  return (
    <section id="specs" className="section">
      <div className="container">
        <h2 className="section-title">Technical Specifications</h2>
        <div className="specs-table-container">
          <table className="specs-table">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {specs.map((spec, index) => (
                <tr key={index}>
                  <td className="spec-parameter">{spec.parameter}</td>
                  <td className="spec-value">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default TechnicalSpecs;

