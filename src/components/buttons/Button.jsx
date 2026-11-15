import React from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

/**
 * Reusable Button Component
 * Supports multiple variants, sizes, link polymorphism, icons, and loading state.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  isLoading = false,
  fullWidth = false,
  icon,
  iconPosition = 'left',
  className = '',
  ...props
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full-width' : '',
    isLoading ? 'btn--loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {isLoading && <span className="btn__spinner" aria-hidden="true" />}
      {!isLoading && icon && iconPosition === 'left' && (
        <span className="btn__icon">{icon}</span>
      )}
      <span>{children}</span>
      {!isLoading && icon && iconPosition === 'right' && (
        <span className="btn__icon">{icon}</span>
      )}
    </>
  );

  // If internal route link
  if (to && !disabled) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  // If external URL
  if (href && !disabled) {
    return (
      <a href={href} className={classes} rel="noopener noreferrer" {...props}>
        {content}
      </a>
    );
  }

  // Standard HTML Button
  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || isLoading}
      {...props}
    >
      {content}
    </button>
  );
}

export default Button;
