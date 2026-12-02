import React from 'react';
import { TrianglesSectionIcon } from './SectionIcons';

/**
 * 3-column unboxed highlights grid matching portfolio.amanjag.dev's #achievements section.
 */
export default function Highlights({ highlights }) {
  return (
    <section id="highlights" data-scroll-track="" className="aman-section aman-container">
      <div className="wodniack-wipe">
        <TrianglesSectionIcon />
        <h3 className="aman-section-h3">Highlights</h3>
      </div>

      <div className="aman-highlights-grid">
        {highlights.map((item, idx) => (
          <div
            key={item.id}
            className={`wodniack-reveal wodniack-delay-${(idx % 3) + 1}`}
          >
            <h4 className="aman-highlight-title">{item.title}</h4>
            <p className="aman-highlight-sub">{item.subtitle}</p>
            <p className="aman-highlight-detail">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
