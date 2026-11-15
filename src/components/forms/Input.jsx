import React from 'react';
import './Input.css';

/**
 * Standard Form Input Component
 */
export function Input({
  id,
  name,
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
  error,
  helperText,
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <div className={`form-group ${className}`.trim()}>
      {label && (
        <label htmlFor={id || name} className="form-label">
          {label}
          {required && <span className="form-label__required">*</span>}
        </label>
      )}
      <input
        id={id || name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`form-input ${error ? 'form-input--error' : ''}`.trim()}
        {...props}
      />
      {error && (
        <span id={`${name}-error`} className="form-error">
          {error}
        </span>
      )}
      {!error && helperText && <span className="form-helper">{helperText}</span>}
    </div>
  );
}

export default Input;
