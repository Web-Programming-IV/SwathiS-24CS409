import React, { useState } from 'react';
import BookCard from '../components/BookCard';

/**
 * ExchangeBooks Page (EXP 3)
 * Persists exchange reservations to EXP 2 (/api/books/:id) when connected to MongoDB.
 */
function ExchangeBooks({ books, onUpdateBook }) {
  const [requestedIds, setRequestedIds] = useState([]);
  const [lastRequestedBook, setLastRequestedBook] = useState(null);

  const exchangeableBooks = books.filter((book) => book.exchangeAvailable !== false);

  const handleExchangeClick = async (book) => {
    setRequestedIds((prev) =>
      prev.includes(book.id) ? prev : [...prev, book.id]
    );
    setLastRequestedBook(book);

    // If book is backed by MongoDB (_id), persist status update to EXP 2
    if (book._id) {
      try {
        const res = await fetch(`/api/books/${book._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'Reserved' }),
        });
        const data = await res.json();
        if (res.ok && data.success && onUpdateBook && data.data) {
          onUpdateBook({ ...data.data, id: data.data._id });
        }
      } catch {
        // Keep local optimistic feedback if EXP 2 is offline
      }
    }
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Campus Book Swap</span>
          <h1 className="page-banner-title">Exchange Academic Books</h1>
          <p className="page-banner-desc">
            Trade textbooks from your completed courses for books you need this
            semester—zero extra cost and sustainable campus sharing.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 42 }}>
        <div className="container">
          {lastRequestedBook && (
            <div className="banner-alert success" role="status">
              <strong>Exchange Request Sent!</strong> You expressed interest in
              exchanging for &ldquo;{lastRequestedBook.title}&rdquo; (listed at{' '}
              {lastRequestedBook.collegeName}).
            </div>
          )}

          <div className="results-summary">
            <p>
              <strong>{exchangeableBooks.length}</strong> books currently open
              for student-to-student exchange
            </p>
          </div>

          <div className="books-grid-3">
            {exchangeableBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                mode="exchange"
                onExchange={handleExchangeClick}
                isExchangeRequested={
                  requestedIds.includes(book.id) || book.status === 'Reserved'
                }
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ExchangeBooks;
