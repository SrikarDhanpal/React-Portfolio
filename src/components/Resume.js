import React from 'react';
import { profile } from '../data/portfolio';
import SectionHeader from './SectionHeader';

function Resume() {
  return (
    <section className="section-padding resume-section" id="resume" aria-labelledby="resume-title">
      <SectionHeader id="resume-title" eyebrow="One page" title="Resume" />
      <article className="resume-card glass-card">
        <div className="resume-card-icon" aria-hidden="true"><i className="fa-solid fa-file-lines"></i></div>
        <div className="resume-card-text">
          <h3>{profile.name} — Resume</h3>
          <p>
            A one-page, ATS-friendly summary of my data engineering, AI and full-stack work:
            the Airflow RAG ingestion pipeline and selected projects, experience at HashedIn by Deloitte
            and Cognizant, skills and education.
          </p>
        </div>
        <div className="resume-card-actions">
          <a className="btn btn-primary" href={profile.resumePdf} download={profile.resumeDownloadName}>
            <i className="fa-solid fa-download" aria-hidden="true"></i> Download resume
          </a>
          <a className="btn btn-secondary" href={profile.resumePdf} target="_blank" rel="noopener noreferrer">
            <i className="fa-solid fa-up-right-from-square" aria-hidden="true"></i> View PDF
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </article>
    </section>
  );
}

export default Resume;
