import React from 'react';
import './Input.css';

/**
 * Standard Form Select Component
 */
export function Select({
  id,
  name,
  label,
  options = [],
  placeholder = 'Select an option',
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
      <select
        id={id || name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`form-select ${error ? 'form-select--error' : ''}`.trim()}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <span id={`${name}-error`} className="form-error">
          {error}
        </span>
      )}
      {!error && helperText && <span className="form-helper">{helperText}</span>}
    </div>
  );
}

export default Select;
