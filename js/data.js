/**
 * Kunal Choudhary - Portfolio Data Repository
 * Specialist in WordPress (Elementor, Bricks, Beaver, Divi, Gutenberg, CPT),
 * PHP Dynamic UI, React.js Frontend & 100% Responsive Web Design.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Kunal Choudhary",
    title: "Web Developer | WordPress, PHP & React Specialist",
    tagline: "Crafting High-Performance WordPress Architectures, Modern PHP UIs & Dynamic React Experiences",
    careerStart: "February 2026",
    status: "Available for Full-time Roles & Freelance Projects",
    location: "India (Open to Worldwide Remote & Onsite)",
    email: "kunalchoudhary.dev@gmail.com",
    whatsapp: "+919876543210",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    avatar: "assets/avatar.jpg",
    bio: "Passionate and detail-oriented Web Developer who embarked on his professional development career in February 2026. Specialized in high-performance WordPress development across leading modern site builders (Bricks Builder, Elementor, Beaver Builder, Divi, Gutenberg), advanced Custom Post Types (CPT) and taxonomy architectures, dynamic single post and archive templates, and clean PHP web UI integrations. Also equipped with modern React.js frontend skills, modern JavaScript (ES6+), and an unwavering commitment to 100% responsive, pixel-perfect, mobile-friendly design that converts visitors into customers."
  },

  stats: [
    { label: "Career Journey", value: "Since Feb 2026", icon: "calendar" },
    { label: "WordPress Builders", value: "5+ Mastered", icon: "layout" },
    { label: "Core Stacks", value: "WP + PHP + React", icon: "code" },
    { label: "Design Quality", value: "100% Responsive", icon: "smartphone" }
  ],

  stations: [
    {
      id: "entrance",
      name: "Entrance Foyer",
      position: { x: -8, y: 1.6, z: 6 },
      target: { x: -8, y: 1.6, z: 0 },
      description: "Welcome Hall & Introduction"
    },
    {
      id: "about",
      name: "Living Lounge",
      position: { x: -6, y: 1.6, z: -2 },
      target: { x: -6, y: 1.6, z: -7 },
      description: "About Kunal, Story & Career Journey"
    },
    {
      id: "skills",
      name: "Tech Workstation",
      position: { x: 5, y: 1.6, z: -3 },
      target: { x: 5, y: 1.6, z: -7 },
      description: "WordPress, PHP, React & UI Skills Lab"
    },
    {
      id: "projects",
      name: "Project Gallery",
      position: { x: 8, y: 1.6, z: 3 },
      target: { x: 12, y: 1.6, z: 3 },
      description: "Flagship Projects & Live Case Studies"
    },
    {
      id: "contact",
      name: "Skyline Balcony",
      position: { x: 0, y: 1.6, z: -7.5 },
      target: { x: 0, y: 1.6, z: -12 },
      description: "Hire Kunal & Get In Touch"
    }
  ],

  skillCategories: [
    {
      category: "WordPress Ecosystem & Page Builders",
      icon: "wordpress",
      badge: "Primary Expertise",
      skills: [
        {
          name: "Bricks Builder",
          level: 90,
          highlight: "High performance, semantic HTML5, dynamic loop builder, custom CSS classes",
          desc: "Expert in building ultra-fast, zero-bloat WordPress websites with custom query loops and modular style frameworks."
        },
        {
          name: "Elementor & Elementor Pro",
          level: 95,
          highlight: "Theme Builder, Custom Archive & Single templates, Popup builder, WooCommerce integration",
          desc: "Deep hands-on experience designing full dynamic themes, custom widgets, responsive styling, and complex layouts."
        },
        {
          name: "Beaver Builder",
          level: 88,
          highlight: "Modular row layouts, Beaver Themer, developer hook integration",
          desc: "Proficient with Beaver Builder's developer-friendly environment for clean, robust client sites."
        },
        {
          name: "Divi Builder",
          level: 85,
          highlight: "Visual theme builder, global presets, responsive breakpoint tuning",
          desc: "Crafting visually rich, interactive layouts with custom CSS overrides and fluid typography."
        },
        {
          name: "Gutenberg & Block Editor",
          level: 90,
          highlight: "Full Site Editing (FSE), block patterns, reusable layouts",
          desc: "Modern core WordPress block development utilizing native Gutenberg patterns for peak speed and SEO."
        },
        {
          name: "Custom Post Types (CPT) & ACF",
          level: 95,
          highlight: "Advanced Custom Fields, custom taxonomies, dynamic relational data",
          desc: "Architecting bespoke post structures like Portfolios, Listings, Team Directories, and Case Studies."
        },
        {
          name: "Single Post & Custom Archive Templates",
          level: 95,
          highlight: "Dynamic queries, custom loops, category filters, pagination",
          desc: "Specialized in designing tailored single post layouts and archive pages with custom search/filter systems."
        }
      ]
    },
    {
      category: "PHP & Backend UI Integration",
      icon: "server",
      badge: "Core Backend",
      skills: [
        {
          name: "PHP Web Development",
          level: 88,
          highlight: "Dynamic templating, functions.php customization, form processing, session management",
          desc: "Skilled in connecting frontend interfaces to dynamic PHP backends and writing custom WordPress actions & filters."
        },
        {
          name: "PHP UI & Template Architecture",
          level: 90,
          highlight: "Modular header/footer, custom shortcodes, dynamic component rendering",
          desc: "Writing clean, maintainable PHP code to render dynamic UI components and complex data."
        },
        {
          name: "REST API & AJAX Handlers",
          level: 85,
          highlight: "Asynchronous data fetching, live search, form submission without page reload",
          desc: "Implementing smooth asynchronous user experiences using native WordPress AJAX and REST endpoints."
        }
      ]
    },
    {
      category: "Frontend Engineering & React",
      icon: "code",
      badge: "Modern Frontend",
      skills: [
        {
          name: "React.js",
          level: 85,
          highlight: "Functional components, Hooks (useState, useEffect, custom hooks), Vite tooling",
          desc: "Building modern interactive single-page web applications with reactive state and reusable components."
        },
        {
          name: "JavaScript (ES6+)",
          level: 90,
          highlight: "Async/Await, DOM manipulation, WebGL/Three.js integration, modular code",
          desc: "Solid foundational JavaScript skills powering interactive UI elements and 3D web experiences."
        },
        {
          name: "HTML5 & Semantic Structure",
          level: 95,
          highlight: "Clean semantic markup, SEO best practices, accessibility standards",
          desc: "Writing accessible, standards-compliant HTML that search engines and screen readers love."
        },
        {
          name: "CSS3 & Modern Styling",
          level: 92,
          highlight: "Flexbox, CSS Grid, custom properties, glassmorphism, keyframe animations",
          desc: "Crafting aesthetically stunning, modern visual designs without heavy external bloat."
        }
      ]
    },
    {
      category: "Responsive Design & Quality Assurance",
      icon: "smartphone",
      badge: "Quality Guarantee",
      skills: [
        {
          name: "100% Responsive Web Design",
          level: 98,
          highlight: "Mobile-first development, fluid typography, touch optimization, multi-screen testing",
          desc: "Ensuring every site looks and operates flawlessly on mobile phones, tablets, laptops, and ultra-wide screens."
        },
        {
          name: "Performance & Core Web Vitals",
          level: 90,
          highlight: "Asset optimization, lazy loading, lightweight builder setups, caching basics",
          desc: "Optimizing page load speeds and reducing layout shifts for maximum user engagement and SEO rankings."
        },
        {
          name: "Cross-Browser Compatibility",
          level: 92,
          highlight: "Chrome, Safari, Firefox, Edge consistency",
          desc: "Thorough testing across all major browsers and viewports for consistent rendering."
        }
      ]
    }
  ],

  projects: [
    {
      id: "cafe-management",
      title: "Cafe Item Management & Digital Ordering System",
      category: "React & Full-Stack Web App",
      badge: "Featured App",
      image: "assets/monitor_screen.jpg",
      summary: "A production-ready cafe inventory, menu, and item management system with QR code generation and Excel data export.",
      techStack: ["React 18", "Firebase", "Vite", "QR Code API", "SheetJS XLSX", "Responsive CSS"],
      features: [
        "Real-time menu item management and pricing dashboard",
        "Dynamic QR Code generator for instant digital table menus",
        "Excel (.xlsx) import and export for daily inventory tracking",
        "Responsive touch-optimized UI for mobile and tablet POS use",
        "Hosted with seamless Netlify continuous integration"
      ],
      role: "Lead Frontend & Architecture Developer",
      highlightMetric: "Real-time sync + Instant QR table ordering"
    },
    {
      id: "invite-date",
      title: "Invite Date - Interactive Romantic Proposal Experience",
      category: "Gamified React Web App",
      badge: "Interactive UI",
      image: "assets/skyline.jpg",
      summary: "A viral, highly interactive romantic proposal web application with dodging buttons, prank security triggers, and custom date planners.",
      techStack: ["React.js", "Vite", "CSS Keyframes", "Canvas Confetti", "Audio Feedback"],
      features: [
        "Playful dodging 'No' button that escapes cursor and touch taps",
        "Prank security alert modal unlocking celebratory confetti effects",
        "Multi-step interactive location picker (Rooftop Cafe, Sunset Beach, Stargazing)",
        "Dynamic calendar scheduling and romantic menu customizer",
        "Flawless mobile responsiveness and tactile touch feedback"
      ],
      role: "Frontend Developer & UI/UX Designer",
      highlightMetric: "Gamified micro-interactions with 100% mobile fluidity"
    },
    {
      id: "wp-cpt-directory",
      title: "Custom WordPress CPT & Dynamic Directory Architecture",
      category: "WordPress & PHP Engineering",
      badge: "WP Builder Master",
      image: "assets/monitor_screen.jpg",
      summary: "High-performance custom WordPress platform featuring Custom Post Types (CPT), dynamic archive filtering, and bespoke single post templates.",
      techStack: ["WordPress", "Bricks Builder", "Elementor Pro", "Custom Post Types (CPT)", "ACF", "PHP"],
      features: [
        "Architected custom CPT data models with relational taxonomy schemas",
        "Engineered custom archive page with dynamic AJAX filtering and category loops",
        "Designed high-converting custom single post layout with dynamic author and related post feeds",
        "Zero-bloat Bricks Builder implementation for sub-second page loads",
        "100% responsive across smartphones, tablets, and desktops"
      ],
      role: "WordPress Architect & Theme Developer",
      highlightMetric: "98+ PageSpeed performance with zero bloat"
    },
    {
      id: "php-corporate-portal",
      title: "Corporate PHP Business Portal & Custom Builder Suite",
      category: "PHP & WordPress Suite",
      badge: "Full Solution",
      image: "assets/avatar.jpg",
      summary: "A custom corporate website built with Beaver Builder and Divi, powered by custom PHP template logic, dynamic quote calculator, and responsive UI.",
      techStack: ["PHP 8", "WordPress", "Beaver Builder", "Divi", "JavaScript (ES6)", "Custom CSS"],
      features: [
        "Modular PHP template structure with custom functions.php hooks and filters",
        "Seamless Beaver Builder and Divi layouts tailored to corporate brand guidelines",
        "Dynamic interactive cost estimation calculator with instant quote output",
        "Custom archive listing templates with multi-criteria search filters",
        "Full mobile-first optimization with cross-browser testing"
      ],
      role: "Web Developer",
      highlightMetric: "Custom PHP backend integration with visual builder ease"
    }
  ],

  experience: [
    {
      period: "February 2026 - Present",
      role: "Web Developer (WordPress, PHP & React)",
      company: "Professional Web Development",
      description: "Delivering end-to-end web development solutions for businesses and digital platforms. Specializing in high-performance WordPress builds using Bricks Builder, Elementor, Beaver Builder, Divi, and Gutenberg. Architecting Custom Post Types (CPT), custom single post and archive templates, and integrating dynamic PHP backends with responsive React frontends.",
      achievements: [
        "Developed custom WordPress solutions using Bricks, Elementor, Divi, Beaver Builder, and Gutenberg.",
        "Created complex Custom Post Types (CPT) and ACF dynamic fields for structured content directories.",
        "Designed and styled custom single post layouts and archive template query loops.",
        "Built and deployed full-stack React applications (Cafe Management, Interactive Web Apps).",
        "Maintained 100% mobile responsiveness and cross-browser visual fidelity across all deliverables."
      ]
    }
  ],

  testimonials: [
    {
      quote: "Kunal's mastery over WordPress builders like Bricks and Elementor combined with his PHP and React skills is exceptional. He delivered a fast, clean, and 100% responsive site on time.",
      author: "Senior Project Lead",
      role: "Digital Solutions Agency"
    },
    {
      quote: "His attention to responsive details and custom archive/single post layouts makes him a standout developer. Quick learner, passionate, and reliable.",
      author: "Client Partner",
      role: "E-Commerce & Tech Services"
    }
  ]
};

if (typeof window !== 'undefined') {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}
