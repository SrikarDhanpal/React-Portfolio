import React, { useEffect, useState } from 'react';
import { profile, socials } from '../data/portfolio';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useTypewriter(words) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(prefersReducedMotion() ? words[0] : '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const word = words[index];
    let timer;
    if (!isDeleting && text !== word) {
      timer = setTimeout(() => setText(word.slice(0, text.length + 1)), 70);
    } else if (!isDeleting && text === word) {
      timer = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && text !== '') {
      timer = setTimeout(() => setText(word.slice(0, text.length - 1)), 35);
    } else {
      setIsDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    }
    return () => clearTimeout(timer);
  }, [text, isDeleting, index, words]);

  return text;
}

function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section className="home" id="home" aria-labelledby="hero-title">
      <div className="hero-orbs" aria-hidden="true"><span></span><span></span><span></span></div>
      <div className="hero-container">
        <div className="home-content">
          <p className="badge-status">
            <span className="status-dot" aria-hidden="true"></span> {profile.availability}
          </p>
          <h1 id="hero-title">
            Hi, I'm <span className="highlight-name">{profile.name}</span>
          </h1>
          <p className="hero-role">{profile.headline}</p>
          <p className="typing-container">
            <span className="visually-hidden">I build {profile.roles.join(', ')}.</span>
            <span aria-hidden="true">
              I build <span className="typing-text">{typed}</span><span className="cursor">|</span>
            </span>
          </p>

          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-cta-buttons">
            <a href="#projects" className="btn btn-primary">
              View projects <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
            </a>
            <a href={profile.resumePdf} className="btn btn-secondary" download={profile.resumeDownloadName}>
              <i className="fa-solid fa-download" aria-hidden="true"></i> Download resume
            </a>
          </div>

          <ul className="social-icons" aria-label="Profiles">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`} title={s.label}>
                  <i className={s.icon} aria-hidden="true"></i>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} title="Email">
                <i className="fa-solid fa-envelope" aria-hidden="true"></i>
              </a>
            </li>
          </ul>
        </div>

        <div className="home-img-wrapper">
          <div className="img-backdrop" aria-hidden="true"></div>
          <div className="home-img">
            <span className="home-img-ring" aria-hidden="true"></span>
            <picture>
              <source srcSet={profile.photo.webp} type="image/webp" />
              <img src={profile.photo.jpg} alt={profile.photo.alt} width="720" height="720" fetchPriority="high" />
            </picture>
          </div>
          {profile.highlights.map((h, i) => (
            <div key={h.title} className={`stat-card stat-card-${i + 1}`}>
              <i className={h.icon} aria-hidden="true"></i>
              <div>
                <strong>{h.title}</strong>
                <span>{h.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
