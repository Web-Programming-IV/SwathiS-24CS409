import React from 'react';
import ErrorMessage from './ErrorMessage';

/**
 * FormInput Component
 * Reusable controlled input wrapper supporting text, number, email,
 * textarea, select dropdown, and file inputs with error highlighting.
 */
function FormInput({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  error = '',
  required = true,
  options = [],
  rows = 4,
  accept,
  min,
  step,
  hint = '',
  fileInputRef,
}) {
  const inputId = `field-${name}`;
  const errorId = `${inputId}-error`;
  const controlClass = `form-control ${type === 'file' ? 'file-control' : ''} ${
    error ? 'is-invalid' : ''
  }`;

  return (
    <div className="form-field">
      <label htmlFor={inputId} className="form-label">
        {label}
        {required && <span className="required-star">*</span>}
      </label>

      {type === 'textarea' ? (
        <textarea
          id={inputId}
          name={name}
          rows={rows}
          className={controlClass}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
      ) : type === 'select' ? (
        <select
          id={inputId}
          name={name}
          className={controlClass}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        >
          <option value="">{placeholder || `Select ${label.toLowerCase()}`}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : type === 'file' ? (
        <input
          ref={fileInputRef}
          id={inputId}
          name={name}
          type="file"
          accept={accept}
          className={controlClass}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
      ) : (
        <input
          id={inputId}
          name={name}
          type={type}
          min={min}
          step={step}
          className={controlClass}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
      )}

      {hint && !error && <span className="field-hint">{hint}</span>}
      <ErrorMessage id={errorId} message={error} />
    </div>
  );
}

export default FormInput;
