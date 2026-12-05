import React from 'react';

export default function SectionHeader({ badge, badgeClass = 'badge-green', title, subtitle, as = 'h1' }) {
  const HeadingTag = as;
  return (
    <div className="section-header">
      {badge && <span className={`badge ${badgeClass}`}>{badge}</span>}
      <HeadingTag>{title}</HeadingTag>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
