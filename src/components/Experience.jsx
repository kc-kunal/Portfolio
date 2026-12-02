import React from 'react';
import { SquaresSectionIcon } from './SectionIcons';
import '../styles/about.css';

export default function Experience({ experience }) {
  return (
    <section id="experience" data-scroll-track="" className="aman-section aman-container">
      <div className="wodniack-wipe">
        <SquaresSectionIcon />
        <h3 className="aman-section-h3">Work Experience</h3>
      </div>

      {experience.map((item) => (
        <div key={item.id} className="aman-grid-asymmetric">
          {/* Left 1fr Column: Role, Company, Vertical Dot+Line Timeline */}
          <div className="aman-exp-left wodniack-reveal wodniack-delay-1">
            <h4 className="aman-exp-role">{item.role}</h4>
            <div className="aman-exp-company">
              {item.company} &bull; {item.location}
            </div>

            <div className="aman-exp-timeline-wrap">
              <div className="aman-exp-line-col" aria-hidden="true">
                <span className="aman-exp-dot" />
                <span className="aman-exp-vline" />
              </div>
              <span className="aman-exp-period">{item.period}</span>
            </div>
          </div>

          {/* Right 2fr Column: Paragraphs & Key Deliverables */}
          <div className="aman-exp-right wodniack-reveal wodniack-delay-2">
            <p>{item.description}</p>
            {item.deliverables.map((deliv, idx) => (
              <p key={idx}>{deliv}</p>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
