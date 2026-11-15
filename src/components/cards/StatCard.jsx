import React from 'react';
import './StatCard.css';

/**
 * StatCard Component
 * Highlights key operational achievements and corporate trust metrics.
 */
export function StatCard({ label, value, className = '' }) {
  return (
    <div className={`stat-card ${className}`.trim()}>
      <div className="stat-card__value">{value}</div>
      <div className="stat-card__label">{label}</div>
    </div>
  );
}

export default StatCard;
