/**
 * Portfolio Data Model for Kunal Choudhary
 * All 7 projects verified live in Chrome with desktop + mobile screenshots and detected tech stacks.
 */

export const PORTFOLIO_DATA = {
  profile: {
    name: "Kunal Choudhary",
    brandName: "kunal.dev",
    role: "Web Developer",
    focus: "WordPress Specialist • PHP UI • React Frontend",
    tagline:
      "Building high-performance WordPress architectures, custom CPT single/archive templates, clean PHP UI integrations, and modern React web applications.",
    careerStart: "February 2026",
    status: "Available for Full-time Roles & Freelance Projects",
    location: "Indore, India (and Remote)",
    email: "kc9998008@gmail.com",
    phone: "6264697004",
    whatsapp: "+91 6264697004",
    whatsappLink: "https://wa.me/916264697004",
    github: "https://github.com/kc-kunal/",
    linkedin: "https://www.linkedin.com/in/kunal-choudhary-63516a28a",
    avatar: "/assets/avatar.jpg",
    approachLead: "My approach to the work is",
    approachAccent: "speed, clean code, and scalability",
    bio: "Passionate and detail-driven Web Developer specialized in production WordPress builds across Bricks Builder, Elementor, Beaver Builder, Divi 5, and Gutenberg Full Site Editing, alongside WooCommerce storefronts, Custom Post Types (CPT) with ACF, PHP UI integrations, and React + Firebase web applications."
  },

  skillIntro: {
    lead: "I build things for the web",
    accent: "I can Design, Develop, Deploy",
    paragraphs: [
      "I specialize in scalable WordPress architectures using Bricks Builder, Elementor, Beaver Builder, Divi 5, and Gutenberg — paired with WooCommerce, Stripe, Custom Post Types (CPT), Contact Form 7, and custom PHP REST endpoints.",
      "On the frontend engineering side, I build reactive React + Vite applications backed by Firebase Authentication and Cloud Firestore, styled with Tailwind CSS or Bootstrap 5, and deployed across Cloudflare Pages and Netlify."
    ]
  },

  stackFilters: [
    { id: "all", label: "All Stack" },
    { id: "wordpress", label: "WordPress & Builders" },
    { id: "php", label: "PHP & Integrations" },
    { id: "frontend", label: "React & Frontend" },
    { id: "cloud", label: "Deployment & QA" }
  ],

  workStack: [
    { name: "WordPress", category: "wordpress", icon: "bi-wordpress" },
    { name: "Elementor", category: "wordpress", icon: "bi-grid-1x2-fill" },
    { name: "Beaver Builder", category: "wordpress", icon: "bi-columns-gap" },
    { name: "Divi 5", category: "wordpress", icon: "bi-layers-fill" },
    { name: "Bricks Builder", category: "wordpress", icon: "bi-bricks" },
    { name: "Gutenberg FSE", category: "wordpress", icon: "bi-layout-text-window" },
    { name: "WooCommerce", category: "wordpress", icon: "bi-bag-check-fill" },
    { name: "Custom Post Types", category: "wordpress", icon: "bi-diagram-3-fill" },
    { name: "PHP 8.x", category: "php", icon: "bi-filetype-php" },
    { name: "WP REST API", category: "php", icon: "bi-arrow-left-right" },
    { name: "Contact Form 7", category: "php", icon: "bi-ui-checks" },
    { name: "Stripe Gateway", category: "php", icon: "bi-credit-card-fill" },
    { name: "React.js", category: "frontend", icon: "bi-filetype-jsx" },
    { name: "Vite", category: "frontend", icon: "bi-lightning-charge-fill" },
    { name: "Tailwind CSS", category: "frontend", icon: "bi-wind" },
    { name: "Bootstrap 5", category: "frontend", icon: "bi-bootstrap-fill" },
    { name: "Firebase & Firestore", category: "cloud", icon: "bi-fire" },
    { name: "Cloudflare Pages", category: "cloud", icon: "bi-cloud-check-fill" },
    { name: "Netlify", category: "cloud", icon: "bi-globe2" },
    { name: "Yoast SEO & GA4", category: "cloud", icon: "bi-graph-up-arrow" }
  ],

  projects: [
    {
      id: "ss-cafe",
      title: "S&S Cafe Cloud POS",
      category: "React & Firebase POS",
      badge: "Work In Progress • Live App",
      year: "2026",
      image: "/assets/projects/ss-cafe-desktop.png",
      desktopImage: "/assets/projects/ss-cafe-desktop.png",
      mobileImage: "/assets/projects/ss-cafe-mobile.png",
      summary:
        "CafePulse Cloud POS built for S&S Cafe Indore (currently in active development) — featuring real-time counter, Swiggy & Zomato billing channels, live inventory tracking, Dine-In & Tables QR, Bills & Expenses, P&L Dashboard, and thermal KOT/bill printing.",
      metrics: [
        { value: "Live Sync", label: "Firebase Auth & Firestore" },
        { value: "3 Channels", label: "Counter, Swiggy & Zomato" }
      ],
      techStack: [
        "React.js",
        "Vite",
        "Tailwind CSS",
        "Firebase Auth",
        "Cloud Firestore",
        "Cloudflare Pages"
      ],
      highlights: [
        "Real-time POS cart & token billing (#C-105) across Counter, Swiggy, and Zomato channels",
        "Live inventory stock counts with quick +1 / +5 item additions and category filtering",
        "Multi-view navigation: Sale POS, Dine-In & Tables QR, Inventory, Expenses, and P&L Dashboard",
        "Cloud Firestore real-time synchronization paired with Firebase Authentication",
        "Mobile-responsive POS layout with bottom navigation bar and instant bill saving/printing"
      ],
      role: "Full-Stack Frontend Developer (In Progress)",
      impact: "Streamlining live counter billing, online aggregator ledger tracking, and stock control.",
      liveDemo: "https://s-s-cafe.pages.dev/"
    },
    {
      id: "birds-and-bees",
      title: "Birds & Bees Cafeto",
      category: "React, 3D WebGL & Tailwind",
      badge: "Live Production Site",
      year: "2026",
      image: "/assets/projects/birds-and-bees-desktop.png",
      desktopImage: "/assets/projects/birds-and-bees-desktop.png",
      desktopVideo: "/assets/projects/birds-and-bees-desktop.mp4",
      mobileImage: "/assets/projects/birds-and-bees-mobile.png",
      summary:
        "Interactive 3D WebGL walkthrough and editorial garden-cafe showcase built for Birds & Bees Cafeto (Scheme 71, Indore) — featuring a scroll-driven cafe scene, layered berry shake splash animation, filterable pure-veg menu, gallery, FAQ accordion, and Google Maps visit guide.",
      metrics: [
        { value: "3D WebGL", label: "Interactive Cafe Walkthrough" },
        { value: "Tailwind v4", label: "React 18 & Vite Build" }
      ],
      techStack: [
        "React 18",
        "Vite",
        "Tailwind CSS v4",
        "WebGL 3D Canvas",
        "GitHub Pages"
      ],
      highlights: [
        "Scroll-driven 3D WebGL cafe walkthrough transitioning through exterior, entrance, and courtyard",
        "Signature Cold Bar section with multi-layer strawberry shake splash scroll animation",
        "Category-filterable pure-veg menu highlights, 6-slide garden carousel, and filterable visual journal",
        "4-item expandable FAQ accordion and Scheme 71 Indore Google Maps directions embed"
      ],
      role: "Frontend & Interactive 3D Developer",
      impact: "Created an immersive garden-cafe digital walkthrough with smooth scroll choreography.",
      liveDemo: "https://kc-kunal.github.io/Beards-and-bees-cafe/"
    },
    {
      id: "neighbourhood-cafe",
      title: "Neighbourhood Cafe",
      category: "React, Vite & Tailwind v4",
      badge: "Live Production Site",
      year: "2026",
      image: "/assets/projects/neighbourhood-cafe-desktop.png",
      desktopImage: "/assets/projects/neighbourhood-cafe-desktop.png",
      desktopVideo: "/assets/projects/neighbourhood-cafe-desktop.mp4",
      mobileImage: "/assets/projects/neighbourhood-cafe-mobile.png",
      summary:
        "Editorial cafe website for Neighbourhood Cafe (Saket Nagar, Indore) — featuring an 18-layer exploded nachos bowl scroll hero, layered berry shake cold-bar animation, 6-card horizontal cafe experience glide, and filterable photography gallery hosted on Cloudflare Pages.",
      metrics: [
        { value: "18-Layer", label: "Exploded Hero Scroll Motion" },
        { value: "Cloudflare", label: "React 18 & Tailwind v4" }
      ],
      techStack: [
        "React 18",
        "Vite",
        "Tailwind CSS v4",
        "Scroll Motion",
        "Cloudflare Pages"
      ],
      highlights: [
        "Hero showcasing an 18-layer exploded ceramic nachos bowl with scroll-reactive composition",
        "Multi-layer berry milkshake cold-bar splash animation synchronized to vertical scroll",
        "6-scene horizontal scroll-glide showcase highlighting space, espresso pours, and dishes",
        "Filterable editorial WebP/JPG gallery and Saket Nagar Main Road directions embed"
      ],
      role: "Frontend & Motion Developer",
      impact: "Delivered a tactile, scroll-driven editorial dining experience on Cloudflare Pages.",
      liveDemo: "https://neighbourhood-cafe.pages.dev/"
    },
    {
      id: "hecsy",
      title: "HECSY Energy Platform",
      category: "WordPress & Beaver Builder",
      badge: "Staging Build",
      year: "2026",
      image: "/assets/projects/hecsy-desktop.png",
      desktopImage: "/assets/projects/hecsy-desktop.png",
      mobileImage: "/assets/projects/hecsy-mobile.png",
      summary:
        "Commercial & industrial energy control platform (HECSYsmart®) built on WordPress with Beaver Builder and PHP 8.3 — featuring a live facility telemetry widget powered by a custom WP REST API endpoint (/wp-json/fe/v1/data) and energy review lead capture.",
      metrics: [
        { value: "PHP 8.3", label: "Beaver Builder & WP Theme" },
        { value: "REST API", label: "Live Facility Telemetry" }
      ],
      techStack: [
        "WordPress",
        "PHP 8.3",
        "Beaver Builder",
        "Beaver Theme",
        "WP REST API",
        "Contact Form 7",
        "Yoast SEO"
      ],
      highlights: [
        "Built modular commercial landing architecture with Beaver Builder & Beaver Theme",
        "Integrated live facility energy overview card pulling real-time kW demand, battery SoC, and power factor from /wp-json/fe/v1/data",
        "Implemented custom Contact Form 7 energy review funnel and video modal showcase (Magnific Popup)",
        "Configured Yoast SEO metadata and responsive layouts across desktop and mobile viewports"
      ],
      role: "WordPress & Beaver Builder Developer",
      impact: "Unified real-time facility telemetry with a high-conversion B2B lead funnel.",
      liveDemo: "https://staging.hecsy.com/"
    },
    {
      id: "bewe3",
      title: "BEWE3 Network & Store",
      category: "WordPress & WooCommerce",
      badge: "Live Production Site",
      year: "2026",
      image: "/assets/projects/bewe3-desktop.png",
      desktopImage: "/assets/projects/bewe3-desktop.png",
      mobileImage: "/assets/projects/bewe3-mobile.png",
      summary:
        "German-language purchasing cooperative and sports network platform (BEWE 3 eG, Austria) engineered with Hello Elementor Child theme, Elementor, WooCommerce 10, Stripe payment gateway, and GDPR/GA4 tracking integration.",
      metrics: [
        { value: "WooCommerce", label: "Stripe Gateway Integrated" },
        { value: "Elementor", label: "Hello Child Architecture" }
      ],
      techStack: [
        "WordPress",
        "Elementor",
        "Hello Elementor Child",
        "WooCommerce",
        "Stripe Gateway",
        "Contact Form 7",
        "Owl Carousel 2"
      ],
      highlights: [
        "Custom Hello Elementor Child theme setup with Header & Footer Builder for Elementor",
        "Full WooCommerce e-commerce & Stripe payment gateway integration for member orders",
        "Multi-pillar service showcase, illustrated cooperative workflows, and embedded video section",
        "GDPR Cookie Compliance, WP Consent API, Yoast SEO, and Google Tag Manager / GA4 setup"
      ],
      role: "WordPress & WooCommerce Developer",
      impact: "Delivered a unified cooperative portal and online ordering workflow for clubs and members.",
      liveDemo: "https://www.bewe3.com/"
    },
    {
      id: "taskcraft",
      title: "Task Craft Operations",
      category: "WordPress & Elementor",
      badge: "Live Production Site",
      year: "2026",
      image: "/assets/projects/taskcraft-desktop.png",
      desktopImage: "/assets/projects/taskcraft-desktop.png",
      mobileImage: "/assets/projects/taskcraft-mobile.png",
      summary:
        "Australian B2B operations and call-handling platform built for electricians, HVAC, and plumbing teams — crafted with WordPress, Hello Elementor, ElementsKit, and a tailored quote/consultation lead form with honeypot spam protection.",
      metrics: [
        { value: "Elementor", label: "Hello Theme & ElementsKit" },
        { value: "CF7 + GA4", label: "Conversion Lead Funnel" }
      ],
      techStack: [
        "WordPress",
        "Elementor",
        "Hello Elementor",
        "ElementsKit Lite",
        "Contact Form 7",
        "Yoast SEO",
        "Cloudflare CDN"
      ],
      highlights: [
        "Designed conversion-focused landing layout with pain-point cards, 7 service blocks, and 3-step workflow",
        "Implemented Contact Form 7 inquiry funnel with Honeypot anti-spam protection and preferred contact routing",
        "Integrated ElementsKit Lite components, Magnific Popup interactions, and Yoast SEO schema",
        "Optimized responsive grid across mobile and desktop with GA4 event tracking"
      ],
      role: "WordPress & Elementor Developer",
      impact: "Positioned Task Craft as a streamlined operations partner for Australian trade businesses.",
      liveDemo: "https://taskcraft.com.au/"
    },
    {
      id: "appraisalsonly",
      title: "Appraisals Only",
      category: "WordPress & Divi 5",
      badge: "Live Production Site",
      year: "2026",
      image: "/assets/projects/appraisalsonly-desktop.png",
      desktopImage: "/assets/projects/appraisalsonly-desktop.png",
      mobileImage: "/assets/projects/appraisalsonly-mobile.png",
      summary:
        "Silicon Valley residential real estate appraisal platform serving 13+ Bay Area cities — built on WordPress with Divi 5 Visual Builder, a custom appraisals-only child theme, instant hero quote forms, math CAPTCHA + reCAPTCHA v3, and Sucuri Cloudproxy.",
      metrics: [
        { value: "Divi 5", label: "Custom Child Theme" },
        { value: "13+ Cities", label: "Silicon Valley Coverage" }
      ],
      techStack: [
        "WordPress",
        "Divi 5 Visual Builder",
        "Child Theme",
        "Contact Form 7",
        "reCAPTCHA v3",
        "Sucuri Cloudproxy"
      ],
      highlights: [
        "Built with Divi 5 Visual Builder and a custom appraisals-only child theme",
        "Above-the-fold instant quote lead form plus full multi-field appraisal inquiry form",
        "Secured forms with dual Math CAPTCHA and Google reCAPTCHA v3 protection",
        "Structured 13-city local service grid and residential valuation service pages"
      ],
      role: "WordPress & Divi Developer",
      impact: "Streamlined property valuation quote requests across Silicon Valley counties.",
      liveDemo: "https://appraisalsonly.com/"
    },
    {
      id: "awakeningchi",
      title: "Awakening Chi",
      category: "WordPress & Divi 5",
      badge: "Live Production Site",
      year: "2026",
      image: "/assets/projects/awakeningchi-desktop.png",
      desktopImage: "/assets/projects/awakeningchi-desktop.png",
      mobileImage: "/assets/projects/awakeningchi-mobile.png",
      summary:
        "Tai Chi & Chi Gong studio platform in Santa Cruz & Soquel, CA — built on WordPress using Divi 5 Visual Builder, featuring instructor profile sections, practice benefits, curated quote collections, Yoast SEO, and Sucuri Cloudproxy caching.",
      metrics: [
        { value: "Divi 5", label: "Visual Builder & Cache" },
        { value: "Yoast SEO", label: "Sucuri Edge Protected" }
      ],
      techStack: [
        "WordPress",
        "Divi 5 Visual Builder",
        "PHP",
        "Yoast SEO",
        "Sucuri Cloudproxy",
        "Custom CSS"
      ],
      highlights: [
        "Multi-section editorial layout built with Divi 5 Visual Builder and ET unified caching",
        "Structured dedicated sections for Chi Gong, Tai Chi, instructor bio, and curated quotes",
        "Configured Yoast SEO metadata and Sucuri Cloudproxy WAF protection"
      ],
      role: "WordPress & Divi Developer",
      impact: "Created a calm, readable digital presence for studio classes and community events.",
      liveDemo: "https://awakeningchi.com/"
    },
    {
      id: "vilens",
      title: "Vilen's Clothes Store",
      category: "React, Bootstrap & Firebase",
      badge: "Client Delivery • UI Build",
      year: "2026",
      image: "/assets/projects/vilens-desktop.png",
      desktopImage: "/assets/projects/vilens-desktop.png",
      mobileImage: "/assets/projects/vilens-mobile.png",
      summary:
        "Heavyweight 240+ GSM streetwear D2C storefront delivered to client — built with React, Vite, Bootstrap 5, and Firebase, featuring an 8-tee interactive hero rack slider, outfit setup packs, S–XXL size selectors, and a 3-piece bundle builder.",
      metrics: [
        { value: "React + Vite", label: "Bootstrap 5 & Firebase" },
        { value: "3-Piece", label: "Live Bundle Configurator" }
      ],
      techStack: [
        "React.js",
        "Vite",
        "Bootstrap 5",
        "Bootstrap Icons",
        "Firebase",
        "Netlify"
      ],
      highlights: [
        "Interactive 8-tee horizontal hero rack slider with front/side garment views and pricing",
        "Multi-piece Outfit Setup Packs with category filter tabs, size selectors (S–XXL), and cart drawer",
        "Interactive 3-Piece Fit Configurator calculating live bundle savings and free shipping threshold",
        "Deployed on Netlify Edge CDN with FAQ accordion, order tracking UI, and social-proof notifications"
      ],
      role: "Frontend Developer (Client Project Delivery)",
      impact: "Delivered a responsive D2C streetwear storefront and interactive bundle builder.",
      liveDemo: "https://vilens-clothes.netlify.app/"
    }
  ],

  experience: [
    {
      id: "exp-1",
      period: "February 2026 — Present",
      role: "Web Developer (WordPress, PHP & React)",
      company: "Independent & Client Web Development",
      location: "Indore, India (Remote & On-site)",
      description:
        "Delivering production WordPress architectures, WooCommerce storefronts, and React + Firebase web applications for international and local clients across India, Australia, Europe, and the US.",
      deliverables: [
        "Built and shipped WordPress production & staging sites across Elementor (BEWE3, Task Craft), Beaver Builder (HECSY with custom WP REST API telemetry), and Divi 5 (Appraisals Only, Awakening Chi).",
        "Integrated WooCommerce 10, Stripe payment gateways, Contact Form 7 with Math CAPTCHA / reCAPTCHA v3 / Honeypot, Yoast SEO, and GA4 conversion tracking.",
        "Engineered modern React + Vite applications backed by Firebase & Cloud Firestore, including the S&S Cafe Cloud POS system and Vilen's Clothes streetwear storefront."
      ]
    }
  ],

  highlights: [
    {
      id: "hl-builders",
      title: "Elementor, Beaver, Divi 5 & Bricks",
      subtitle: "Production Sites Across 4+ Countries",
      detail: "Proven client builds spanning Australia (Task Craft), Austria (BEWE3), USA (HECSY, Appraisals Only, Awakening Chi), and India."
    },
    {
      id: "hl-ecommerce",
      title: "WooCommerce, POS & Custom React Apps",
      subtitle: "Stripe • Firebase Firestore • Cloud POS",
      detail: "Real-world commerce and operations builds from WooCommerce + Stripe networks to real-time React + Firestore POS dashboards."
    },
    {
      id: "hl-qa",
      title: "REST APIs, Forms & Responsive QA",
      subtitle: "WP REST • CAPTCHA Security • Mobile-First",
      detail: "Live telemetry API integration, anti-spam form security, and cross-device testing across desktop and mobile viewports."
    }
  ],

  quotes: {
    gradientBanner: {
      eyebrow: "performance is craft —",
      source: "Zero-Bloat Engineering Principle",
      body: "Speed is not an afterthought you bolt on at launch — it is built into every semantic HTML tag, every CPT query loop, and every clean line of PHP and React."
    },
    whiteBanner: {
      eyebrow: "Design, Build, Refine —",
      source: "Production Standards",
      body: "From WordPress builders like Elementor, Beaver Builder, and Divi 5 to real-time React and Firebase web apps — every build is engineered for clean structure, responsiveness, and real business results."
    }
  },

  contactInfo: {
    email: "kc9998008@gmail.com",
    phone: "6264697004",
    whatsapp: "+91 6264697004",
    whatsappLink: "https://wa.me/916264697004",
    location: "Indore, India (and Remote)",
    availability: "Available immediately for full-time roles & high-impact client projects"
  }
};
