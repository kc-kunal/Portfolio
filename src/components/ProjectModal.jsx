import React, { useEffect } from 'react';
import '../styles/modal.css';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop-custom" onClick={onClose}>
      <div
        className="modal-dialog-custom"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          type="button"
          className="modal-close-btn-custom"
          onClick={onClose}
          aria-label="Minimize case study"
        >
          <i className="bi bi-x-lg"></i>
        </button>

        <div className="modal-header-hero">
          {project.desktopVideo ? (
            <video
              src={project.desktopVideo}
              poster={project.image}
              autoPlay
              loop
              muted
              playsInline
              className="modal-header-img"
            />
          ) : (
            <img
              src={project.image}
              alt={project.title}
              className="modal-header-img"
              style={
                project.imagePosition
                  ? { objectPosition: project.imagePosition }
                  : undefined
              }
              onError={(e) => {
                e.target.src =
                  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'><rect width='800' height='400' fill='%2318181b'/><text x='400' y='210' fill='%23f53d90' font-size='32' font-family='sans-serif' font-weight='bold' text-anchor='middle'>Project Architecture</text></svg>";
              }}
            />
          )}
          <div className="modal-header-gradient"></div>
        </div>

        <div className="modal-body-custom">
          <div className="modal-project-category">
            {project.category} &bull; {project.badge}
          </div>
          <h2 id="modal-title" className="modal-project-title">
            {project.title}
          </h2>

          <p className="aman-body mb-4">{project.summary}</p>

          <div className="modal-meta-grid">
            <div>
              <div className="modal-meta-label">My Role</div>
              <div className="modal-meta-value">{project.role}</div>
            </div>
            <div>
              <div className="modal-meta-label">Key Impact</div>
              <div className="modal-meta-value">{project.impact}</div>
            </div>
          </div>

          <h4 className="text-white fw-semibold mb-3" style={{ fontSize: '1.05rem' }}>
            Key Architecture &amp; Implementation
          </h4>
          <ul className="modal-features-list mb-4">
            {project.highlights.map((feat, idx) => (
              <li key={idx}>{feat}</li>
            ))}
          </ul>

          <h4 className="text-white fw-semibold mb-3" style={{ fontSize: '1.05rem' }}>
            Technologies Used
          </h4>
          <div className="d-flex flex-wrap gap-2 mb-4">
            {project.techStack.map((tech, idx) => (
              <span key={idx} className="tech-pill">
                {tech}
              </span>
            ))}
          </div>

          <div className="d-flex flex-wrap gap-3 pt-3 border-top border-secondary border-opacity-25">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="aman-grad-border-btn"
              >
                <span className="aman-grad-border-inner">
                  <span>Live Demo</span>
                  <i className="bi bi-box-arrow-up-right"></i>
                </span>
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="aman-zinc-border-btn"
              >
                <span className="aman-grad-border-inner">
                  <i className="bi bi-github"></i>
                  <span>Source Code</span>
                </span>
              </a>
            )}
            <button
              type="button"
              className="aman-zinc-border-btn ms-auto"
              onClick={onClose}
            >
              <span className="aman-grad-border-inner">Close</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
