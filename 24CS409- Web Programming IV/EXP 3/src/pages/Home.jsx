import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import BookCard from '../components/BookCard';
import BookDetailsModal from '../components/BookDetailsModal';

/**
 * Home Page
 * Showcases HeroSection, Featured Books, Recently Added Books,
 * How BookNest Works, and Why Choose BookNest sections.
 */
function Home({ books }) {
  const [selectedBook, setSelectedBook] = useState(null);

  // Select up to 4 featured books (falls back to latest books when loaded live from MongoDB)
  const flaggedFeatured = books.filter((book) => book.featured);
  const featuredBooks = (flaggedFeatured.length > 0 ? flaggedFeatured : books).slice(0, 4);

  // Select the 4 most recently added books (newest appear first)
  const recentlyAddedBooks = books.slice(0, 4);

  const steps = [
    {
      number: '01',
      title: 'Search or List Your Books',
      description:
        'Find semester textbooks by title or author, or list books you no longer need in minutes.',
    },
    {
      number: '02',
      title: 'Connect Across Colleges',
      description:
        'Browse verified listings from students at your college and neighboring institutions.',
    },
    {
      number: '03',
      title: 'Buy, Sell, or Exchange',
      description:
        'Save money on textbooks or swap books directly with fellow students on campus.',
    },
  ];

  const benefits = [
    {
      title: 'Affordable Student Pricing',
      description:
        'Save up to 60% compared to new retail textbook prices every semester.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      title: 'Multi-College Network',
      description:
        'Discover textbooks across engineering, science, and degree colleges.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      ),
    },
    {
      title: 'Easy Book Exchange',
      description:
        'Trade completed books for next-semester essentials without extra spending.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="17 1 21 5 17 9" />
          <path d="M3 11V9a4 4 0 0 1 4-4h14" />
          <polyline points="7 23 3 19 7 15" />
          <path d="M21 13v2a4 4 0 0 1-4 4H3" />
        </svg>
      ),
    },
    {
      title: 'Eco-Friendly Sharing',
      description:
        'Extend the life of academic books and support sustainable campus communities.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      ),
    },
  ];

  return (
    <div>
      {/* Hero Section with Search Bar */}
      <HeroSection />

      {/* Featured Books Section */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Curated Picks</span>
              <h2 className="section-title">Featured Books</h2>
              <p className="section-subtitle">
                Popular academic textbooks recommended by students across campuses.
              </p>
            </div>
            <Link to="/explore" className="btn btn-outline">
              Explore All Books
            </Link>
          </div>

          <div className="books-grid-4">
            {featuredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onViewDetails={setSelectedBook}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Recently Added Books Section */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Fresh Arrivals</span>
              <h2 className="section-title">Recently Added Books</h2>
              <p className="section-subtitle">
                Newly listed textbooks ready to buy or exchange this semester.
              </p>
            </div>
            <Link to="/sell" className="btn btn-primary">
              + Sell a Book
            </Link>
          </div>

          <div className="books-grid-4">
            {recentlyAddedBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onViewDetails={setSelectedBook}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How BookNest Works Section */}
      <section className="section">
        <div className="container">
          <div className="section-header-center">
            <span className="section-eyebrow">Simple Workflow</span>
            <h2 className="section-title">How BookNest Works</h2>
            <p className="section-subtitle">
              From finding your semester syllabus books to passing them on,
              everything takes just a few clicks.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <div key={step.number} className="step-card">
                <div className="step-number">{step.number}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose BookNest Section */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-header-center">
            <span className="section-eyebrow">Campus Advantage</span>
            <h2 className="section-title">Why Choose BookNest</h2>
            <p className="section-subtitle">
              Built specifically for college students seeking a warm, reliable,
              and affordable academic bookstore experience.
            </p>
          </div>

          <div className="features-grid">
            {benefits.map((item) => (
              <div key={item.title} className="feature-card">
                <div className="feature-icon-box" aria-hidden="true">
                  {item.icon}
                </div>
                <h3 className="feature-title">{item.title}</h3>
                <p className="feature-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Book Preview Modal */}
      <BookDetailsModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </div>
  );
}

export default Home;
