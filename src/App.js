import React from 'react';
import './App.css';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ProductOverview from './components/ProductOverview';
import HowItWorks from './components/HowItWorks';
import TechnicalSpecs from './components/TechnicalSpecs';
import Applications from './components/Applications';
import ProjectTimeline from './components/ProjectTimeline';
import SimulationSection from './components/SimulationSection';
import ResultsSection from './components/ResultsSection';
import AnalysisSection from './components/AnalysisSection';
import SafetyCompliance from './components/SafetyCompliance';
import Advantages from './components/Advantages';
import Conclusion from './components/Conclusion';
import FinalCTA from './components/FinalCTA';

function App() {
  return (
    <div className="App">
      <Navigation />
      <Hero />
      <ProductOverview />
      <HowItWorks />
      <TechnicalSpecs />
      <Applications />
      <ProjectTimeline />
      <SimulationSection />
      <ResultsSection />
      <AnalysisSection />
      <SafetyCompliance />
      <Advantages />
      <Conclusion />
      <FinalCTA />
    </div>
  );
}

export default App;

