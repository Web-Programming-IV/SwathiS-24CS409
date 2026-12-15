import React from 'react';

/**
 * ErrorMessage Component
 * Reusable inline validation message displayed below invalid form fields.
 */
function ErrorMessage({ message, id }) {
  if (!message) {
    return null;
  }

  return (
    <span id={id} className="error-message" role="alert">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <span>{message}</span>
    </span>
  );
}

export default ErrorMessage;
