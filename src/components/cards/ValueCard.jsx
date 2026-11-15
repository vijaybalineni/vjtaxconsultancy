import React from 'react';
import './ValueCard.css';

/**
 * ValueCard Component
 * Displays core firm tenets (integrity, precision, proactive advisory).
 */
export function ValueCard({ index, title, description, className = '' }) {
  const indexStr = String(index + 1).padStart(2, '0');

  return (
    <div className={`value-card ${className}`.trim()}>
      <div className="value-card__number">PILLAR {indexStr}</div>
      <h3 className="value-card__title">{title}</h3>
      <p className="value-card__desc">{description}</p>
    </div>
  );
}

export default ValueCard;
