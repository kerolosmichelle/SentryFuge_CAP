import React from 'react';
import './SectionStyles.css';

const ProductOverview = () => {
  return (
    <section id="overview" className="section">
      <div className="container">
        <h2 className="section-title">Product Overview</h2>
        <div className="section-content">
          <p>
            The Mini Scientific Centrifuge is a compact laboratory device used to separate substances of different densities by applying centrifugal force through rapid rotational motion.
          </p>
          <p>
            Unlike traditional large centrifuges, this mini version is optimized for:
          </p>
          <ul className="feature-list">
            <li>Educational environments</li>
            <li>Small laboratory spaces</li>
            <li>Low power consumption</li>
            <li>Safe operation</li>
          </ul>
          <p>
            It demonstrates core principles of <strong>rotational dynamics</strong>, <strong>centripetal acceleration</strong>, and <strong>fluid-particle separation</strong> in a practical and accessible way.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProductOverview;

