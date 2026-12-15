import React from 'react';

/**
 * BookCard Component
 * Reusable academic book card using props.
 * Supports both Marketplace ("buy") mode and Exchange ("exchange") mode.
 */
function BookCard({
  book,
  onViewDetails,
  mode = 'buy',
  onExchange,
  isExchangeRequested = false,
}) {
  return (
    <article className="book-card">
      <div className="book-cover-wrapper">
        <span className="book-condition-badge">{book.condition}</span>
        <img
          src={book.image || '/images/algorithms.svg'}
          alt={`${book.title} cover`}
          className="book-cover-img"
        />
      </div>

      <div className="book-card-body">
        <span className="book-category">{book.category}</span>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>

        <p className="book-college">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
          <span>{book.collegeName}</span>
        </p>

        <div className="book-card-footer">
          {mode === 'exchange' ? (
            <>
              <div>
                <span className="book-price">Swap</span>
                <span className="book-status-note">Open for exchange</span>
              </div>
              <button
                type="button"
                className={`btn book-card-btn ${
                  isExchangeRequested ? 'btn-success-muted' : 'btn-primary'
                }`}
                onClick={() => onExchange && onExchange(book)}
              >
                {isExchangeRequested ? 'Requested ✓' : 'Exchange'}
              </button>
            </>
          ) : (
            <>
              <div>
                <span className="book-price">₹{book.price}</span>
                <span className="book-status-note">{book.status}</span>
              </div>
              <button
                type="button"
                className="btn btn-outline book-card-btn"
                onClick={() => onViewDetails && onViewDetails(book)}
              >
                View Details
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export default BookCard;
