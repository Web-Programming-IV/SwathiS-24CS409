import React from 'react';

/**
 * Navbar Component
 * Consistent BookNest header navigation bar.
 */
function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand-logo" aria-label="BookNest Home">
          <span className="brand-icon" aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
            </svg>
          </span>
          <span>BookNest</span>
        </a>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links">
            <li>
              <a href="#top" className="nav-link">
                Home
              </a>
            </li>
            <li>
              <a href="#top" className="nav-link">
                Explore Books
              </a>
            </li>
            <li>
              <a href="#list-book-form" className="nav-link active">
                Sell Books
              </a>
            </li>
            <li>
              <a href="#top" className="nav-link">
                Exchange
              </a>
            </li>
          </ul>
        </nav>

        <span className="nav-badge">Student Marketplace</span>
      </div>
    </header>
  );
}

export default Navbar;
