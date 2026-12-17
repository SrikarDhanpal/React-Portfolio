import React, { useState } from 'react';
import { isPlaceholder, moreProjects, projects } from '../data/portfolio';
import SectionHeader from './SectionHeader';

function RepoLink({ href, className = 'github-code-link', label = 'Source code' }) {
  if (href === 'PRIVATE') {
    return (
      <span className="repo-private">
        <i className="fa-solid fa-lock" aria-hidden="true"></i> Private repository
      </span>
    );
  }
  if (isPlaceholder(href)) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      <i className="fa-brands fa-github" aria-hidden="true"></i> {label}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

function Sticker({ sticker, className = '' }) {
  if (!sticker) return null;
  return (
    <span className={`sticker ${className}`} aria-hidden="true">
      <i className={sticker.icon}></i>
      <span>{sticker.label}</span>
    </span>
  );
}

function TechList({ items, label = 'Tech stack' }) {
  return (
    <ul className="project-tech-stack" aria-label={label}>
      {items.map((t) => <li key={t} className="project-tag">{t}</li>)}
    </ul>
  );
}

function FeaturedProject({ project }) {
  return (
    <article className="featured-project neu-card" aria-labelledby={`${project.id}-title`}>
      <Sticker sticker={project.sticker} className="sticker-lg" />
      <div className="featured-head">
        <p className="featured-badge"><i className="fa-solid fa-star" aria-hidden="true"></i> Featured project</p>
        <p className="project-category">{project.category}</p>
        <h3 className="featured-title" id={`${project.id}-title`}>{project.title}</h3>
        <p className="featured-summary">{project.summary}</p>
      </div>

      <div className="featured-body">
        <div className="featured-block">
          <h4>The problem</h4>
          <p>{project.problem}</p>
        </div>

        <div className="featured-block featured-arch">
          <h4>Architecture &amp; flow</h4>
          <ol className="pipeline" aria-label={`${project.title} steps`}>
            {project.flow.map((step, i) => (
              <li key={step.label} className="pipeline-step">
                <span className="pipeline-icon"><i className={step.icon} aria-hidden="true"></i></span>
                <span className="pipeline-text">
                  <strong><span className="pipeline-index">{i + 1}</span> {step.label}</strong>
                  <span>{step.detail}</span>
                </span>
              </li>
            ))}
          </ol>
          {project.evalFlow && (
            <div className="pipeline-eval">
              <span className="pipeline-icon"><i className={project.evalFlow.icon} aria-hidden="true"></i></span>
              <span className="pipeline-text">
                <strong>{project.evalFlow.label}</strong>
                <span>{project.evalFlow.detail}</span>
              </span>
            </div>
          )}
        </div>

        <div className="featured-block">
          <h4>What I built</h4>
          <ul className="project-bullets">
            {project.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>

        <div className="featured-footer">
          <TechList items={project.tech} />
          <RepoLink href={project.github} className="btn btn-secondary btn-sm" label="Source code" />
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  const detailsId = `${project.id}-details`;

  return (
    <article className={`project-card neu-card ${open ? 'project-expanded' : ''}`} aria-labelledby={`${project.id}-title`}>
      <Sticker sticker={project.sticker} />
      {project.image ? (
        <div className="project-img-container">
          <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" decoding="async" width="900" height="900" />
        </div>
      ) : project.flowSimple ? (
        <ol className="mini-flow" aria-label={`Workflow: ${project.flowSimple.join(', then ')}`}>
          {project.flowSimple.map((step) => <li key={step}>{step}</li>)}
        </ol>
      ) : null}

      <div className="project-content">
        <p className="project-category">{project.category}</p>
        <h3 className="project-title" id={`${project.id}-title`}>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <TechList items={project.tech} />

        <div className="project-details" id={detailsId} hidden={!open}>
          <ul className="project-bullets">
            {project.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>

        <div className="project-footer">
          <button
            className="project-details-toggle"
            type="button"
            aria-expanded={open}
            aria-controls={detailsId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Hide details' : 'Details'}
            <i className={`fa-solid ${open ? 'fa-chevron-up' : 'fa-chevron-down'}`} aria-hidden="true"></i>
          </button>
          <RepoLink href={project.github} />
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding" aria-labelledby="projects-title">
      <SectionHeader
        id="projects-title"
        eyebrow="Data · Agents · Automation"
        title="Selected Projects"
        intro="Pipelines, agentic AI and full-stack work — starting with a real-time streaming pipeline for Indian transport delays and the Airflow pipeline that keeps a RAG knowledge base fresh."
      />

      {featured.map((p) => <FeaturedProject key={p.id} project={p} />)}

      <div className="projects-grid">
        {rest.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>

      <details className="more-projects neu-card" open>
        <summary>
          <span>More projects</span>
          <span className="more-count">{moreProjects.length}</span>
          <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
        </summary>
        <ul className="more-list">
          {moreProjects.map((p) => (
            <li key={p.title} className="more-item">
              <span className="more-icon" aria-hidden="true"><i className={p.sticker ? p.sticker.icon : 'fa-solid fa-code'}></i></span>
              <div className="more-body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <p className="more-tech">{p.tech.join(' · ')}</p>
              </div>
              <RepoLink href={p.github} label="Source code" />
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

export default Projects;
