import React, { useState } from 'react';
import DeviceMockup from './DeviceMockup';
import ProjectModal from './ProjectModal';
import { TrianglesSectionIcon } from './SectionIcons';
import '../styles/projects.css';

export default function Projects({ projects }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState(null);

  const activeProject = projects[activeIndex] || projects[0];
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < projects.length - 1;

  const handlePrev = () => {
    if (hasPrev) setActiveIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (hasNext) setActiveIndex((prev) => prev + 1);
  };

  return (
    <section id="projects" data-scroll-track="" className="aman-section aman-container">
      <div className="wodniack-wipe">
        <TrianglesSectionIcon />
        <h3 className="aman-section-h3">Projects</h3>
      </div>

      {/* Main Showcase Area (matching portfolio.amanjag.dev desktop & mobile) */}
      <div className="aman-projects-outer wodniack-stage-3d">
        {hasPrev && (
          <div className="aman-side-arrow-wrap left">
            <button
              type="button"
              className="aman-side-arrow-btn"
              onClick={handlePrev}
              aria-label="Previous project"
            >
              <i className="bi bi-arrow-left"></i>
            </button>
          </div>
        )}

        {hasNext && (
          <div className="aman-side-arrow-wrap right">
            <button
              type="button"
              className="aman-side-arrow-btn"
              onClick={handleNext}
              aria-label="Next project"
            >
              <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        )}

        {/* Dual-Device Composite Stage (click to open case study modal) */}
        <div className="wodniack-stage-card">
          <button
            type="button"
            className="aman-stage-trigger"
            onClick={() => setModalProject(activeProject)}
            aria-label={`Expand ${activeProject.title} details`}
          >
            <div key={activeProject.id} className="aman-stage-anim">
              <DeviceMockup project={activeProject} />
            </div>
          </button>
        </div>

        {/* Bordered Thumbnail Grid Tray */}
        <div className="aman-thumbs-tray" role="tablist" aria-label="Select featured project">
          {projects.map((proj, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`aman-thumb-tile ${isActive ? 'is-active' : ''}`}
                title={proj.title}
              >
                <div className="aman-thumb-tile-inner">
                  <div className="aman-thumb-preview-wrap" aria-hidden="true">
                    <DeviceMockup project={proj} isThumbnail />
                  </div>
                  <span className="aman-thumb-badge">{idx + 1}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Project Details (7fr / 20fr grid) */}
      <div className="aman-project-details wodniack-reveal">
        <div>
          <div className="aman-project-title-row">
            <h4 className="aman-project-title-serif">{activeProject.title}</h4>

            {/* Mobile-only inline prev/next controls (<768px) */}
            <div className="aman-mobile-arrows">
              <button
                type="button"
                className="aman-mobile-arrow-btn"
                onClick={handlePrev}
                disabled={!hasPrev}
                aria-label="Previous project"
              >
                <i className="bi bi-arrow-left"></i>
              </button>
              <button
                type="button"
                className="aman-mobile-arrow-btn"
                onClick={handleNext}
                disabled={!hasNext}
                aria-label="Next project"
              >
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>

          <div className="aman-project-metrics">
            {activeProject.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`aman-metric-item ${
                  idx < activeProject.metrics.length - 1 ? 'has-divider' : ''
                }`}
              >
                <span className="aman-metric-value">{metric.value}</span>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="aman-project-right">
          <div className="aman-project-actions">
            {activeProject.liveDemo && (
              <a
                href={activeProject.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="aman-grad-border-btn"
              >
                <span className="aman-grad-border-inner">
                  <span>Live</span>
                  <i className="bi bi-arrow-up-right"></i>
                </span>
              </a>
            )}

            {activeProject.github && (
              <a
                href={activeProject.github}
                target="_blank"
                rel="noreferrer"
                className="aman-zinc-border-btn"
              >
                <span className="aman-grad-border-inner">
                  <i className="bi bi-github"></i>
                  <span>Code</span>
                </span>
              </a>
            )}

            <button
              type="button"
              onClick={() => setModalProject(activeProject)}
              className="aman-zinc-border-btn"
            >
              <span className="aman-grad-border-inner">
                <i className="bi bi-layers"></i>
                <span>Case Study</span>
              </span>
            </button>

            {activeProject.badge && (
              <span className="aman-project-status-note">{activeProject.badge}</span>
            )}
          </div>

          <p className="aman-body mb-0">{activeProject.summary}</p>
        </div>
      </div>

      {modalProject && (
        <ProjectModal
          project={modalProject}
          onClose={() => setModalProject(null)}
        />
      )}
    </section>
  );
}
