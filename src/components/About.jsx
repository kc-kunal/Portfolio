import React from 'react';
import { MixedSectionIcon } from './SectionIcons';
import '../styles/about.css';

export default function About({ profile, contactInfo }) {
  const socialLinks = [
    {
      href: profile.github,
      label: 'GitHub',
      icon: 'bi-github',
      external: true
    },
    {
      href: profile.linkedin,
      label: 'LinkedIn',
      icon: 'bi-linkedin',
      external: true
    },
    {
      href: `mailto:${contactInfo.email}`,
      label: 'Email',
      icon: 'bi-envelope-fill',
      external: false
    },
    {
      href: contactInfo.whatsappLink,
      label: 'WhatsApp',
      icon: 'bi-whatsapp',
      external: true
    },
    {
      href: `tel:${contactInfo.phone}`,
      label: 'Phone',
      icon: 'bi-telephone-fill',
      external: false
    }
  ];

  return (
    <section id="about" data-scroll-track="" className="aman-section aman-container">
      <div className="wodniack-wipe">
        <MixedSectionIcon />
        <h3 className="aman-section-h3">{profile.name}</h3>
      </div>

      <div className="aman-grid-asymmetric">
        {/* Left 1fr Column */}
        <div className="wodniack-reveal wodniack-delay-1">
          <p className="aman-lead">{profile.approachLead}</p>
          <p className="aman-lead-italic mb-0">{profile.approachAccent}</p>
        </div>

        {/* Right 2fr Column */}
        <div className="wodniack-reveal wodniack-delay-2">
          <p className="aman-body mb-0">{profile.bio}</p>

          <div className="aman-social-squares">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                className="aman-social-square"
              >
                <span className="aman-social-square-inner">
                  <i className={`bi ${item.icon}`}></i>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
