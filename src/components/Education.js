import React from 'react';
import { achievements, certifications, education } from '../data/portfolio';
import SectionHeader from './SectionHeader';

function Education() {
  return (
    <section id="education" className="section-padding" aria-labelledby="education-title">
      <SectionHeader id="education-title" eyebrow="Academic foundation" title="Education & Recognition" />

      <div className="education-grid">
        <article className="education-card glass-card">
          <p className="card-badge"><i className="fa-solid fa-graduation-cap" aria-hidden="true"></i> Education</p>
          <h3 className="institution-name">{education.institution}, {education.location}</h3>
          <p className="degree-title">{education.degree}</p>
          <div className="edu-meta">
            <span className="edu-year"><i className="fa-regular fa-calendar-days" aria-hidden="true"></i> {education.duration}</span>
            <span className="edu-cgpa"><i className="fa-solid fa-award" aria-hidden="true"></i> CGPA: <strong>{education.cgpa}</strong></span>
          </div>
          <p className="edu-desc">{education.description}</p>
        </article>

        <article className="certifications-card glass-card">
          <p className="card-badge"><i className="fa-solid fa-certificate" aria-hidden="true"></i> Certifications</p>
          <ul className="certs-grid">
            {certifications.map((cert) => (
              <li key={cert.title} className="cert-item">
                <span className="cert-icon-box"><i className={cert.icon} aria-hidden="true"></i></span>
                <span>{cert.title}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <article className="achievements-card glass-card">
        <p className="card-badge badge-gold"><i className="fa-solid fa-trophy" aria-hidden="true"></i> Achievements</p>
        <ul className="achievements-grid">
          {achievements.map((item) => (
            <li key={item} className="achievement-box">
              <span className="achieve-icon"><i className="fa-solid fa-star" aria-hidden="true"></i></span>
              <p>{item}</p>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}

export default Education;
