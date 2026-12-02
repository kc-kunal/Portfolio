/**
 * Main Application Controller - Kunal Choudhary 3D Studio Portfolio
 * Coordinates 3D Scene, Controls, Recruiter 2D View, Modals & Toast Alerts.
 */

class App {
  constructor() {
    this.scene = null;
    this.controls = null;
    this.minimap = null;
    this.clock = new THREE.Clock();
    this.activeStation = 'entrance';
    this.viewMode = '3d'; // '3d' or 'recruiter'
    this.isPaused = false;

    this.init();
  }

  init() {
    // 1. Initialize 3D Engine
    this.scene = new HouseScene('scene-container');
    this.controls = new WalkthroughControls(this.scene.camera, this.scene.renderer.domElement);
    this.minimap = new MiniMap('minimap-canvas');

    // 2. Setup UI & Event Listeners
    this.setupNavigation();
    this.setupViewModeToggle();
    this.setupAudioToggle();
    this.setupModalEvents();
    this.setupContactForm();
    this.renderRecruiterView();

    // 3. Start Animation Loop
    this.animate();

    // Welcome hint toast
    setTimeout(() => {
      this.showToast('🏠 Welcome to Kunal\'s 3D Penthouse Studio! Use WASD or buttons to explore.');
    }, 1200);
  }

  setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const stationId = btn.getAttribute('data-station');
        window.soundEngine.playClick();
        this.travelToStation(stationId);
      });
      btn.addEventListener('mouseenter', () => {
        window.soundEngine.playHover();
      });
    });
  }

  travelToStation(stationId) {
    const station = PORTFOLIO_DATA.stations.find(s => s.id === stationId);
    if (!station) return;

    this.activeStation = stationId;

    // Update active nav button
    document.querySelectorAll('.nav-btn').forEach(b => {
      if (b.getAttribute('data-station') === stationId) {
        b.classList.add('active');
      } else {
        b.classList.remove('active');
      }
    });

    // Fly camera smoothly
    this.controls.flyToStation(station);
  }

  setupViewModeToggle() {
    const toggleBtn = document.getElementById('view-mode-toggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      window.soundEngine.playClick();
      if (this.viewMode === '3d') {
        this.switchToRecruiterView();
      } else {
        this.switchTo3DView();
      }
    });
  }

  switchToRecruiterView() {
    this.viewMode = 'recruiter';
    this.isPaused = true;
    document.getElementById('scene-container').style.display = 'none';
    document.getElementById('hud-overlay').style.display = 'none';
    document.getElementById('recruiter-view').classList.remove('hidden');

    const toggleBtn = document.getElementById('view-mode-toggle');
    toggleBtn.innerHTML = `<span>🕹️ 3D House Tour</span>`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.showToast('Switched to Executive Recruiter View');
  }

  switchTo3DView() {
    this.viewMode = '3d';
    this.isPaused = false;
    document.getElementById('recruiter-view').classList.add('hidden');
    document.getElementById('scene-container').style.display = 'block';
    document.getElementById('hud-overlay').style.display = 'block';

    const toggleBtn = document.getElementById('view-mode-toggle');
    toggleBtn.innerHTML = `<span>📄 Recruiter View</span>`;
    this.scene.onWindowResize();
    this.showToast('Back in 3D Interactive House Tour');
  }

  setupAudioToggle() {
    const soundBtn = document.getElementById('sound-toggle');
    if (!soundBtn) return;

    soundBtn.addEventListener('click', () => {
      const isMuted = window.soundEngine.toggleMute();
      soundBtn.innerHTML = isMuted ? '🔇' : '🔊';
      soundBtn.title = isMuted ? 'Unmute Sound FX' : 'Mute Sound FX';
      this.showToast(isMuted ? 'Sound Muted' : 'Sound Enabled');
    });
  }

  setupModalEvents() {
    const modalBackdrop = document.getElementById('modal-container');
    const modalClose = document.getElementById('modal-close-btn');

    if (modalClose) {
      modalClose.addEventListener('click', () => this.closeModal());
    }

    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) {
          this.closeModal();
        }
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeModal();
      }
    });
  }

  openStationModal(stationId) {
    const modalContainer = document.getElementById('modal-container');
    const modalBody = document.getElementById('modal-body-content');
    if (!modalContainer || !modalBody) return;

    window.soundEngine.playClick();
    let html = '';

    if (stationId === 'entrance' || stationId === 'about') {
      html = this.renderAboutModal();
    } else if (stationId === 'skills') {
      html = this.renderSkillsModal();
    } else if (stationId === 'projects') {
      html = this.renderProjectsModal();
    } else if (stationId === 'contact') {
      html = this.renderContactModal();
    }

    modalBody.innerHTML = html;
    modalContainer.classList.remove('hidden');
    this.attachModalInteractions();
  }

  openProjectModal(projectId) {
    const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
    if (!project) return;

    const modalContainer = document.getElementById('modal-container');
    const modalBody = document.getElementById('modal-body-content');
    if (!modalContainer || !modalBody) return;

    window.soundEngine.playClick();

    modalBody.innerHTML = `
      <div class="project-modal-card">
        <div class="proj-modal-header">
          <div class="proj-badge">${project.badge}</div>
          <span class="proj-category">${project.category}</span>
          <h2>${project.title}</h2>
          <div class="proj-metric-callout">⚡ ${project.highlightMetric}</div>
        </div>

        <div class="proj-modal-media">
          <img src="${project.image}" alt="${project.title}" class="proj-modal-img" />
        </div>

        <div class="proj-modal-details">
          <h3>Project Summary</h3>
          <p>${project.summary}</p>

          <h3>Core Features & Capabilities</h3>
          <ul class="feature-list">
            ${project.features.map(f => `<li><span class="bullet">✓</span> ${f}</li>`).join('')}
          </ul>

          <h3>Tech Stack & Tooling</h3>
          <div class="tech-pill-grid">
            ${project.techStack.map(t => `<span class="tech-pill">${t}</span>`).join('')}
          </div>

          <div class="proj-modal-actions">
            <button class="btn btn-primary" onclick="window.app.showToast('Opening live demo...')">
              🚀 Explore Live Application
            </button>
            <button class="btn btn-outline" onclick="window.app.copyEmail()">
              ✉️ Inquire About Project
            </button>
          </div>
        </div>
      </div>
    `;

    modalContainer.classList.remove('hidden');
  }

  closeModal() {
    const modalContainer = document.getElementById('modal-container');
    if (modalContainer) {
      modalContainer.classList.add('hidden');
    }
  }

  // --- Modal Content Builders ---
  renderAboutModal() {
    const p = PORTFOLIO_DATA.profile;
    return `
      <div class="about-modal-grid">
        <div class="about-avatar-col">
          <img src="${p.avatar}" alt="${p.name}" class="about-avatar-img" />
          <div class="about-status-chip">🟢 ${p.status}</div>
          <div class="about-info-list">
            <div><strong>Location:</strong> ${p.location}</div>
            <div><strong>Experience:</strong> Web Developer since Feb 2026</div>
            <div><strong>Specialty:</strong> WordPress, PHP UI & React</div>
          </div>
          <button class="btn btn-primary full-width" onclick="window.app.openStationModal('contact')">
            💼 Hire Kunal Choudhary
          </button>
        </div>

        <div class="about-text-col">
          <div class="section-tag">About Me</div>
          <h2>Hi, I'm ${p.name} 👋</h2>
          <p class="lead-text">${p.tagline}</p>
          <p class="body-bio">${p.bio}</p>

          <div class="stats-row">
            ${PORTFOLIO_DATA.stats.map(s => `
              <div class="stat-box">
                <div class="stat-val">${s.value}</div>
                <div class="stat-lbl">${s.label}</div>
              </div>
            `).join('')}
          </div>

          <div class="builder-showcase-box">
            <h4>WordPress Page Builders & Systems Mastered</h4>
            <div class="builder-tags">
              <span class="badge-tag">Bricks Builder</span>
              <span class="badge-tag">Elementor Pro</span>
              <span class="badge-tag">Beaver Builder</span>
              <span class="badge-tag">Divi Builder</span>
              <span class="badge-tag">Gutenberg / FSE</span>
              <span class="badge-tag">Custom Post Types (CPT)</span>
              <span class="badge-tag">Single Post Templates</span>
              <span class="badge-tag">Custom Archive Pages</span>
            </div>
          </div>

          <div class="modal-footer-btns">
            <button class="btn btn-secondary" onclick="window.app.openStationModal('skills')">
              ⚡ Inspect Skills Matrix
            </button>
            <button class="btn btn-outline" onclick="window.app.copyEmail()">
              📋 Copy Email
            </button>
          </div>
        </div>
      </div>
    `;
  }

  renderSkillsModal() {
    return `
      <div class="skills-modal-container">
        <div class="section-tag">Technical Competence</div>
        <h2>Specialized Skills & Technology Stack</h2>
        <p class="section-sub">Comprehensive overview of WordPress page builders, custom CPT architectures, PHP backend UI, React.js and responsive engineering.</p>

        <div class="skills-categories-grid">
          ${PORTFOLIO_DATA.skillCategories.map(cat => `
            <div class="skill-category-card">
              <div class="card-header-row">
                <h3>${cat.category}</h3>
                <span class="category-badge">${cat.badge}</span>
              </div>
              <div class="skill-bars-list">
                ${cat.skills.map(sk => `
                  <div class="skill-item">
                    <div class="skill-item-header">
                      <span class="skill-name"><strong>${sk.name}</strong></span>
                      <span class="skill-pct">${sk.level}%</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-bar" style="width: ${sk.level}%"></div>
                    </div>
                    <div class="skill-highlight">🎯 ${sk.highlight}</div>
                    <div class="skill-desc">${sk.desc}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderProjectsModal() {
    return `
      <div class="projects-modal-container">
        <div class="section-tag">Portfolio Showcase</div>
        <h2>Featured Projects & Case Studies</h2>
        <p class="section-sub">Real-world production web applications, WordPress dynamic architectures, and interactive React solutions.</p>

        <div class="projects-grid">
          ${PORTFOLIO_DATA.projects.map(proj => `
            <div class="project-card" onclick="window.app.openProjectModal('${proj.id}')">
              <div class="proj-img-wrap">
                <img src="${proj.image}" alt="${proj.title}" />
                <span class="proj-card-badge">${proj.badge}</span>
              </div>
              <div class="proj-card-body">
                <span class="proj-category">${proj.category}</span>
                <h3>${proj.title}</h3>
                <p>${proj.summary}</p>
                <div class="pill-row">
                  ${proj.techStack.slice(0, 4).map(t => `<span class="pill-mini">${t}</span>`).join('')}
                </div>
                <div class="proj-footer-link">View Case Study & Details →</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderContactModal() {
    const p = PORTFOLIO_DATA.profile;
    return `
      <div class="contact-modal-grid">
        <div class="contact-details-col">
          <div class="section-tag">Get In Touch</div>
          <h2>Let's Build Something Exceptional</h2>
          <p>Looking for a talented Web Developer specialized in WordPress, PHP UI, and React? I'm available for full-time opportunities and freelance contracts.</p>

          <div class="contact-methods">
            <div class="method-card" onclick="window.app.copyEmail()">
              <div class="method-icon">✉️</div>
              <div>
                <div class="method-label">Direct Email</div>
                <div class="method-val">${p.email}</div>
              </div>
            </div>

            <a class="method-card" href="https://wa.me/919876543210?text=Hi%20Kunal,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity!" target="_blank">
              <div class="method-icon">💬</div>
              <div>
                <div class="method-label">WhatsApp Quick Chat</div>
                <div class="method-val">Instant Message on WhatsApp →</div>
              </div>
            </a>

            <div class="method-card">
              <div class="method-icon">📍</div>
              <div>
                <div class="method-label">Location & Availability</div>
                <div class="method-val">${p.location} • Immediate Joiner</div>
              </div>
            </div>
          </div>
        </div>

        <div class="contact-form-col">
          <h3>Send Direct Message</h3>
          <form id="contact-form" onsubmit="window.app.handleContactSubmit(event)">
            <div class="form-group">
              <label for="contact-name">Your Name</label>
              <input type="text" id="contact-name" placeholder="John Doe" required />
            </div>

            <div class="form-group">
              <label for="contact-email">Your Work Email</label>
              <input type="email" id="contact-email" placeholder="john@company.com" required />
            </div>

            <div class="form-group">
              <label for="contact-subject">Project / Job Role</label>
              <input type="text" id="contact-subject" placeholder="WordPress / PHP / React Opportunity" required />
            </div>

            <div class="form-group">
              <label for="contact-message">Message</label>
              <textarea id="contact-message" rows="4" placeholder="Hello Kunal, we are looking for a web developer..." required></textarea>
            </div>

            <button type="submit" class="btn btn-primary full-width">
              🚀 Send Message to Kunal
            </button>
          </form>
        </div>
      </div>
    `;
  }

  // --- Recruiter View Rendering ---
  renderRecruiterView() {
    const p = PORTFOLIO_DATA.profile;
    const container = document.getElementById('recruiter-view');
    if (!container) return;

    container.innerHTML = `
      <div class="recruiter-container">
        <!-- Executive Header -->
        <header class="recruiter-hero">
          <div class="recruiter-avatar-wrap">
            <img src="${p.avatar}" alt="${p.name}" class="recruiter-avatar" />
            <div class="recruiter-badge">Available Now</div>
          </div>
          <div class="recruiter-intro">
            <h1>${p.name}</h1>
            <p class="recruiter-title">${p.title}</p>
            <p class="recruiter-tagline">${p.tagline}</p>
            <div class="recruiter-quick-actions">
              <button class="btn btn-primary" onclick="window.app.openStationModal('contact')">
                💼 Hire Me / Contact
              </button>
              <button class="btn btn-secondary" onclick="window.app.copyEmail()">
                ✉️ ${p.email}
              </button>
              <a href="https://wa.me/919876543210?text=Hi%20Kunal,%20saw%20your%20portfolio!" target="_blank" class="btn btn-outline">
                💬 WhatsApp
              </a>
              <button class="btn btn-outline" onclick="window.print()">
                🖨️ Print / Save PDF
              </button>
            </div>
          </div>
        </header>

        <!-- Stats Bar -->
        <section class="recruiter-stats-bar">
          ${PORTFOLIO_DATA.stats.map(s => `
            <div class="stat-card">
              <div class="stat-num">${s.value}</div>
              <div class="stat-text">${s.label}</div>
            </div>
          `).join('')}
        </section>

        <!-- Professional Background -->
        <section class="recruiter-section">
          <h2>Professional Summary</h2>
          <p class="recruiter-summary-text">${p.bio}</p>
        </section>

        <!-- Builder & Skills Grid -->
        <section class="recruiter-section">
          <h2>Core Technical Expertise</h2>
          <div class="skills-categories-grid">
            ${PORTFOLIO_DATA.skillCategories.map(cat => `
              <div class="skill-category-card">
                <div class="card-header-row">
                  <h3>${cat.category}</h3>
                  <span class="category-badge">${cat.badge}</span>
                </div>
                <div class="skill-bars-list">
                  ${cat.skills.map(sk => `
                    <div class="skill-item">
                      <div class="skill-item-header">
                        <span class="skill-name"><strong>${sk.name}</strong></span>
                        <span class="skill-pct">${sk.level}%</span>
                      </div>
                      <div class="progress-track">
                        <div class="progress-bar" style="width: ${sk.level}%"></div>
                      </div>
                      <div class="skill-highlight">🎯 ${sk.highlight}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Featured Projects Grid -->
        <section class="recruiter-section">
          <h2>Featured Projects & Deliverables</h2>
          <div class="projects-grid">
            ${PORTFOLIO_DATA.projects.map(proj => `
              <div class="project-card" onclick="window.app.openProjectModal('${proj.id}')">
                <div class="proj-img-wrap">
                  <img src="${proj.image}" alt="${proj.title}" />
                  <span class="proj-card-badge">${proj.badge}</span>
                </div>
                <div class="proj-card-body">
                  <span class="proj-category">${proj.category}</span>
                  <h3>${proj.title}</h3>
                  <p>${proj.summary}</p>
                  <div class="pill-row">
                    ${proj.techStack.map(t => `<span class="pill-mini">${t}</span>`).join('')}
                  </div>
                  <div class="proj-footer-link">View Case Study & Details →</div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Experience Timeline -->
        <section class="recruiter-section">
          <h2>Work Experience</h2>
          <div class="timeline">
            ${PORTFOLIO_DATA.experience.map(exp => `
              <div class="timeline-item">
                <div class="timeline-period">${exp.period}</div>
                <div class="timeline-role">${exp.role} • <span>${exp.company}</span></div>
                <p>${exp.description}</p>
                <ul class="timeline-achievements">
                  ${exp.achievements.map(a => `<li>${a}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Footer Callout -->
        <footer class="recruiter-footer-cta">
          <h3>Ready to collaborate with Kunal?</h3>
          <p>Get in touch for interview scheduling, project estimates, or technical discussions.</p>
          <div class="cta-btns">
            <button class="btn btn-primary" onclick="window.app.openStationModal('contact')">
              🚀 Contact Kunal Now
            </button>
            <button class="btn btn-secondary" onclick="window.app.switchTo3DView()">
              🕹️ Return to 3D Virtual Studio
            </button>
          </div>
        </footer>
      </div>
    `;
  }

  attachModalInteractions() {
    // Optional helper bindings within dynamic modals
  }

  setupContactForm() {
    // Global form listener
  }

  handleContactSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    window.soundEngine.playClick();
    this.showToast(`🎉 Thank you ${name}! Your message has been sent to Kunal.`);
    this.closeModal();
  }

  copyEmail() {
    const email = PORTFOLIO_DATA.profile.email;
    navigator.clipboard.writeText(email).then(() => {
      window.soundEngine.playClick();
      this.showToast(`📋 Copied ${email} to clipboard!`);
    }).catch(() => {
      this.showToast(`Email: ${email}`);
    });
  }

  showToast(message) {
    let toast = document.getElementById('toast-notification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast-notification';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.className = 'toast show';
    setTimeout(() => {
      toast.className = 'toast';
    }, 3500);
  }

  // --- Animation Loop ---
  animate() {
    requestAnimationFrame(() => this.animate());

    if (this.isPaused) return;

    const delta = this.clock.getDelta();
    const time = this.clock.getElapsedTime();

    // Update controls
    this.controls.update(delta);

    // Update minimap with player coordinates and camera yaw
    if (this.minimap) {
      this.minimap.update(
        this.scene.camera.position.x,
        this.scene.camera.position.z,
        this.controls.yaw
      );
    }

    // Render 3D Scene
    this.scene.render(time);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.app = new App();
});
