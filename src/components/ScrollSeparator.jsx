import React from 'react';

const BIT_INDICES = Array.from({ length: 16 }, (_, i) => i);

/**
 * Technical binary & slash separator inspired by wodniack.dev's a-separator.
 * Bits flip between 0 and 1 via CSS translateY(-50%) as the user scrolls.
 */
export default function ScrollSeparator({ label = 'STACK::SYNC' }) {
  return (
    <div className="wodniack-separator" aria-hidden="true">
      <span>&#9654;</span>
      <span className="wodniack-separator-bits">
        {BIT_INDICES.map((idx) => (
          <span
            key={idx}
            data-wodniack-bit=""
            className={`wodniack-bit ${idx % 3 === 0 ? 'is-one' : ''}`}
          >
            01
          </span>
        ))}
      </span>
      <span>{label}</span>
      <span className="wodniack-separator-slashes">
        //////////////////////////////////////////////////////////////////////////////////////////////////////////////////
      </span>
      <span>&#9664;</span>
    </div>
  );
}
