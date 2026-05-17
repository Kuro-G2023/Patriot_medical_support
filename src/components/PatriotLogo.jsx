import React from 'react';

export default function PatriotLogo({ size = 54 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shieldGradPL" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a3a6b"/>
          <stop offset="100%" stopColor="#0a1628"/>
        </linearGradient>
      </defs>
      {/* Shield body */}
      <path
        d="M40 4 L74 18 L74 42 C74 60 57 73 40 78 C23 73 6 60 6 42 L6 18 Z"
        fill="url(#shieldGradPL)"
        stroke="#c9a84c"
        strokeWidth="2"
      />
      {/* Star/badge center */}
      <path
        d="M40 16 L43.5 26 L54 26 L45.5 32.5 L48.5 43 L40 36.5 L31.5 43 L34.5 32.5 L26 26 L36.5 26 Z"
        fill="none"
        stroke="#c9a84c"
        strokeWidth="1.5"
      />
      {/* Medical cross / caduceus staff */}
      <rect x="38.5" y="42" width="3" height="22" fill="#c9a84c"/>
      {/* Caduceus wings suggestion */}
      <ellipse cx="40" cy="49" rx="7" ry="2.5" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
      <ellipse cx="40" cy="56" rx="7" ry="2.5" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
      {/* Stars row at bottom of shield */}
      <circle cx="30" cy="68" r="1.5" fill="#c9a84c"/>
      <circle cx="35" cy="70" r="1.5" fill="#c9a84c"/>
      <circle cx="40" cy="71" r="1.5" fill="#c9a84c"/>
      <circle cx="45" cy="70" r="1.5" fill="#c9a84c"/>
      <circle cx="50" cy="68" r="1.5" fill="#c9a84c"/>
    </svg>
  );
}