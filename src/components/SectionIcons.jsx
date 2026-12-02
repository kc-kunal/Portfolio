import React from 'react';

/**
 * Geometric SVG emblems matching portfolio.amanjag.dev section headers.
 * Wrapped in .wodniack-emblem to subtly tilt/parallax on scroll.
 */
export function BrandLogoIcon() {
  return (
    <span className="aman-brand-logo-wrap">
      <span className="aman-brand-logo-spinner" aria-hidden="true" />
      <span className="aman-brand-logo-inner">
        <img
          src="/assets/kc-logo.png"
          alt="KC Logo"
          width="60"
          height="60"
          className="aman-brand-logo-img"
        />
      </span>
    </span>
  );
}

export function MixedSectionIcon() {
  return (
    <span className="wodniack-emblem" aria-hidden="true">
      <svg width="56" height="42" viewBox="0 0 42 32" fill="none">
        <circle cx="14" cy="16" r="10" stroke="#f53d90" strokeWidth="2" />
        <rect x="18" y="6" width="18" height="18" rx="3" stroke="#8b3cfd" strokeWidth="2" />
      </svg>
    </span>
  );
}

export function CirclesSectionIcon() {
  return (
    <span className="wodniack-emblem" aria-hidden="true">
      <svg width="58" height="40" viewBox="0 0 44 30" fill="none">
        <circle cx="15" cy="15" r="10" stroke="#f53d90" strokeWidth="2" />
        <circle cx="27" cy="15" r="10" stroke="#8b3cfd" strokeWidth="2" />
      </svg>
    </span>
  );
}

export function TrianglesSectionIcon() {
  return (
    <span className="wodniack-emblem" aria-hidden="true">
      <svg width="58" height="42" viewBox="0 0 44 32" fill="none">
        <polygon points="15,4 26,26 4,26" stroke="#f53d90" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="27,6 38,28 16,28" stroke="#8b3cfd" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function SquaresSectionIcon() {
  return (
    <span className="wodniack-emblem" aria-hidden="true">
      <svg width="56" height="42" viewBox="0 0 42 32" fill="none">
        <rect x="4" y="4" width="18" height="18" rx="2" stroke="#f53d90" strokeWidth="2" />
        <rect x="16" y="10" width="18" height="18" rx="2" stroke="#8b3cfd" strokeWidth="2" />
      </svg>
    </span>
  );
}

export function TopRightArrowIcon() {
  return (
    <span className="wodniack-emblem" aria-hidden="true">
      <svg width="48" height="48" viewBox="0 0 36 36" fill="none">
        <rect x="3" y="3" width="30" height="30" rx="8" stroke="#3f3f46" strokeWidth="1.75" />
        <path d="M12 24L24 12M24 12H14M24 12V22" stroke="url(#arrowGrad)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="arrowGrad" x1="12" y1="24" x2="24" y2="12" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f53d90" />
            <stop offset="100%" stopColor="#8b3cfd" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}
