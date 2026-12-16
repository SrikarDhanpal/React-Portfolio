import React from 'react';
import { about } from '../data/portfolio';
import SectionHeader from './SectionHeader';

function About() {
  return (
    <section id="about" className="section-padding" aria-labelledby="about-title">
      <SectionHeader id="about-title" eyebrow="About me" title="Data, AI & the engineering in between" />
      <div className="about-grid">
        <div className="about-text">
          {about.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        </div>
        <ul className="focus-grid" aria-label="Focus areas">
          {about.focus.map((f) => (
            <li key={f.title} className="focus-card glass-card">
              <i className={f.icon} aria-hidden="true"></i>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default About;
