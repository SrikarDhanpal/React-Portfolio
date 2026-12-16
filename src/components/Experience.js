import React from 'react';
import { experience } from '../data/portfolio';
import SectionHeader from './SectionHeader';

function Experience() {
  return (
    <section id="experience" className="section-padding" aria-labelledby="experience-title">
      <SectionHeader id="experience-title" eyebrow="Professional background" title="Experience" />
      <ol className="timeline">
        {experience.map((exp) => (
          <li key={exp.company} className="timeline-item">
            <span className="timeline-dot" aria-hidden="true"></span>
            <article className="experience-card glass-card">
              <header className="exp-card-header">
                <div>
                  <h3 className="company-name">{exp.company}</h3>
                  <p className="role-title">{exp.role}</p>
                </div>
                <div className="exp-meta">
                  <span className="duration-badge"><i className="fa-regular fa-calendar-days" aria-hidden="true"></i> {exp.duration}</span>
                  <span className="location-text"><i className="fa-solid fa-location-dot" aria-hidden="true"></i> {exp.location}</span>
                </div>
              </header>
              <ul className="exp-highlights-list">
                {exp.highlights.map((point) => <li key={point}>{point}</li>)}
              </ul>
              {exp.tech.length > 0 && (
                <ul className="tags-wrapper" aria-label="Technologies">
                  {exp.tech.map((t) => <li key={t} className="tech-pill">{t}</li>)}
                </ul>
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Experience;
