import React from 'react';
import RunningBorderButton from './RunningBorderButton';
import '../styles/hero.css';

export default function Hero({ profile, contactInfo }) {
  return (
    <section id="hero" data-scroll-track="" className="aman-hero">
      <div className="aman-hero-top">
        {/* Left Headline Column */}
        <div className="aman-hero-left wodniack-wipe">
          <h1 className="aman-hero-h1">hello world</h1>
          <h2 className="aman-hero-h2">
            I design <span className="serif-amp">&amp;</span> craft fast websites for users, that solve your{' '}
            <span className="serif-italic">business tasks</span>
          </h2>
        </div>

        {/* Right Intro Column */}
        <p className="aman-hero-right wodniack-reveal wodniack-delay-1">
          Hello, I&apos;m <strong>Kunal</strong>, a Web Developer specializing in{' '}
          <strong>WordPress Builders, PHP UI &amp; React</strong> — building zero-bloat architectures and
          responsive digital products.
        </p>
      </div>

      {/* Hero CTA Row with prajjo.com 3-layer running-border pill buttons */}
      <div className="aman-hero-cta-row wodniack-reveal wodniack-delay-2">
        <RunningBorderButton href="#projects" variant="brand">
          <span>See Projects</span>
          <i className="bi bi-arrow-right-circle"></i>
        </RunningBorderButton>

        <RunningBorderButton
          href={contactInfo.whatsappLink}
          target="_blank"
          rel="noreferrer"
          variant="whatsapp"
          title="Connect on WhatsApp"
        >
          <i className="bi bi-whatsapp"></i>
          <span>Connect on WhatsApp</span>
        </RunningBorderButton>
      </div>

      <div className="aman-hero-sub-links wodniack-reveal wodniack-delay-3">
        <span>
          <i className="bi bi-geo-alt me-1"></i>
          {profile.location}
        </span>
        <span>&bull;</span>
        <a
          href="#contact"
          className="patrick-stamp patrick-stamp--amber text-decoration-none"
          style={{ color: '#d4d4d8' }}
        >
          <span>{profile.status}</span>
        </a>
      </div>
    </section>
  );
}
