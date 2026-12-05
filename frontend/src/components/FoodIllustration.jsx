import React from 'react';

export function HeroPlateIllustration() {
  return (
    <svg
      width="290"
      height="260"
      viewBox="0 0 300 270"
      fill="none"
      className="animate-float"
      aria-label="Colorful healthy Indian meal plate illustration"
    >
      {/* Soft backdrop */}
      <circle cx="150" cy="138" r="118" fill="#FFFDF7" stroke="#FFE0BD" strokeWidth="4" />
      <circle cx="150" cy="138" r="96" fill="#FAF4E6" stroke="#D5EED6" strokeWidth="3" />

      {/* Ragi Ball / Grains */}
      <circle cx="115" cy="115" r="34" fill="#FFD24C" />
      <circle cx="107" cy="108" r="5" fill="#F2B705" />
      <circle cx="122" cy="118" r="4" fill="#F2B705" />

      {/* Dal / Protein Bowl */}
      <circle cx="185" cy="112" r="30" fill="#FFA149" />
      <circle cx="185" cy="112" r="22" fill="#F57C20" />
      <circle cx="180" cy="108" r="4" fill="#FFF3E6" />

      {/* Leafy Greens & Veggies */}
      <ellipse cx="122" cy="176" rx="36" ry="24" fill="#66BB6A" />
      <circle cx="110" cy="174" r="7" fill="#43A047" />
      <circle cx="132" cy="178" r="8" fill="#FF8A3D" />

      {/* Banana / Fruit */}
      <path
        d="M168 176C184 190 212 184 220 162C206 170 186 172 168 176Z"
        fill="#FFD24C"
        stroke="#F2B705"
        strokeWidth="2.5"
      />

      {/* Smiling Sparkles */}
      <circle cx="48" cy="60" r="10" fill="#66BB6A" opacity="0.25" />
      <circle cx="258" cy="70" r="12" fill="#FFA149" opacity="0.28" />
      <circle cx="250" cy="215" r="9" fill="#FFD24C" opacity="0.45" />

      {/* Glass of Milk */}
      <rect x="234" y="92" width="32" height="44" rx="6" fill="#FFFFFF" stroke="#4DB6AC" strokeWidth="2.5" />
      <rect x="237" y="102" width="26" height="31" rx="3" fill="#E8F8F5" />
      <circle cx="250" cy="116" r="4" fill="#4DB6AC" opacity="0.4" />
    </svg>
  );
}
