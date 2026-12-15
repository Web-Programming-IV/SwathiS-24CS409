import React from 'react';

/**
 * SearchBar Component
 * Reusable controlled search bar accepting query, onChange, onSubmit, and placeholder props.
 */
function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search by book title or author...',
  buttonLabel = 'Search',
  showButton = true,
}) {
  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (onSubmit) {
      onSubmit(value);
    }
  };

  return (
    <form className="search-bar" onSubmit={handleFormSubmit} role="search">
      <svg
        className="search-bar-icon"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>

      <input
        type="text"
        className="search-bar-input"
        placeholder={placeholder}
        aria-label={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      {showButton && (
        <button type="submit" className="btn btn-primary search-bar-btn">
          {buttonLabel}
        </button>
      )}
    </form>
  );
}

export default SearchBar;
