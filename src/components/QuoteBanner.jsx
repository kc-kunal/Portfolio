import React from 'react';

/**
 * Full-bleed contrast quote banner matching portfolio.amanjag.dev (#banner & #highlights).
 * Supports variant="gradient" (pink-to-purple) or variant="white" (high-contrast white band).
 */
export default function QuoteBanner({ id, variant = 'gradient', eyebrow, source, body }) {
  const isWhite = variant === 'white';

  return (
    <section
      id={id}
      data-scroll-track=""
      className={isWhite ? 'aman-banner-white' : 'aman-banner-gradient'}
    >
      <div className="aman-container">
        <div className="aman-banner-grid">
          <div className="wodniack-wipe">
            <p
              className="m-0"
              style={{
                fontSize: '1.25rem',
                fontWeight: 600,
                color: isWhite ? '#000000' : '#ffffff'
              }}
            >
              {eyebrow}
            </p>
            <p
              className="mt-2 mb-0 font-serif-display fst-italic"
              style={{
                fontSize: '1rem',
                color: isWhite ? '#3f3f46' : 'rgba(255, 255, 255, 0.9)'
              }}
            >
              {source}
            </p>
          </div>

          <div className="wodniack-reveal wodniack-delay-1">
            <p
              className="aman-banner-quote-text"
              style={{ color: isWhite ? '#3f3f46' : '#ffffff' }}
            >
              &ldquo;{body}&rdquo;
            </p>
            <a
              href="#contact"
              className={`aman-banner-source-link patrick-stamp ${
                isWhite ? 'patrick-stamp--amber' : 'patrick-stamp--white'
              }`}
              style={{ color: isWhite ? '#000000' : '#ffffff' }}
            >
              <span>Let&apos;s build something fast together &rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
