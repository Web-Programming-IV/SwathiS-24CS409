import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import authService from '../services/authService';

// Fallback sample listings if EXP 2 Books API (port 5001) is not running
const fallbackBooks = [
  {
    _id: 'sample-1',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    category: 'Computer Science',
    condition: 'Good',
    price: 450,
    status: 'Available',
  },
  {
    _id: 'sample-2',
    title: 'Database System Concepts',
    author: 'Abraham Silberschatz',
    category: 'Computer Science',
    condition: 'Like New',
    price: 390,
    status: 'Available',
  },
];

/**
 * Dashboard Page (Protected)
 * Fetches live books from EXP 2 (/api/books) while verifying JWT session via EXP 4 (/api/auth/me).
 */
function Dashboard({ user }) {
  const navigate = useNavigate();
  const [books, setBooks] = useState(fallbackBooks);
  const [isLiveCatalog, setIsLiveCatalog] = useState(false);

  useEffect(() => {
    let mounted = true;
    const loadBooks = async () => {
      try {
        const res = await axios.get('/api/books');
        if (mounted && res.data?.success && Array.isArray(res.data.data)) {
          if (res.data.data.length > 0) {
            setBooks(res.data.data);
            setIsLiveCatalog(true);
          }
        }
      } catch {
        // Keep fallback books if EXP 2 server is not running
      }
    };
    loadBooks();
    return () => {
      mounted = false;
    };
  }, []);

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-navbar">
        <div className="container dashboard-nav-inner">
          <div className="brand-header">
            <span className="brand-logo-box" aria-hidden="true">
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
            <span className="brand-name" style={{ fontSize: '1.35rem' }}>
              BookNest
            </span>
          </div>

          <div className="dashboard-nav-right">
            <a href="http://localhost:5173" className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
              Marketplace
            </a>
            <span className="student-pill">{user?.collegeName}</span>
            <button type="button" className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="container">
          <section className="welcome-banner">
            <div>
              <h1 className="welcome-title">Welcome, {user?.fullName}!</h1>
              <p className="welcome-meta">
                {user?.email} &middot; {user?.collegeName}
              </p>
            </div>
            <div className="welcome-badge">Authenticated Student Session</div>
          </section>

          <div className="dashboard-grid">
            <section className="panel-card" aria-label="My Profile">
              <h2 className="panel-title">My Profile</h2>
              <ul className="profile-list">
                <li>
                  <span className="profile-item-label">Full Name</span>
                  <span className="profile-item-value">{user?.fullName}</span>
                </li>
                <li>
                  <span className="profile-item-label">Email Address</span>
                  <span className="profile-item-value">{user?.email}</span>
                </li>
                <li>
                  <span className="profile-item-label">College</span>
                  <span className="profile-item-value">{user?.collegeName}</span>
                </li>
                <li>
                  <span className="profile-item-label">Verification</span>
                  <span className="profile-item-value">JWT Authenticated</span>
                </li>
              </ul>
            </section>

            <section className="panel-card" aria-label="My Listed Books">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <h2 className="panel-title" style={{ marginBottom: 0, borderBottom: 'none', paddingBottom: 0 }}>
                  Listed Books {isLiveCatalog ? '(Live MongoDB)' : '(Sample Preview)'}
                </h2>
                <a href="http://localhost:5175" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.84rem' }}>
                  + List Book (EXP 5)
                </a>
              </div>

              <div className="listed-books-grid">
                {books.map((book) => (
                  <article key={book._id || book.id} className="mini-book-card">
                    <div className="mini-book-top">
                      <span className="mini-book-cat">{book.category || book.subject || 'Academic'}</span>
                      <span className="mini-book-status">{book.status || 'Available'}</span>
                    </div>
                    <h3 className="mini-book-title">{book.title}</h3>
                    <p className="mini-book-author">by {book.author}</p>
                    <div className="mini-book-footer">
                      <span className="mini-book-price">₹{book.price}</span>
                      <span>Condition: {book.condition}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="auth-footer" style={{ paddingBottom: 24 }}>
        Your campus. Your books. Your community.
      </footer>
    </div>
  );
}

export default Dashboard;
