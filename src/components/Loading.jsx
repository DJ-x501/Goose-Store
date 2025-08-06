// LoadingCircle.jsx
import React from 'react';

export default function Loading({ size = 48, color = '#FACC15' }) {
  return (
    <div
      className="flex items-center justify-center"
      style={{ height: `${size * 2 / 3}px` }} // optional to control vertical space
    >
      <svg
        className="animate-spin"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke={color}
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill={color}
          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
        />
      </svg>
    </div>
  );
}
