import React from 'react';

/**
 * Dual-device composite mockup (Tablet + overlapping Mobile phone)
 * rendering the real captured desktop and mobile screenshots of each project.
 */
export default function DeviceMockup({ project, isThumbnail = false }) {
  const desktopSrc = project.desktopImage || project.image;
  const mobileSrc = project.mobileImage || project.image;

  return (
    <div className={`dm-composite ${isThumbnail ? 'is-thumb' : ''}`}>
      {/* Tablet / Desktop Frame (Left/Center) */}
      <div className="dm-tablet-shell">
        <div className="dm-tablet-screen">
          <img
            src={desktopSrc}
            alt={`${project.title} desktop view`}
            className="dm-real-screenshot"
            loading={isThumbnail ? 'lazy' : 'eager'}
          />
        </div>
      </div>

      {/* Overlapping Mobile Phone Frame (Bottom-Right) */}
      <div className="dm-phone-shell">
        <div className="dm-phone-notch" aria-hidden="true" />
        <div className="dm-phone-screen">
          <img
            src={mobileSrc}
            alt={`${project.title} mobile view`}
            className="dm-real-screenshot"
            loading={isThumbnail ? 'lazy' : 'eager'}
          />
        </div>
      </div>
    </div>
  );
}
