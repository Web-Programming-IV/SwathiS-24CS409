import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import BookCard from '../components/BookCard';
import BookDetailsModal from '../components/BookDetailsModal';
import { bookCategories, bookConditions } from '../data/books';

/**
 * ExploreBooks Page
 * Marketplace view supporting search by title/author, filtering by category
 * and condition, price sorting (low-to-high and high-to-low), and empty states.
 */
function ExploreBooks({ books }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCondition, setSelectedCondition] = useState('All');
  const [sortOrder, setSortOrder] = useState('default');
  const [selectedBook, setSelectedBook] = useState(null);

  // Sync search input if navigated from HeroSection with ?q= query
  useEffect(() => {
    const queryFromUrl = searchParams.get('q') || '';
    setSearchQuery(queryFromUrl);
  }, [searchParams]);

  // Filter books by search query, category, and condition
  const filteredBooks = books.filter((book) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === 'All' || book.category === selectedCategory;

    const matchesCondition =
      selectedCondition === 'All' || book.condition === selectedCondition;

    return matchesSearch && matchesCategory && matchesCondition;
  });

  // Sort filtered books by price when requested
  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sortOrder === 'price-asc') return a.price - b.price;
    if (sortOrder === 'price-desc') return b.price - a.price;
    return 0;
  });

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedCondition('All');
    setSortOrder('default');
    setSearchParams({});
  };

  return (
    <div>
      {/* Page Header Banner */}
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Academic Marketplace</span>
          <h1 className="page-banner-title">Explore Books</h1>
          <p className="page-banner-desc">
            Browse textbooks across Computer Science, Mathematics, Electronics,
            Mechanical, and Electrical Engineering listed by college students.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          {/* Search, Filter & Sort Controls */}
          <div className="explore-controls">
            <div className="filter-group">
              <label className="filter-label">Search Title or Author</label>
              <SearchBar
                value={searchQuery}
                onChange={(val) => {
                  setSearchQuery(val);
                  if (!val.trim() && searchParams.get('q')) {
                    setSearchParams({});
                  }
                }}
                placeholder="Search title or author..."
                showButton={false}
              />
            </div>

            <div className="filter-group">
              <label htmlFor="category-filter" className="filter-label">
                Category
              </label>
              <select
                id="category-filter"
                className="filter-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                {bookCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="condition-filter" className="filter-label">
                Condition
              </label>
              <select
                id="condition-filter"
                className="filter-select"
                value={selectedCondition}
                onChange={(e) => setSelectedCondition(e.target.value)}
              >
                <option value="All">All Conditions</option>
                {bookConditions.map((cond) => (
                  <option key={cond} value={cond}>
                    {cond}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="sort-select" className="filter-label">
                Sort by Price
              </label>
              <select
                id="sort-select"
                className="filter-select"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="default">Featured Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Results Count & Reset */}
          <div className="results-summary">
            <p>
              Showing <strong>{sortedBooks.length}</strong> of{' '}
              <strong>{books.length}</strong> academic books
            </p>
            {(searchQuery ||
              selectedCategory !== 'All' ||
              selectedCondition !== 'All' ||
              sortOrder !== 'default') && (
              <button
                type="button"
                className="btn btn-outline"
                style={{ padding: '7px 16px', fontSize: '0.84rem' }}
                onClick={handleResetFilters}
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Conditional Rendering: Book Grid or Empty State */}
          {sortedBooks.length > 0 ? (
            <div className="books-grid-3">
              {sortedBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onViewDetails={setSelectedBook}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No books match your search</h3>
              <p>
                Try clearing your filters or searching with a different keyword
                such as &ldquo;Algorithms&rdquo;, &ldquo;Circuits&rdquo;, or &ldquo;Mathematics&rdquo;.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleResetFilters}
              >
                Show All Books
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Book Details Modal */}
      <BookDetailsModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </div>
  );
}

export default ExploreBooks;
