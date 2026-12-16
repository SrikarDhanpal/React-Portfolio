import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import Skills from './Skills';
import Experience from './Experience';
import Resume from './Resume';
import Education from './Education';
import Contact from './Contact';
import Footer from './Footer';
import useReveal from './useReveal';

function PortfolioPage() {
  useReveal();

  return (
    <div className="portfolio-app-root">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Resume />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default PortfolioPage;
