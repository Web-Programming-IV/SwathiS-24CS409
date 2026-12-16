import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Footer Component
 * Consistent footer displayed at the bottom of every BookNest page.
 */
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Summary */}
          <div>
            <Link to="/" className="footer-brand">
              <span className="footer-brand-icon" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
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
            </Link>
            <p className="footer-tagline">
              A multi-college student book marketplace helping students buy, sell,
              and exchange academic books affordably.
            </p>
          </div>

          {/* Marketplace Links */}
          <div>
            <h4 className="footer-heading">Marketplace</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/explore">Explore Books</Link>
              </li>
              <li>
                <Link to="/sell">Sell Books</Link>
              </li>
              <li>
                <Link to="/exchange">Exchange</Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="footer-heading">Departments</h4>
            <ul className="footer-links">
              <li>
                <Link to="/explore">Computer Science</Link>
              </li>
              <li>
                <Link to="/explore">Mathematics</Link>
              </li>
              <li>
                <Link to="/explore">Electronics</Link>
              </li>
              <li>
                <Link to="/explore">Mechanical &amp; Electrical</Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="footer-heading">Student Portal</h4>
            <ul className="footer-links">
              <li>
                <Link to="/login">Student Login</Link>
              </li>
              <li>
                <Link to="/sell">List a Textbook</Link>
              </li>
              <li>
                <Link to="/exchange">Swap Books</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Your campus. Your books. Your community.</p>
          <p>&copy; {new Date().getFullYear()} BookNest – Experiment 3 (React Frontend)</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
