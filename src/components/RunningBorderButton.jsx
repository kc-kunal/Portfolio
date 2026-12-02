import React from 'react';

/**
 * 3-layer running-border pill button inspired by prajjo.com:
 * Outer overflow-hidden pill (2px padding) -> spinning conic-gradient layer -> inner opaque pill.
 */
export default function RunningBorderButton({
  href,
  onClick,
  children,
  variant = 'brand',
  target,
  rel,
  type = 'button',
  title,
  className = ''
}) {
  const wrapClass = `prajjo-btn-wrap prajjo-btn-wrap--${variant} ${className}`.trim();
  const innerClass = `prajjo-btn-inner prajjo-btn-inner--${variant}`;

  return (
    <div className={wrapClass}>
      <div className="prajjo-btn-spinner" aria-hidden="true" />
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          title={title}
          className={innerClass}
          onClick={onClick}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          title={title}
          className={innerClass}
          onClick={onClick}
        >
          {children}
        </button>
      )}
    </div>
  );
}
