import React from 'react';
import { profile, socials } from '../data/portfolio';

function Footer() {
  return (
    <footer className="portfolio-footer">
      <p>&copy; {new Date().getFullYear()} {profile.name}. Built with React.</p>
      <ul className="footer-links" aria-label="Profiles">
        {socials.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
              <i className={s.icon} aria-hidden="true"></i>
            </a>
          </li>
        ))}
      </ul>
      <a href="#home" className="back-to-top">Back to top <i className="fa-solid fa-arrow-up" aria-hidden="true"></i></a>
    </footer>
  );
}

export default Footer;
