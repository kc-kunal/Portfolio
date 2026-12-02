import React, { useState } from 'react';
import { TopRightArrowIcon } from './SectionIcons';
import '../styles/contact.css';

const MESSAGE_TEMPLATES = {
  hiring:
    'Hello Kunal, I am reaching out to discuss an exciting opportunity on our team.\n## Position Details:\n\n## Company / Project Details:',
  project:
    'Hello Kunal, I would like to collaborate on a WordPress / PHP / React build.\n## Scope & Timeline:\n\n## Key Features Needed:'
};

export default function Contact({ contactInfo, profile }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(contactInfo.email).catch(() => {});
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  const hasTemplateMessage = formData.message.trim().length > 0;

  return (
    <section id="contact" data-scroll-track="" className="aman-section aman-container">
      <div className="wodniack-wipe">
        <TopRightArrowIcon />
      </div>

      <div className="aman-grid-asymmetric">
        {/* Left 1fr Column */}
        <div className="wodniack-reveal wodniack-delay-1">
          <h3 className="aman-contact-h3">
            It&apos;s time<br />
            to talk!<br />
            Contact me
          </h3>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="aman-contact-email-btn patrick-pop-trigger"
            title="Click to copy email address"
          >
            <span className="patrick-stamp patrick-stamp--amber">
              <span>{contactInfo.email}</span>
            </span>
            <span className={`patrick-pop-badge ${copiedEmail ? 'is-visible' : ''}`}>
              {copiedEmail ? 'Copied!' : 'Copy?'}
            </span>
          </button>

          <div className="aman-contact-pills">
            <a
              href={contactInfo.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="aman-contact-pill"
            >
              <i className="bi bi-whatsapp text-success"></i>
              <span>WhatsApp</span>
            </a>

            <a href={`tel:${contactInfo.phone}`} className="aman-contact-pill">
              <i className="bi bi-telephone-fill"></i>
              <span>{contactInfo.phone}</span>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="aman-contact-pill"
            >
              <i className="bi bi-github"></i>
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="aman-contact-pill"
            >
              <i className="bi bi-linkedin"></i>
              <span>LinkedIn</span>
            </a>

            <span className="aman-contact-pill">
              <i className="bi bi-geo-alt-fill"></i>
              <span>{contactInfo.location}</span>
            </span>
          </div>
        </div>

        {/* Right 2fr Column: Form + Quick-Template Chips */}
        <div className="wodniack-reveal wodniack-delay-2">
          <p className="aman-body mb-0">
            Have a role, WordPress architecture, PHP UI build, or React web app in mind? Drop a note below or email{' '}
            <a
              href={`mailto:${contactInfo.email}`}
              className="patrick-stamp patrick-stamp--amber text-white text-decoration-underline"
            >
              <span>{contactInfo.email}</span>
            </a>
            .
          </p>

          {submitted ? (
            <div className="aman-contact-success mt-4">
              <div className="d-flex align-items-center gap-2 mb-1">
                <i className="bi bi-check-circle-fill fs-5"></i>
                <strong>Message Received!</strong>
              </div>
              <p className="mb-3" style={{ fontSize: '0.92rem' }}>
                Thanks for reaching out, <strong>{formData.name}</strong>. I&apos;ll reply shortly via email or WhatsApp.
              </p>
              <button
                type="button"
                className="aman-template-chip"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', message: '' });
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="aman-form">
              <div className="aman-form-row-2">
                <div>
                  <label htmlFor="contact-name" className="aman-input-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    className="aman-input"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="aman-input-label">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    className="aman-input"
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="aman-input-label">
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  className="aman-textarea"
                  placeholder="Tell me about your project or role..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <div className="aman-template-chips">
                {hasTemplateMessage ? (
                  <button
                    type="button"
                    className="aman-template-chip"
                    onClick={() => setFormData({ ...formData, message: '' })}
                  >
                    Clear Message!
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      className="aman-template-chip"
                      onClick={() =>
                        setFormData({ ...formData, message: MESSAGE_TEMPLATES.hiring })
                      }
                    >
                      Interested In Hiring!
                    </button>
                    <button
                      type="button"
                      className="aman-template-chip"
                      onClick={() =>
                        setFormData({ ...formData, message: MESSAGE_TEMPLATES.project })
                      }
                    >
                      Some Chit-Chat! &#9749;
                    </button>
                  </>
                )}
              </div>

              <div>
                <button type="submit" className="aman-grad-border-btn">
                  <span className="aman-grad-border-inner">
                    <span>Send Message</span>
                    <i className="bi bi-send-fill"></i>
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
