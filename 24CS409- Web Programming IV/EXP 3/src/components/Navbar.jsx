import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

/**
 * Navbar Component
 * Displays navigation links and active authenticated student info when logged in.
 */
function Navbar({ currentUser, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" onClick={closeMenu} aria-label="BookNest Home">
          <span className="brand-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
            </svg>
          </span>
          <span>BookNest</span>
        </Link>

        <nav aria-label="Main Navigation">
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li>
              <NavLink to="/" end className="nav-link" onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/explore" className="nav-link" onClick={closeMenu}>
                Explore Books
              </NavLink>
            </li>
            <li>
              <NavLink to="/sell" className="nav-link" onClick={closeMenu}>
                Sell Books
              </NavLink>
            </li>
            <li>
              <NavLink to="/exchange" className="nav-link" onClick={closeMenu}>
                Exchange
              </NavLink>
            </li>
            <li className="mobile-login-item">
              {currentUser ? (
                <button
                  type="button"
                  className="btn btn-outline nav-login-btn"
                  onClick={() => {
                    closeMenu();
                    onLogout();
                  }}
                >
                  Logout ({currentUser.fullName.split(' ')[0]})
                </button>
              ) : (
                <NavLink
                  to="/login"
                  className="btn btn-primary nav-login-btn"
                  onClick={closeMenu}
                >
                  Login
                </NavLink>
              )}
            </li>
          </ul>
        </nav>

        <div className="nav-actions" style={{ gap: 10 }}>
          {currentUser ? (
            <>
              <a
                href="http://localhost:5174/dashboard"
                className="nav-link"
                style={{ fontSize: '0.88rem', color: 'var(--color-primary)', fontWeight: 600 }}
              >
                Hi, {currentUser.fullName.split(' ')[0]}
              </a>
              <button
                type="button"
                className="btn btn-outline nav-login-btn"
                onClick={onLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary nav-login-btn">
              Login
            </Link>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
