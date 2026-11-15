import React from 'react';
import './Input.css';

/**
 * Standard Form Textarea Component
 */
export function Textarea({
  id,
  name,
  label,
  placeholder,
  value,
  onChange,
  rows = 4,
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
      <textarea
        id={id || name}
        name={name}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`form-textarea ${error ? 'form-textarea--error' : ''}`.trim()}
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

export default Textarea;
