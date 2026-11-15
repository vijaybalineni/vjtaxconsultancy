import React from 'react';
import './SectionHeader.css';

/**
 * Reusable Section Header Component
 * Provides consistent typography, subtitle, and badge alignment across sections.
 */
export function SectionHeader({
  badge,
  badgeVariant = 'accent',
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  return (
    <div className={`section-header section-header--${align} ${className}`.trim()}>
      {badge && (
        <div className="section-header__badge">
          <span className={`badge badge-${badgeVariant}`}>{badge}</span>
        </div>
      )}
      {title && <h2 className="section-header__title">{title}</h2>}
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </div>
  );
}

export default SectionHeader;
