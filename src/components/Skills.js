import React from 'react';
import { skillCategories } from '../data/portfolio';
import SectionHeader from './SectionHeader';

function Skills() {
  return (
    <section id="skills" className="section-padding" aria-labelledby="skills-title">
      <SectionHeader id="skills-title" eyebrow="Data · AI · Engineering" title="Skills & Tooling" />
      <div className="skills-grid">
        {skillCategories.map((cat, i) => (
          <article key={cat.category} className={`skills-category-card glass-card ${i === 0 ? 'is-highlight' : ''}`}>
            <div className="cat-header">
              <span className="cat-icon"><i className={cat.icon} aria-hidden="true"></i></span>
              <h3>{cat.category}</h3>
            </div>
            <ul className="skills-tags-container">
              {cat.skills.map((skill) => <li key={skill} className="skill-chip">{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
