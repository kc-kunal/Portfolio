import React, { useState, useEffect } from 'react';
import { BrandLogoIcon } from './SectionIcons';
import '../styles/navbar.css';

const NAV_ITEMS = [
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'highlights', label: 'Highlights' }
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const ids = ['about', 'skills', 'projects', 'experience', 'highlights', 'contact'];
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240 && rect.bottom >= 160) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="aman-header">
      <a href="#hero" className="aman-brand" aria-label="Kunal Choudhary Portfolio Home">
        <BrandLogoIcon />
        <span className="aman-brand-text">
          <span className="aman-brand-title">kunal.dev</span>
          <span className="aman-brand-sub">portfolio</span>
        </span>
      </a>

      <div className="aman-header-right">
        <nav className="aman-nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`aman-nav-link patrick-stamp patrick-underline ${
                activeSection === item.id ? 'is-active' : ''
              }`}
            >
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <a href="#contact" className="aman-grad-border-btn" aria-label="Contact Kunal Choudhary">
          <span className="aman-grad-border-inner">
            <i className="bi bi-chat-dots-fill"></i>
            <span className="aman-nav-contact-label">Contact</span>
          </span>
        </a>
      </div>
    </header>
  );
}
