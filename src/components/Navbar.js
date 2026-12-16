import React, { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/portfolio';

function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the nav link for the section currently in view.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setIsMobileOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileOpen]);

  const closeMenu = () => setIsMobileOpen(false);

  return (
    <header className={`navbar-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <a href="#home" className="logo" onClick={closeMenu} aria-label={`${profile.name} — back to top`}>
        <span className="logo-mark" aria-hidden="true">SD</span>
        <span className="logo-words"><span className="logo-text">{profile.firstName.toUpperCase()}</span> {profile.lastName.toUpperCase()}</span>
      </a>

      <button
        className="mobile-toggle"
        type="button"
        onClick={() => setIsMobileOpen((open) => !open)}
        aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMobileOpen}
        aria-controls="primary-navigation"
      >
        <i className={isMobileOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} aria-hidden="true"></i>
      </button>

      <nav id="primary-navigation" aria-label="Primary" className={`nav-menu ${isMobileOpen ? 'active' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={closeMenu}
            className={activeId === link.href ? 'is-active' : undefined}
            aria-current={activeId === link.href ? 'location' : undefined}
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" className="nav-contact-btn" onClick={closeMenu}>Contact</a>
      </nav>
    </header>
  );
}

export default Navbar;
