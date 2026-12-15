import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar';

/**
 * HeroSection Component
 * Displays the BookNest main headline, platform description,
 * search bar (navigating to /explore), and curated book showcase.
 */
function HeroSection() {
  const [heroQuery, setHeroQuery] = useState('');
  const navigate = useNavigate();

  const handleHeroSearch = (query) => {
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/explore?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/explore');
    }
  };

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>Multi-College Student Book Marketplace</span>
          </div>

          <h1 className="hero-title">Find Your Next Chapter with BookNest</h1>

          <p className="hero-description">
            BookNest makes it effortless for college students across campuses to
            buy affordable textbooks, sell books from completed semesters, and
            exchange academic resources directly with fellow learners.
          </p>

          <SearchBar
            value={heroQuery}
            onChange={setHeroQuery}
            onSubmit={handleHeroSearch}
            placeholder="Search textbooks by title or author..."
            buttonLabel="Search Books"
          />

          <div className="hero-stats">
            <div>
              <div className="hero-stat-value">25+</div>
              <div className="hero-stat-label">Partner Colleges</div>
            </div>
            <div>
              <div className="hero-stat-value">1,200+</div>
              <div className="hero-stat-label">Listed Textbooks</div>
            </div>
            <div>
              <div className="hero-stat-value">Up to 60%</div>
              <div className="hero-stat-label">Student Savings</div>
            </div>
          </div>
        </div>

        {/* Curated Book Cover Showcase */}
        <div className="hero-visual">
          <div className="hero-showcase-card">
            <div className="hero-showcase-covers">
              <div className="hero-mini-cover">
                <img src="/images/algorithms.svg" alt="Introduction to Algorithms" />
              </div>
              <div className="hero-mini-cover">
                <img src="/images/clean-code.svg" alt="Clean Code" />
              </div>
              <div className="hero-mini-cover">
                <img src="/images/microelectronic-circuits.svg" alt="Microelectronic Circuits" />
              </div>
              <div className="hero-mini-cover">
                <img src="/images/thermodynamics.svg" alt="Thermodynamics" />
              </div>
            </div>
            <div className="hero-showcase-caption">
              <span>Verified campus listings</span>
              <span className="hero-showcase-tag">Buy · Sell · Exchange</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
