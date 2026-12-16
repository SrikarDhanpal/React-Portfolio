import React, { useState } from 'react';
import { contact, profile, socials } from '../data/portfolio';
import SectionHeader from './SectionHeader';

const gmailUrl = (subject, body) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const mailtoUrl = (subject, body) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const EMPTY_FORM = { name: '', email: '', message: '' };

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [lastLinks, setLastLinks] = useState({ gmail: '', mailto: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const subject = `Portfolio message from ${form.name}`;
    const body = `Hi ${profile.firstName},\n\n${form.message}\n\n-------------------------------\nSender information:\nName: ${form.name}\nEmail: ${form.email}`;
    const links = { gmail: gmailUrl(subject, body), mailto: mailtoUrl(subject, body) };
    setLastLinks(links);

    // Open a pre-filled Gmail draft in a new tab.
    window.open(links.gmail, '_blank', 'noopener,noreferrer');

    // Also send the message to the form backend as a backup.
    try {
      await fetch(contact.getformEndpoint, {
        method: 'POST',
        body: new FormData(e.target),
        headers: { Accept: 'application/json' },
      });
    } catch {
      // Backup delivery is best-effort; the Gmail draft is the primary path.
    } finally {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }
  };

  const directSubject = 'Inquiry from portfolio';
  const directBody = `Hi ${profile.firstName},\n\n`;

  return (
    <section id="contact" className="section-padding" aria-labelledby="contact-title">
      <SectionHeader id="contact-title" eyebrow="Let's connect" title="Get In Touch" />

      <div className="contact-wrapper">
        <article className="contact-info-panel glass-card">
          <h3>Reach out directly</h3>
          <p className="contact-lead-text">{contact.lead}</p>

          <ul className="contact-items-list">
            <li>
              <a href={gmailUrl(directSubject, directBody)} target="_blank" rel="noopener noreferrer" className="contact-item">
                <span className="contact-icon-wrapper"><i className="fa-solid fa-envelope" aria-hidden="true"></i></span>
                <span>
                  <span className="contact-label">Email (Gmail)</span>
                  <span className="contact-value">{profile.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={mailtoUrl(directSubject, directBody)} className="contact-item">
                <span className="contact-icon-wrapper"><i className="fa-solid fa-paper-plane" aria-hidden="true"></i></span>
                <span>
                  <span className="contact-label">Default mail app</span>
                  <span className="contact-value">{profile.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={profile.phoneHref} className="contact-item">
                <span className="contact-icon-wrapper"><i className="fa-solid fa-phone" aria-hidden="true"></i></span>
                <span>
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">{profile.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={profile.website} target="_blank" rel="noopener noreferrer" className="contact-item">
                <span className="contact-icon-wrapper"><i className="fa-solid fa-globe" aria-hidden="true"></i></span>
                <span>
                  <span className="contact-label">Website</span>
                  <span className="contact-value">{profile.websiteLabel}</span>
                </span>
              </a>
            </li>
          </ul>

          <div className="contact-social-links">
            <p className="social-heading">Profiles</p>
            <div className="social-btns">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="social-badge">
                  <i className={s.icon} aria-hidden="true"></i> {s.label}
                </a>
              ))}
            </div>
          </div>
        </article>

        <article className="contact-form-panel glass-card">
          <h3>Send a message</h3>

          {formSubmitted ? (
            <div className="form-success-msg" role="status">
              <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
              <h4>Gmail draft opened</h4>
              <p>A Gmail compose window was opened with your message to <strong>{profile.email}</strong>.</p>
              <p className="form-success-note">
                If you're asked to sign in, sign into Gmail and press <strong>Send</strong>. Pop-up blocked? Use a button below.
              </p>
              <div className="form-success-actions">
                <a href={lastLinks.gmail} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                  <i className="fa-brands fa-google" aria-hidden="true"></i> Re-open Gmail
                </a>
                <a href={lastLinks.mailto} className="btn btn-secondary btn-sm">
                  <i className="fa-solid fa-envelope" aria-hidden="true"></i> Open mail app
                </a>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => { setFormSubmitted(false); setForm(EMPTY_FORM); }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form action={contact.getformEndpoint} method="POST" onSubmit={handleSubmit} className="custom-contact-form">
              <div className="form-group">
                <label htmlFor="name">Your name</label>
                <input type="text" name="name" id="name" autoComplete="name" value={form.name} onChange={handleChange} required placeholder="Jane Doe" className="form-input" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input type="email" name="email" id="email" autoComplete="email" value={form.email} onChange={handleChange} required placeholder="jane@example.com" className="form-input" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea name="message" id="message" value={form.message} onChange={handleChange} required rows="5" placeholder={`Hello ${profile.firstName}, I'd like to talk about...`} className="form-input"></textarea>
              </div>
              <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
                {isSubmitting
                  ? <><i className="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Preparing Gmail…</>
                  : <><i className="fa-brands fa-google" aria-hidden="true"></i> Send via Gmail</>}
              </button>
            </form>
          )}
        </article>
      </div>
    </section>
  );
}

export default Contact;
