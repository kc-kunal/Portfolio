import React from 'react';

export default function Footer({ profile, contactInfo }) {
  return (
    <footer className="aman-footer">
      <div className="aman-footer-top">
        <div>
          <p className="mb-1 text-white" style={{ fontSize: '1rem', fontWeight: 600 }}>
            Crafted By {profile.name}
          </p>
          <p className="mb-0" style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            Built with React 18, Vite, Bootstrap Icons &amp; Custom CSS Architecture
          </p>
        </div>

        <a
          href="#hero"
          className="aman-footer-badge patrick-pop-trigger"
          aria-label="Back to top"
        >
          <span>WordPress &bull; PHP &bull; React</span>
          <span className="patrick-pop-badge" aria-hidden="true">
            &#10084;&#65039;
          </span>
        </a>
      </div>

      <div className="aman-footer-bottom">
        &copy; {new Date().getFullYear()} {profile.name} &mdash; {contactInfo.location} &bull; {contactInfo.availability}
      </div>
    </footer>
  );
}
