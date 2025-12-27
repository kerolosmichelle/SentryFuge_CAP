import React from 'react';
import './SectionStyles.css';

const Advantages = () => {
  const advantages = [
    'Compact & portable design',
    'Scientifically accurate performance',
    'Low power consumption',
    'Easy to use and maintain',
    'Ideal for learning physics & engineering principles',
    'Cost-effective alternative to full-size centrifuges'
  ];

  return (
    <section id="advantages" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Advantages & Key Features</h2>
        <div className="advantages-content">
          <ul className="feature-list">
            {advantages.map((advantage, index) => (
              <li key={index}>{advantage}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Advantages;

