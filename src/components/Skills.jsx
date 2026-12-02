import React, { useState } from 'react';
import { CirclesSectionIcon } from './SectionIcons';
import '../styles/skills.css';

export default function Skills({ skillIntro, stackFilters, workStack }) {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <section id="skills" data-scroll-track="" className="aman-section aman-container">
      <div className="wodniack-wipe">
        <CirclesSectionIcon />
        <h3 className="aman-section-h3">My Skills</h3>
      </div>

      {/* Intro Row (1fr 2fr) */}
      <div className="aman-grid-asymmetric">
        <div className="wodniack-reveal wodniack-delay-1">
          <p className="aman-lead">{skillIntro.lead}</p>
          <p className="aman-lead-italic mb-0">{skillIntro.accent}</p>
        </div>

        <div className="wodniack-reveal wodniack-delay-2">
          {skillIntro.paragraphs.map((para, idx) => (
            <p
              key={idx}
              className="aman-body"
              style={{ marginBottom: idx === skillIntro.paragraphs.length - 1 ? 0 : '16px' }}
            >
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* Filter Pills Row (1fr 2fr) */}
      <div className="aman-skills-row wodniack-reveal wodniack-delay-1">
        <div className="aman-skills-label">
          <span>Skills</span>
          <i className="bi bi-arrow-right" aria-hidden="true"></i>
        </div>

        <nav className="aman-skills-pills" aria-label="Skill category filter">
          {stackFilters.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveFilter(cat.id)}
              className={`aman-skill-pill ${activeFilter === cat.id ? 'is-active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Work Stack Grid Row (1fr 2fr) — matching amanjag.dev highlight-in-place behavior */}
      <div className="aman-skills-row wodniack-reveal wodniack-delay-2">
        <div className="aman-skills-label">
          <span>Work Stack</span>
          <i className="bi bi-arrow-right" aria-hidden="true"></i>
        </div>

        <div className="aman-stack-grid">
          {workStack.map((item) => {
            const isAll = activeFilter === 'all';
            const isMatch = isAll || item.category === activeFilter;
            const stateClass = isAll
              ? ''
              : isMatch
              ? 'is-highlighted'
              : 'is-dimmed';

            return (
              <div key={item.name} className={`aman-stack-item ${stateClass}`}>
                <i className={`bi ${item.icon}`} aria-hidden="true"></i>
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
